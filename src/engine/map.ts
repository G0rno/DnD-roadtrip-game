// Procedural branching act map with fog of war and split-party markers.
import type { ActMap, ChallengeModId, HeroId, MapNode, NodeType, PathNode, Run } from './types';
import { Rng } from './rng';
import { derive } from './character';
import { COMPANIONS } from './data/companions';

const BASE_WEIGHTS: [NodeType, number][] = [
  ['fight', 46],
  ['elite', 12],
  ['event', 18],
  ['rest', 9],
  ['shop', 8],
  ['treasure', 7],
];

function weightsFor(col: number, act: number, regionId: string, nodesPerAct: number, challenges?: ChallengeModId[]): [NodeType, number][] {
  const scarceRest = challenges?.includes('scarceRest') ?? false;
  const noAct1Shop = act === 1 && (challenges?.includes('noAct1Shop') ?? false);
  return BASE_WEIGHTS
    .filter(([t]) => !(col < 2 && t === 'elite') && !(col === 0 && t === 'rest') && !(noAct1Shop && t === 'shop'))
    .map(([t, w]) => {
      if (t === 'elite' && regionId === 'underdark') return [t, Math.round(w * 1.55)];
      if (t === 'rest' && scarceRest) return [t, Math.max(2, Math.round(w * 0.45))];
      if (t === 'rest' && col === nodesPerAct - 1) return [t, Math.round(w * 2)];
      return [t, w];
    });
}

/** Generates a branching DAG for one act: `nodesPerAct` columns plus 1 boss column. */
export function generateActMap(r: Rng, act: number, regionId: string, nodesPerAct: number, challenges?: ChallengeModId[]): ActMap {
  const cols: MapNode[][] = [];

  for (let col = 0; col < nodesPerAct; col++) {
    const count = col === 0 ? r.int(2, 3) : r.int(2, 3);
    const colNodes: MapNode[] = [];
    const usedTypes: NodeType[] = [];
    const weights = weightsFor(col, act, regionId, nodesPerAct, challenges);

    for (let lane = 0; lane < count; lane++) {
      let type: NodeType = 'fight';
      let guard = 0;
      while (guard++ < 30) {
        const pick = r.weighted(weights);
        if (usedTypes.includes(pick) && usedTypes.length < 2 && guard < 15) continue;
        type = pick;
        break;
      }
      usedTypes.push(type);
      const base = count === 2 ? (lane === 0 ? 0.28 : 0.72) : [0.18, 0.5, 0.82][lane];
      const jitter = (r.next() - 0.5) * 0.1;
      const y = Math.max(0.12, Math.min(0.88, Number((base + jitter).toFixed(3))));
      colNodes.push({
        id: `a${act}_c${col}_l${lane}`,
        col,
        lane,
        y,
        type,
        next: [],
      });
    }

    // Always offer at least one fight early in an act.
    if (col < 3 && !colNodes.some((n) => n.type === 'fight')) {
      colNodes[0].type = 'fight';
    }
    // Guarantee a rest option right before the boss (unless Long March challenge is active).
    if (col === nodesPerAct - 1 && !challenges?.includes('scarceRest') && !colNodes.some((n) => n.type === 'rest')) {
      colNodes[r.int(0, colNodes.length - 1)].type = 'rest';
    }
    cols.push(colNodes);
  }

  // Boss node at column `nodesPerAct`.
  const boss: MapNode = {
    id: `a${act}_boss`,
    col: nodesPerAct,
    lane: 0,
    y: 0.5,
    type: 'boss',
    next: [],
  };
  cols.push([boss]);

  // Connect each column to the next without dead ends or orphan nodes.
  for (let c = 0; c < nodesPerAct - 1; c++) {
    const cur = cols[c];
    const nxt = cols[c + 1];
    const incoming = new Set<string>();

    // Primary forward link: keep lane order to avoid messy crossings.
    for (let i = 0; i < cur.length; i++) {
      const targetIdx = Math.min(nxt.length - 1, Math.round((i / Math.max(1, cur.length - 1)) * (nxt.length - 1)));
      const target = nxt[targetIdx];
      cur[i].next.push(target.id);
      incoming.add(target.id);

      // Optional branch to an adjacent lane (45% chance).
      const adj = targetIdx + (r.chance(0.5) ? 1 : -1);
      if (adj >= 0 && adj < nxt.length && r.chance(0.45)) {
        const extra = nxt[adj];
        if (!cur[i].next.includes(extra.id)) {
          cur[i].next.push(extra.id);
          incoming.add(extra.id);
        }
      }
    }

    // Ensure every node in the next column is reachable from the nearest lane in the current column.
    for (let j = 0; j < nxt.length; j++) {
      if (!incoming.has(nxt[j].id)) {
        const srcIdx = Math.min(cur.length - 1, Math.round((j / Math.max(1, nxt.length - 1)) * (cur.length - 1)));
        if (!cur[srcIdx].next.includes(nxt[j].id)) {
          cur[srcIdx].next.push(nxt[j].id);
        }
      }
    }
  }

  // Final normal column all leads to the act boss.
  for (const n of cols[nodesPerAct - 1]) {
    n.next.push(boss.id);
  }

  return {
    act,
    regionId,
    cols: nodesPerAct + 1,
    nodes: cols.flat(),
    currentNodeId: null,
    playerNodes: { p1: null, p2: null },
  };
}

