import type { ChallengeModId, Run, StartingPerkId } from './types';
import type { LegendaryBatch } from './data/items';

export interface StartingPerkDef {
  id: StartingPerkId;
  name: string;
  cost: number;
  icon: string;
  desc: string;
}

export const STARTING_PERKS: Record<StartingPerkId, StartingPerkDef> = {
  veteransBlade: { id: 'veteransBlade', name: "Veteran's Blade", cost: 25, icon: '⚔️', desc: 'Start with a Rare weapon.' },
  stockedBelt: { id: 'stockedBelt', name: 'Stocked Belt', cost: 20, icon: '🧴', desc: 'Start with 2 extra Healing Potions.' },
  luckyCharm: { id: 'luckyCharm', name: 'Lucky Charm', cost: 25, icon: '🍀', desc: 'The party starts with +1 reroll token.' },
  fatPurse: { id: 'fatPurse', name: 'Fat Purse', cost: 20, icon: '💰', desc: 'Start with +60 bonus gold.' },
  scoutsMap: { id: 'scoutsMap', name: "Scout's Map", cost: 30, icon: '🗺️', desc: 'See 1 extra step through fog during Act 1.' },
  battleReady: { id: 'battleReady', name: 'Battle-Ready', cost: 35, icon: '⚡', desc: 'The first fight of each act starts with a full team meter.' },
  secondWind: { id: 'secondWind', name: 'Second Wind', cost: 30, icon: '🪶', desc: 'The party\'s first revive costs one step less.' },
  tinkerer: { id: 'tinkerer', name: 'Tinkerer', cost: 25, icon: '⚒️', desc: 'Start with 12 Essence for the Forge.' },
};

export const STARTING_PERK_IDS = Object.keys(STARTING_PERKS) as StartingPerkId[];

export interface LegendaryBatchDef {
  id: Exclude<LegendaryBatch, 'core'>;
  name: string;
  cost: number;
  desc: string;
}

export const LEGENDARY_BATCHES: Record<Exclude<LegendaryBatch, 'core'>, LegendaryBatchDef> = {
  batch1: {
    id: 'batch1',
    name: 'Relics of the Road I',
    cost: 40,
    desc: "Unlocks 6 signature legendaries: Duo's Sigil, Vial of Plague, Merchant's Seal, Twinblade Pact, Bulwark of Two, Ember Heart.",
  },
  batch2: {
    id: 'batch2',
    name: 'Relics of the Road II',
    cost: 55,
    desc: "Unlocks 6 signature legendaries: Seer's Circlet, Mirror Plate, Bloodstep Greaves, Pathfinder's Treads, Phoenix Feather, Hourglass of Dusk.",
  },
};

export interface ChallengeModDef {
  id: ChallengeModId;
  name: string;
  scoreMult: number;
  desc: string;
}

export const CHALLENGE_MODS: Record<ChallengeModId, ChallengeModDef> = {
  toughFoes: { id: 'toughFoes', name: 'Hardened Foes', scoreMult: 0.25, desc: 'Enemies have +20% max HP.' },
  scarceRest: { id: 'scarceRest', name: 'Long March', scoreMult: 0.2, desc: 'Fewer rest nodes on the map.' },
  noAct1Shop: { id: 'noAct1Shop', name: 'Lean Provisions', scoreMult: 0.15, desc: 'No shops appear in Act 1.' },
  cursedRoad: { id: 'cursedRoad', name: 'Cursed Road', scoreMult: 0.25, desc: 'Enemies deal +15% damage.' },
};

export const CHALLENGE_MOD_IDS = Object.keys(CHALLENGE_MODS) as ChallengeModId[];

export interface MilestoneDef {
  id: 'act1' | 'act2' | 'act3' | 'ending';
  label: string;
  reward: string;
  renownBonus: number;
}

export const MILESTONES: MilestoneDef[] = [
  { id: 'act1', label: 'Beat an Act 1 boss', reward: '+15 Renown bonus', renownBonus: 15 },
  { id: 'act2', label: 'Beat an Act 2 boss', reward: '+20 Renown bonus', renownBonus: 20 },
  { id: 'act3', label: 'Beat an Act 3 boss', reward: '+25 Renown bonus', renownBonus: 25 },
  { id: 'ending', label: 'Complete a 4-Act run', reward: 'Unlocks Challenge Mode + 40 Renown', renownBonus: 40 },
];

export function challengeScoreMultiplier(challenges?: ChallengeModId[]): number {
  if (!challenges?.length) return 1;
  return 1 + challenges.reduce((s, id) => s + (CHALLENGE_MODS[id]?.scoreMult ?? 0), 0);
}

/** Renown earned at the end of a run (or when recording progress). */
export function calculateRenown(run: Run, outcome: 'victory' | 'wipe'): number {
  const fromDistance = Math.floor(run.distance * 1.5);
  const fromElites = (run.stats.elitesKilled ?? 0) * 4;
  const fromBosses = run.stats.bossesKilled * 15;
  const fromVictory = outcome === 'victory' ? 30 : 0;
  return Math.max(5, Math.round((fromDistance + fromElites + fromBosses + fromVictory) * challengeScoreMultiplier(run.challenges)));
}
