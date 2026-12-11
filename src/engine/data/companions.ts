import type { Stat } from '../types';

export type CompanionTemplateId = 'sellsword' | 'hedgeWitch' | 'scout' | 'scholar' | 'thief' | 'beast';

export interface CompanionTemplate {
  id: CompanionTemplateId;
  roleName: string;
  icon: string;
  combatDesc: string;
  outOfCombatDesc: string;
  /** Bonus stat on skill checks while traveling with this companion. */
  checkStat?: Stat;
  checkBonus?: number;
  /** Extra map vision steps while traveling with this companion. */
  visionBonus?: number;
  /** Extra treasure item chance or gold bonus. */
  bonusGoldPct?: number;
  names: string[];
}

export const COMPANIONS: Record<CompanionTemplateId, CompanionTemplate> = {
  sellsword: {
    id: 'sellsword',
    roleName: 'Sellsword',
    icon: '⚔️',
    combatDesc: 'Strikes a front-row enemy each turn.',
    outOfCombatDesc: '+2 on Might checks.',
    checkStat: 'might',
    checkBonus: 2,
    names: ['Garrick', 'Bran', 'Tova', 'Haldor', 'Rhea'],
  },
  hedgeWitch: {
    id: 'hedgeWitch',
    roleName: 'Hedge Witch',
    icon: '🌿',
    combatDesc: 'Heals the most wounded hero each turn.',
    outOfCombatDesc: '+2 on Spirit checks.',
    checkStat: 'spirit',
    checkBonus: 2,
    names: ['Mab', 'Sybil', 'Orla', 'Fenn', 'Vesper'],
  },
  scout: {
    id: 'scout',
    roleName: 'Scout',
    icon: '🏹',
    combatDesc: 'Shoots a back-row enemy each turn.',
    outOfCombatDesc: '+1 map vision step.',
    visionBonus: 1,
    names: ['Wren', 'Kestrel', 'Jory', 'Bram', 'Lark'],
  },
  scholar: {
    id: 'scholar',
    roleName: 'Scholar',
    icon: '📜',
    combatDesc: 'Exposes an enemy each turn.',
    outOfCombatDesc: '+2 on Mind checks.',
    checkStat: 'mind',
    checkBonus: 2,
    names: ['Aldous', 'Celia', 'Oswin', 'Petra', 'Milo'],
  },
  thief: {
    id: 'thief',
    roleName: 'Thief',
    icon: '🗝️',
    combatDesc: 'Stabs an enemy and steals gold each turn.',
    outOfCombatDesc: '+2 on Agility checks and +15% gold found.',
    checkStat: 'agility',
    checkBonus: 2,
    bonusGoldPct: 15,
    names: ['Pip', 'Sable', 'Corvo', 'Nyx', 'Vex'],
  },
  beast: {
    id: 'beast',
    roleName: 'Hound',
    icon: '🐺',
    combatDesc: 'Shields the front-row hero and bites an enemy.',
    outOfCombatDesc: '+1 map vision step and +10% gold found.',
    visionBonus: 1,
    bonusGoldPct: 10,
    names: ['Fang', 'Ash', 'Bramble', 'Cinder', 'Thorn'],
  },
};

export const COMPANION_IDS = Object.keys(COMPANIONS) as CompanionTemplateId[];