export function getMapNode(map: ActMap | undefined, id: string | null | undefined): MapNode | undefined {
  if (!map || !id) return undefined;
  return map.nodes.find((n) => n.id === id);
}

/** Returns the reachable next nodes on the act map. */
export function availableMapNodes(map: ActMap | undefined): MapNode[] {
  if (!map) return [];
  if (!map.currentNodeId) return map.nodes.filter((n) => n.col === 0);
  const cur = getMapNode(map, map.currentNodeId);
  if (!cur) return [];
  return cur.next.map((id) => getMapNode(map, id)).filter((n): n is MapNode => Boolean(n));
}

/** Converts reachable map nodes into PathNode choices (for narration, AI prefetch and bots). */
export function mapChoices(map: ActMap | undefined): PathNode[] {
  return availableMapNodes(map).map((n) => ({ id: n.id, type: n.type }));
}

/** Marks a node as the party's current position (and visited). */
export function movePartyToNode(map: ActMap | undefined, nodeId: string | undefined) {
  if (!map || !nodeId) return;
  const node = getMapNode(map, nodeId);
  if (!node) return;
  node.visited = true;
  map.currentNodeId = node.id;
  map.playerNodes = { p1: node.id, p2: node.id };
}

/** Moves a single hero marker on the map (for split-party play). */
export function moveHeroMarker(map: ActMap | undefined, heroId: HeroId, nodeId: string | null) {
  if (!map) return;
  map.playerNodes[heroId] = nodeId;
}

/**
 * Fog of war vision radius in steps ahead of the party:
 * - Base: 2 steps ahead
 * - Frozen North at night (Blizzard): 1 step ahead
 * - Elf in the party: +1 step ahead
 * - Pathfinder's Treads legendary: +1 step ahead
 * - Scout's Map starting perk (Act 1): +1 step ahead
 * - Scout or Hound companion: +1 step ahead
 */
export function visionRadius(run: Run): number {
  const region = run.regions[Math.min(run.act, run.regions.length) - 1];
  const base = region === 'north' && run.isNight ? 1 : 2;
  const elfBonus = run.heroes.some((h) => h.race === 'elf') ? 1 : 0;
  const pathfinderBonus = run.heroes.some((h) => derive(h).legendaries.has('pathfindersTreads')) ? 1 : 0;
  const scoutPerkBonus = run.act === 1 && run.heroes.some((h) => h.perk === 'scoutsMap') ? 1 : 0;
  const compBonus = run.companion ? (COMPANIONS[run.companion.templateId]?.visionBonus ?? 0) : 0;
  return base + elfBonus + pathfinderBonus + scoutPerkBonus + compBonus;
}

/** Returns true if a node's type is revealed (not shrouded by fog of war). */
export function isNodeRevealed(run: Run, node: MapNode): boolean {
  if (node.visited || node.type === 'boss') return true;
  const map = run.map;
  if (!map) return true;
  const cur = getMapNode(map, map.currentNodeId);
  const curCol = cur ? cur.col : -1;
  return node.col <= curCol + visionRadius(run);
}

/** Updates day/night based on region and act progress (alternates every 3 nodes; Underdark is always night). */
export function computeIsNight(regionId: string, actNode: number): boolean {
  if (regionId === 'underdark') return true;
  return Math.floor(actNode / 3) % 2 === 1;
}
