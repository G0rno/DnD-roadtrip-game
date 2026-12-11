// Procedural branching act map with fog of war, region theme and per-player markers.
import { useEffect, useRef } from 'preact/hooks';
import type { ActMap, MapNode, NodeType, Run } from '../../engine/types';
import { availableMapNodes, getMapNode, isNodeRevealed } from '../../engine/map';
import { NODE_INFO } from './bits';
import { Icon, nodeIconName } from './Icons';
import { Portrait } from './Portrait';

const COL_STEP = 112;
const START_X = 44;
const FIRST_COL_X = 128;
const PAD_RIGHT = 72;
const MAP_H = 264;
const PAD_Y = 44;

const REGION_TINT: Record<string, string> = {
  forest: 'radial-gradient(ellipse at 30% 25%, rgba(62, 118, 66, 0.22), transparent 65%), radial-gradient(ellipse at 80% 80%, rgba(34, 72, 46, 0.2), transparent 60%)',
  marsh: 'radial-gradient(ellipse at 25% 30%, rgba(56, 112, 92, 0.24), transparent 65%), radial-gradient(ellipse at 75% 75%, rgba(74, 88, 42, 0.18), transparent 60%)',
  goblin: 'radial-gradient(ellipse at 30% 30%, rgba(146, 98, 46, 0.22), transparent 65%), radial-gradient(ellipse at 80% 70%, rgba(102, 58, 36, 0.2), transparent 60%)',
  ashen: 'radial-gradient(ellipse at 30% 25%, rgba(168, 62, 34, 0.24), transparent 65%), radial-gradient(ellipse at 75% 80%, rgba(92, 36, 28, 0.22), transparent 60%)',
  north: 'radial-gradient(ellipse at 30% 25%, rgba(84, 148, 198, 0.24), transparent 65%), radial-gradient(ellipse at 80% 75%, rgba(58, 92, 138, 0.2), transparent 60%)',
  desert: 'radial-gradient(ellipse at 30% 25%, rgba(196, 148, 68, 0.24), transparent 65%), radial-gradient(ellipse at 80% 80%, rgba(132, 86, 42, 0.2), transparent 60%)',
  underdark: 'radial-gradient(ellipse at 35% 30%, rgba(108, 64, 168, 0.25), transparent 65%), radial-gradient(ellipse at 80% 75%, rgba(32, 22, 58, 0.3), transparent 60%)',
  cursed: 'radial-gradient(ellipse at 30% 25%, rgba(142, 52, 92, 0.24), transparent 65%), radial-gradient(ellipse at 80% 75%, rgba(62, 34, 74, 0.24), transparent 60%)',
};

const NODE_COLOR: Record<NodeType, string> = {
  fight: '#d96b63',
  elite: '#b983f0',
  event: '#6ca4eb',
  rest: '#6bc478',
  shop: '#e6c260',
  treasure: '#f29a3c',
  boss: '#f0d38a',
};

function nodePos(node: MapNode) {
  return {
    x: FIRST_COL_X + node.col * COL_STEP,
    y: PAD_Y + node.y * (MAP_H - PAD_Y * 2),
  };
}

function edgePath(x1: number, y1: number, x2: number, y2: number) {
  const cx = (x1 + x2) / 2;
  return `M ${x1} ${y1} C ${cx} ${y1}, ${cx} ${y2}, ${x2} ${y2}`;
}

/** Collects all node ids reachable forward from the given starting node ids. */
function forwardReachable(map: ActMap, startIds: string[]): Set<string> {
  const byId = new Map(map.nodes.map((n) => [n.id, n]));
  const seen = new Set<string>(startIds);
  const queue = [...startIds];
  while (queue.length) {
    const id = queue.shift()!;
    const n = byId.get(id);
    if (!n) continue;
    for (const nxt of n.next) {
      if (!seen.has(nxt)) {
        seen.add(nxt);
        queue.push(nxt);
      }
    }
  }
  return seen;
}

