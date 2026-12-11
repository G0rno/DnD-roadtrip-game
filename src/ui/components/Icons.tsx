// Crisp offline SVG icons for items, consumables, map nodes and classes.
// Inherit color via currentColor so rarity and node tints apply automatically.
import type { JSX } from 'preact';
import type { ClassId, ConsumableId, Item, NodeType } from '../../engine/types';

export type IconName =
  // Weapons
  | 'swordShield'
  | 'greataxe'
  | 'daggers'
  | 'bow'
  | 'staff'
  | 'wand'
  | 'mace'
  | 'flail'
  // Armor & slots
  | 'weapon'
  | 'head'
  | 'chest'
  | 'legs'
  | 'feet'
  | 'trinket'
  | 'ring'
  | 'amulet'
  | 'charm'
  | 'talisman'
  // Consumables
  | 'potion'
  | 'greaterPotion'
  | 'antidote'
  | 'bomb'
  | 'smokeBomb'
  | 'elixir'
  | 'whetstone'
  | 'wardScroll'
  | 'focusTonic'
  | 'meterDraught'
  // Map nodes
  | 'fight'
  | 'elite'
  | 'event'
  | 'rest'
  | 'shop'
  | 'treasure'
  | 'boss'
  | 'fog'
  // Classes & misc
  | 'fighter'
  | 'rogue'
  | 'mage'
  | 'cleric'
  | 'lock'
  | 'belt'
  | 'grave';

const PATHS: Record<IconName, JSX.Element> = {
  // ---------- Weapons ----------
  swordShield: (
    <>
      <path d="M5 4l9 9-1.5 1.5L3.5 5.5 5 4z" />
      <path d="M12.5 11.5L15 9l1.5 1.5-2.5 2.5" />
      <path d="M12 4.5L19 7v5.5c0 4-3 6.8-7 8.2-4-1.4-7-4.2-7-8.2V11l2 2v-.5c0 2.7 2 4.8 5 5.9 3-1.1 5-3.2 5-5.9V8.5L12 6.8V4.5z" />
    </>
  ),
  weapon: (
    <>
      <path d="M19.5 4.5L10 14l-2-2 9.5-9.5H20v2h-.5z" />
      <path d="M7 11l6 6-1.5 1.5-2-2L6 20l-2-2 3.5-3.5-2-2L7 11z" />
    </>
  ),
  greataxe: (
    <>
      <rect x="11" y="3" width="2" height="18" rx="0.8" />
      <path d="M11 6C7 5.5 4.5 7.5 4 11c2.5.5 5 .2 7-1V6z" />
      <path d="M13 6c4-.5 6.5 1.5 7 5-2.5.5-5 .2-7-1V6z" />
    </>
  ),
  daggers: (
    <>
      <path d="M4 4l6.5 6.5L9 12 4 6V4zM9 12l2 2-1.5 1.5-1-1L6.5 16.5 5 15l2-2-1-1 1.5-1.5L9 12z" />
      <path d="M20 4l-6.5 6.5L15 12l5-6V4zM15 12l-2 2 1.5 1.5 1-1 2 2L19 15l-2-2 1-1-1.5-1.5L15 12z" />
    </>
  ),
  bow: (
    <>
      <path d="M7 4c6 2 10 5.5 10 8s-4 6-10 8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" />
      <line x1="7" y1="4" x2="7" y2="20" stroke="currentColor" stroke-width="1.2" opacity="0.7" />
      <path d="M4 12h15m0 0l-3-2.5m3 2.5l-3 2.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
    </>
  ),
  staff: (
    <>
      <line x1="6" y1="20" x2="15" y2="8" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" />
      <circle cx="16.5" cy="6" r="3.2" fill="none" stroke="currentColor" stroke-width="1.8" />
      <circle cx="16.5" cy="6" r="1.3" />
    </>
  ),
  wand: (
    <>
      <rect x="4" y="6" width="10" height="13" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.8" />
      <line x1="7" y1="6" x2="7" y2="19" stroke="currentColor" stroke-width="1.3" />
      <line x1="15" y1="16" x2="20.5" y2="5.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
      <path d="M20 3l.8 1.6 1.6.4-1.2 1.2.3 1.6-1.5-.8-1.5.8.3-1.6-1.2-1.2 1.6-.4L20 3z" />
    </>
  ),
  mace: (
    <>
      <line x1="5" y1="19" x2="14" y2="10" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" />
      <circle cx="15.5" cy="8.5" r="3.5" />
      <path d="M15.5 3v2M21 8.5h-2M19.5 4.5l-1.4 1.4M11.5 4.5l1.4 1.4M19.5 12.5l-1.4-1.4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
    </>
  ),
  flail: (
    <>
      <line x1="4" y1="19" x2="11" y2="12" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" />
      <path d="M11 12c2-2 4-4 6-3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="2 1.5" />
      <circle cx="17.5" cy="11" r="3.2" />
      <path d="M17.5 6.5v1.2M17.5 14.3v1.2M13 11h1.2M20.8 11H22" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
    </>
  ),

  // ---------- Armor & Slots ----------
  head: (
    <>
      <path d="M5 13a7 7 0 0114 0v5l-3 2v-4H8v4l-3-2v-5z" />
      <rect x="11" y="10" width="2" height="6" fill="var(--bg, #121014)" />
      <rect x="8" y="12" width="8" height="1.8" fill="var(--bg, #121014)" />
    </>
  ),
  chest: (
    <>
      <path d="M7 4l3 2h4l3-2 3 3-2 4v8l-6 2-6-2v-8L4 7l3-3z" />
      <path d="M12 7v11M8.5 11h7" stroke="var(--bg, #121014)" stroke-width="1.3" opacity="0.6" />
    </>
  ),
  legs: (
    <>
      <path d="M6 4h12l-1 16h-4l-1-9-1 9H7L6 4z" />
      <line x1="6" y1="7" x2="18" y2="7" stroke="var(--bg, #121014)" stroke-width="1.3" opacity="0.6" />
    </>
  ),
  feet: (
    <>
      <path d="M7 4h6v9l5 2.5V19H6V4h1z" />
      <line x1="7" y1="9" x2="13" y2="9" stroke="var(--bg, #121014)" stroke-width="1.3" opacity="0.6" />
    </>
  ),
  trinket: (
    <>
      <circle cx="12" cy="13.5" r="6" fill="none" stroke="currentColor" stroke-width="2.2" />
      <polygon points="12,4 15,7.5 12,9.5 9,7.5" />
    </>
  ),
  ring: (
    <>
      <circle cx="12" cy="13.5" r="6" fill="none" stroke="currentColor" stroke-width="2.2" />
      <polygon points="12,4 15,7.5 12,9.5 9,7.5" />
    </>
  ),
  amulet: (
    <>
      <path d="M7 4c0 3.5 2.2 6 5 6s5-2.5 5-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
      <polygon points="12,9.5 16.5,14.5 12,20.5 7.5,14.5" />
    </>
  ),
  charm: (
    <>
      <path d="M12 3l2.6 5.4 6 .8-4.3 4.2 1 6L12 16.6 6.7 19.4l1-6-4.3-4.2 6-.8L12 3z" />
    </>
  ),
  talisman: (
    <>
      <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.8" />
      <polygon points="12,5.5 17.5,15.5 6.5,15.5" fill="none" stroke="currentColor" stroke-width="1.6" />
      <circle cx="12" cy="12.5" r="1.8" />
    </>
  ),

  // ---------- Consumables ----------
  potion: (
    <>
      <rect x="9.5" y="3" width="5" height="2.5" rx="0.8" />
      <path d="M10 5.5v3L6 13.5A5.5 5.5 0 0011.2 21h1.6A5.5 5.5 0 0018 13.5l-4-5v-3h-4z" />
      <path d="M8.5 15h7" stroke="var(--bg, #121014)" stroke-width="1.5" opacity="0.55" />
    </>
  ),
  greaterPotion: (
    <>
      <rect x="9" y="2.5" width="6" height="2.5" rx="0.8" />
      <path d="M10 5v2.8L5.2 13A6 6 0 0011 21h2a6 6 0 005.8-8L14 7.8V5h-4z" />
      <path d="M12 12v5M9.5 14.5h5" stroke="var(--bg, #121014)" stroke-width="1.8" stroke-linecap="round" />
    </>
  ),
  antidote: (
    <>
      <rect x="10" y="3" width="4" height="2.2" rx="0.7" />
      <path d="M10.5 5.2v3.3L7 15a4.5 4.5 0 004.2 6h1.6A4.5 4.5 0 0017 15l-3.5-6.5V5.2h-3z" />
      <circle cx="12" cy="15.5" r="2" fill="var(--bg, #121014)" opacity="0.55" />
    </>
  ),
  bomb: (
    <>
      <circle cx="11" cy="14" r="6.5" />
      <path d="M14 8.5l2-2.5c1-1.2 2.5-1.2 3.5-.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
      <circle cx="20" cy="5.5" r="1.5" />
    </>
  ),
  smokeBomb: (
    <>
      <circle cx="9" cy="14" r="4.5" opacity="0.85" />
      <circle cx="14.5" cy="13" r="5" />
      <circle cx="12" cy="9" r="3.8" opacity="0.7" />
    </>
  ),
  elixir: (
    <>
      <polygon points="12,3 17,9 15,20 9,20 7,9" />
      <line x1="8.5" y1="13" x2="15.5" y2="13" stroke="var(--bg, #121014)" stroke-width="1.5" opacity="0.6" />
    </>
  ),
  whetstone: (
    <>
      <polygon points="4,15 15,5 20,9 9,19" />
      <path d="M16 4l1.5 1.5M19 11l1.5 1.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
    </>
  ),
  wardScroll: (
    <>
      <path d="M6 5h10a2 2 0 012 2v10a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2z" fill="none" stroke="currentColor" stroke-width="1.8" />
      <path d="M12 8l3.5 1.5v2.8c0 2-1.4 3.4-3.5 4.2-2.1-.8-3.5-2.2-3.5-4.2V9.5L12 8z" />
    </>
  ),
  focusTonic: (
    <>
      <path d="M13 3L6 13h5l-1 8 8-11h-5l0-7z" />
    </>
  ),
  meterDraught: (
    <>
      <path d="M12 3c3.5 4 6 7 6 10.5a6 6 0 11-12 0C6 10 8.5 7 12 3z" />
      <path d="M12 10c1.5 2 2.5 3.3 2.5 4.8a2.5 2.5 0 11-5 0C9.5 13.3 10.5 12 12 10z" fill="var(--bg, #121014)" opacity="0.55" />
    </>
  ),

  // ---------- Map Nodes ----------
  fight: (
    <>
      <path d="M5 4l14 14m0-14L5 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" />
      <path d="M4 15l5 5M20 15l-5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
    </>
  ),
  elite: (
    <>
      <path d="M12 3a7 7 0 00-7 7c0 2.5 1.2 4.4 3 5.5V19h8v-3.5c1.8-1.1 3-3 3-5.5a7 7 0 00-7-7z" />
      <circle cx="9.2" cy="10.5" r="1.5" fill="var(--bg, #121014)" />
      <circle cx="14.8" cy="10.5" r="1.5" fill="var(--bg, #121014)" />
      <path d="M10 19v-2M12 19v-2M14 19v-2" stroke="var(--bg, #121014)" stroke-width="1.4" />
    </>
  ),
  event: (
    <>
      <path d="M9 9a3.2 3.2 0 116 1.5c0 2-3 2.3-3 4.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" />
      <circle cx="12" cy="18.8" r="1.6" />
    </>
  ),
  rest: (
    <>
      <path d="M12 3c2.5 3 4.5 5.4 4.5 8.5a4.5 4.5 0 11-9 0C7.5 8.4 9.5 6 12 3z" />
      <path d="M5 19l14-3M5 16l14 3" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
    </>
  ),
  shop: (
    <>
      <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2.2" />
      <path d="M12 7v10M9.5 9.8c0-1.1 1.1-1.8 2.5-1.8s2.5.7 2.5 1.8c0 2.2-5 1.4-5 3.9 0 1.1 1.1 1.8 2.5 1.8s2.5-.7 2.5-1.8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
    </>
  ),
  treasure: (
    <>
      <rect x="4" y="8" width="16" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="2" />
      <path d="M4 12h16M10 12v3h4v-3" fill="none" stroke="currentColor" stroke-width="1.8" />
      <path d="M6 8c0-2 2.5-3.5 6-3.5s6 1.5 6 3.5" fill="none" stroke="currentColor" stroke-width="1.8" />
    </>
  ),
  boss: (
    <>
      <path d="M3 18L5 7l4.5 4.5L12 5l2.5 6.5L19 7l2 11H3z" />
      <rect x="4" y="19" width="16" height="2" rx="0.8" />
    </>
  ),
  fog: (
    <>
      <circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-dasharray="3 2.5" opacity="0.7" />
      <path d="M10 9.5a2 2 0 113.5 1.4c-.6.6-1.5 1-1.5 2.1" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
      <circle cx="12" cy="15.8" r="1.1" />
    </>
  ),

  // ---------- Classes & Misc ----------
  fighter: (
    <>
      <path d="M12 3l8 3v6c0 4.6-3.4 7.8-8 9.2C7.4 19.8 4 16.6 4 12V6l8-3z" />
    </>
  ),
  rogue: (
    <>
      <path d="M19 4L9 14l-2-2L17 2l2 2zM6 12l6 6-1.5 1.5L8 17l-3 3-1-1 3-3-2.5-2.5L6 12z" />
    </>
  ),
  mage: (
    <>
      <path d="M12 2l2.5 6.5L21 11l-6.5 2.5L12 20l-2.5-6.5L3 11l6.5-2.5L12 2z" />
    </>
  ),
  cleric: (
    <>
      <rect x="10" y="3" width="4" height="18" rx="1" />
      <rect x="5" y="7" width="14" height="4" rx="1" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V8a4 4 0 018 0v3" fill="none" stroke="currentColor" stroke-width="2" />
    </>
  ),
  belt: (
    <>
      <rect x="3" y="9" width="18" height="6" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.8" />
      <rect x="9" y="8" width="6" height="8" rx="1" fill="none" stroke="currentColor" stroke-width="1.8" />
    </>
  ),
  grave: (
    <>
      <path d="M6 20v-9a6 6 0 1112 0v9H6z" />
      <rect x="4" y="19" width="16" height="2" rx="0.8" />
      <path d="M12 8v6M9.5 10.5h5" stroke="var(--bg, #121014)" stroke-width="1.6" stroke-linecap="round" />
    </>
  ),
};

export function Icon({ name, size = 20, class: cls = '' }: { name: IconName; size?: number; class?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      class={`ico ${cls}`}
      aria-hidden="true"
    >
      {PATHS[name] ?? PATHS.trinket}
    </svg>
  );
}

export function itemIconName(item: Item): IconName {
  if (item.slot === 'weapon' && item.baseId in PATHS) return item.baseId as IconName;
  if (item.slot === 'trinket' && item.baseId in PATHS) return item.baseId as IconName;
  return item.slot as IconName;
}

export function slotIconName(slot: string): IconName {
  const k = slot.replace(/\d/, '');
  return (k in PATHS ? k : 'trinket') as IconName;
}

export function consumableIconName(id: ConsumableId): IconName {
  return (id in PATHS ? id : 'potion') as IconName;
}

export function nodeIconName(type: NodeType): IconName {
  return type;
}

export function classIconName(cls: ClassId): IconName {
  return cls;
}