export function WorldMap({
  run,
  selectedId,
  onSelect,
  onTravel,
  bossName,
}: {
  run: Run;
  selectedId: string | null;
  onSelect: (nodeId: string) => void;
  onTravel: (choiceIndex: number) => void;
  bossName: string;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const map = run.map;
  if (!map) return null;

  const avail = availableMapNodes(map);
  const availIdxById = new Map<string, number>();
  run.choices.forEach((c, i) => {
    if (c.id) availIdxById.set(c.id, i);
  });
  const availIds = new Set(avail.map((n) => n.id));
  const reachable = forwardReachable(map, [...availIds]);
  const byId = new Map(map.nodes.map((n) => [n.id, n]));

  const width = FIRST_COL_X + (map.cols - 1) * COL_STEP + PAD_RIGHT;
  const curNode = getMapNode(map, map.currentNodeId);

  // Auto-scroll so the current node and upcoming choices sit comfortably in view.
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const focusX = curNode ? nodePos(curNode).x + COL_STEP * 0.8 : START_X + COL_STEP;
    const target = Math.max(0, focusX - el.clientWidth * 0.36);
    el.scrollTo({ left: target, behavior: 'smooth' });
  }, [map.act, map.currentNodeId]);

  const bgTint = REGION_TINT[map.regionId] ?? REGION_TINT.forest;
  const p1Node = map.playerNodes.p1;
  const p2Node = map.playerNodes.p2;
  const sameNode = p1Node === p2Node;

  function markerPos(nodeId: string | null, index: 0 | 1) {
    const n = getMapNode(map, nodeId);
    const base = n ? nodePos(n) : { x: START_X, y: MAP_H / 2 };
    const dx = sameNode ? (index === 0 ? -15 : 15) : 0;
    const dy = n ? -34 : -26;
    return { x: base.x + dx, y: base.y + dy };
  }

  return (
    <div
      class={`wmap-wrap ${run.isNight || map.regionId === 'underdark' ? 'is-night' : ''}`}
      style={{ backgroundImage: bgTint }}
      ref={scrollRef}
    >
      <div class="wmap-canvas" style={{ width: `${width}px`, height: `${MAP_H}px` }}>
        <svg class="wmap-svg" width={width} height={MAP_H} viewBox={`0 0 ${width} ${MAP_H}`}>
          {/* Start trails from camp to column 0 */}
          {map.nodes
            .filter((n) => n.col === 0)
            .map((n) => {
              const p = nodePos(n);
              const isTravelled = Boolean(n.visited);
              const isAvail = availIds.has(n.id);
              const cls = isTravelled ? 'edge-done' : isAvail ? 'edge-avail' : 'edge-dim';
              return <path key={`start-${n.id}`} d={edgePath(START_X, MAP_H / 2, p.x, p.y)} class={`wmap-edge ${cls}`} />;
            })}

          {/* Node-to-node trails */}
          {map.nodes.map((src) => {
            const p1 = nodePos(src);
            return src.next.map((dstId) => {
              const dst = byId.get(dstId);
              if (!dst) return null;
              const p2 = nodePos(dst);
              const isTravelled = Boolean(src.visited && dst.visited);
              const isAvail = src.id === map.currentNodeId && availIds.has(dst.id);
              const isFuture = reachable.has(src.id) && reachable.has(dst.id);
              const cls = isTravelled ? 'edge-done' : isAvail ? 'edge-avail' : isFuture ? 'edge-future' : 'edge-dim';
              return <path key={`${src.id}-${dst.id}`} d={edgePath(p1.x, p1.y, p2.x, p2.y)} class={`wmap-edge ${cls}`} />;
            });
          })}
        </svg>

        {/* Starting camp marker */}
        <div
          class="wmap-start"
          style={{ left: `${START_X}px`, top: `${MAP_H / 2}px` }}
          title="Act start"
        >
          <span class="tiny muted">Start</span>
        </div>

        {/* Map nodes */}
        {map.nodes.map((n) => {
          const p = nodePos(n);
          const revealed = isNodeRevealed(run, n);
          const isAvail = availIds.has(n.id);
          const isCurrent = map.currentNodeId === n.id;
          const isSelected = selectedId === n.id;
          const isVisited = Boolean(n.visited);
          const isUnreachable = !isVisited && !isCurrent && !reachable.has(n.id);
          const color = revealed ? NODE_COLOR[n.type] : 'var(--dim)';
          const label = !revealed ? '???' : n.type === 'boss' ? bossName : NODE_INFO[n.type].name;

          const handleClick = () => {
            if (!isAvail) return;
            const idx = availIdxById.get(n.id);
            if (isSelected && idx !== undefined) {
              onTravel(idx);
            } else {
              onSelect(n.id);
            }
          };

          return (
            <button
              key={n.id}
              type="button"
              class={[
                'wmap-node',
                n.type === 'boss' ? 'is-boss' : '',
                isAvail ? 'is-avail' : '',
                isSelected ? 'is-selected' : '',
                isCurrent ? 'is-current' : '',
                isVisited && !isCurrent ? 'is-visited' : '',
                !revealed ? 'is-fog' : '',
                isUnreachable ? 'is-dead' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              style={{
                left: `${p.x}px`,
                top: `${p.y}px`,
                '--nc': color,
              } as any}
              disabled={!isAvail}
              onClick={handleClick}
              title={revealed ? `${label} (step ${n.col + 1})` : 'Shrouded in fog'}
            >
              <Icon name={revealed ? nodeIconName(n.type) : 'fog'} size={n.type === 'boss' ? 24 : 19} />
              <span class="wmap-lbl">{label}</span>
            </button>
          );
        })}

        {/* Per-player markers (side-by-side when together, separate when split) */}
        {run.heroes.map((h, i) => {
          const pos = markerPos(map.playerNodes[h.id], i as 0 | 1);
          return (
            <div
              key={h.id}
              class="wmap-hero"
              style={{ left: `${pos.x}px`, top: `${pos.y}px` }}
              title={h.name}
            >
              <Portrait hero={h} size={28} still showBadge={false} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
