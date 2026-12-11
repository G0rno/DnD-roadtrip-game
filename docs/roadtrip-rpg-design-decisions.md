---
type: reference
project: roadtrip-rpg
status: active
updated: 2026-10-24
---

# Roadtrip RPG: Design decisions (Phase 1)

Full record of the Phase 1 design decisions, moved here from [[roadtrip-rpg-state]] on 2026-10-24 so the state note stays a short snapshot. Wording unchanged.

## Platform and architecture (2026-10-19)
- **Platform:** a web app (PWA) installed on the iPad home screen. No Mac, App Store or Apple developer account needed. Hosted free on GitHub Pages. See [[roadtrip-rpg-architecture]].
- **Game Master:** a hybrid. Code runs the rules (stats, dice, HP, combat, inventory, saves). The AI only narrates and generates events within those rules.
- **AI access:** the Claude API, billed separately from the Pro plan. Haiku 5.5 handles routine turns and Sonnet 5.5 handles key story moments. Estimated cost is about $3–10 for the whole trip, $10–40 worst case. Credits are prepaid, with a spending limit set in the Console.
- **Offline play:** the rules engine works with no signal. While online, the AI pre-writes upcoming scenes into a buffer. With no buffer, the game falls back to template narration.
- **Car experience:** audio-first. Text-to-speech narration lets the driver play by ear, and the passenger controls the iPad.
- **Rules base:** a simplified D&D 5e, using the free official rules subset (SRD, Creative Commons).
- **Roles:** Claude writes all the code. Gabriel makes design decisions and tests (about 3–5 hours a week).
- **Visuals:** a simple RPG look for tracking the game: health bars, inventory grid, character sheets, combat screen, portraits and icons from free asset packs, and a procedurally generated node map. No AI images, no walkable tile world. Adds about 1 week. See [[roadtrip-rpg-architecture]].

## Section 1: Run structure (2026-10-19)
- **Run structure:** roguelike at the core. Players grow stronger over time and enemies scale up too. A well-optimized party can outpace the scaling, so a run can last a long time. A run has an ending (a climax or final boss), then the option to continue in an endless mode until the party dies.
- **Enemy scaling:** based on distance travelled on the map.
- **Run length:** about 20 hours to reach the ending.
- **Death and revive:** a fallen player can be revived, quickly, so neither player is idle for long. Several ways: a short revive adventure, or giving up XP, health or an item.
- **Progression between runs:** yes (meta-progression).
- **Anti-farming:** cleared or lower-difficulty areas give no rewards, or so little XP that staying there is pointless.
- **Skill over luck:** optimization and build choices should decide how strong the party is. Luck mechanics stay in the game, but play a small role.
- **Acts:** 4 acts of about 5 h each, each with its own region, map and act boss.
- **Core loop:** longer nodes of about 30 min (mini-quests with several scenes), still combat-heavy. About 10 nodes per act.
- **Final boss:** the villain the AI generates at the start of each run, foreshadowed through the acts.
- **Wipe:** if both players are down, retry from the start of the current act with a penalty.
- **Wipe penalty:** roll back to the act-start snapshot, and each player gets a different random curse from a set.
- **Endless mode:** a new region about every 2 h, each scaling faster than the last. No checkpoints: the first wipe ends the run.
- **Score:** distance travelled + bosses killed. Records: furthest distance, fastest ending, and a hall of fame of past parties.
- **Wipe curses (2026-10-20):** 10 curses; each lasts until the act boss is beaten; a second wipe in the same act adds another; a shrine can lift one; high Spirit weakens them. See [[roadtrip-rpg-curses]].

## Section 2: Characters
- **Stats:** 4 stats (e.g. Might, Agility, Mind, Spirit).
- **Classes:** 4 core at the start (Fighter, Rogue, Mage, Cleric), 3–4 more unlocked through meta-progression.
- **Origins:** races and backgrounds both kept.
- **Abilities:** limited by cooldowns.
- **Character creation:** about 5 min, guided, with a randomize option per step or for the whole character.
- **Leveling:** each level gives HP and a choice of 1 of 3 talents/abilities; a stat point every 3 levels. XP curve is front-loaded: fast levels early, slower later. Exact curve tuned during balancing.
- **HP and rests:** HP carries over between fights; healing at rest nodes and with potions.
- **Revive escalation:** each revive in a run costs more than the last.
- **Characters:** classes, combos, races and backgrounds approved; see [[roadtrip-rpg-characters]].

## Section 3: Rolls and luck
- **Combat rolls:** none. Attacks always hit with fixed damage in a narrow range; dodge and crit are % chances from Agility.
- **Skill checks:** 2d10 + stat (one of the 4 stats) vs a difficulty that scales with distance.
- **Information:** odds shown before every roll; enemy intentions shown in combat.
- **Luck:** crits, no fumbles. The party shares a few reroll tokens earned through play.

## Section 4: Combat
- **Combat structure:** team turns (both players, then enemies); front and back rows; 1 main action + 1 minor per turn; fights last about 6–8 min.
- **Enemies:** a family per region built from shared roles; optional elite nodes with random modifiers; bosses with 2–3 phases and a signature mechanic.
- **Status effects:** about 10 (4 class statuses + Poison, Burn, Bleed, Weak, Shield, Regen).
- **Fleeing:** allowed except vs bosses; no reward and a gold or item cost.

## Section 5: Co-op
- **Co-op:** class combos plus a team meter that powers a duo ultimate.
- **Party splits:** rare (about 1 per act), story-driven; scenes alternate every 3–5 min; reunion combines finds and gives a buff and a full team meter.
- **Loot and XP:** shared gold, drafted items, XP shared equally.
- **Death:** 0 HP means dead (no downed state). The fallen player plays the revive adventure while the other continues.

## Section 6: Map and world
- **Map:** branching graph per act (about 10 nodes deep, 2–3 choices per step), fog of war showing node types 2 steps ahead.
- **Regions:** pool of about 8; each run picks 4, ordered by danger. 8 regions approved; see [[roadtrip-rpg-world]].
- **Time:** light day/night cycle; night is harder with better loot and different events.
- **Setting and tone:** vary per run, rolled along with the villain.

## Section 7: Items (2026-10-20)
- **Items:** weapons, armor, trinkets, consumables; code sets stats, the AI names them. 7 slots per character: Weapon, Head, Chest, Legs, Feet, 2 Trinkets.
- **Rarity:** Common, Rare, Epic, Legendary (0/1/2/2+unique affixes from a curated pool, narrow ranges). Legendaries are build-defining. Item power scales with distance. No class restrictions; "best for" tags help the draft.
- **Inventory:** shared bag of about 10 slots + 3 belt slots per player for consumables (using one is a minor action).
- **Economy:** shared gold, reset each run; sell at about 25%. Shop nodes: about 6 items, always potions, 1 paid reroll. Light crafting: salvage to Essence, then upgrade a tier (up to Epic) or reroll one affix at rest nodes. No recipes. Content draft: [[roadtrip-rpg-items]].
- **Drops:** every enemy grade can drop every rarity; tougher enemies shift the odds up (e.g. normal fight 0.5% Legendary, elite 5%, boss 15%). Bosses guarantee one Epic+.
- **Legendaries:** hybrid. About 30 hand-coded signature legendaries + unlimited AI-composed ones built from a coded toolkit (triggers, effects, conditions) within a power budget, validated by code. Pre-generated into the offline buffer.
- **Rest nodes:** a choice between Rest (heal) and Forge (upgrade or reroll), not both.

## Section 8: Game Master (2026-10-20)
- **Event types:** social, puzzles, traps, moral choices, merchants, companions, shrines, villain encounters. One fair narrator whose tone follows the run's setting. Set choices + "Something else" free text, mapped by the AI to a stat + difficulty; combat set actions only. Code runs all numbers; the AI picks from coded outcome tiers. A story bible generated at run start; act bosses are the villain's lieutenants.
- **Language:** UI in English; narration in English or French (a setting).
- **Content:** mature (18+): gore, swearing, horror, dark themes; sexual content off-screen (API usage policy). Content draft: [[roadtrip-rpg-game-master]].

## Section 9: Meta-progression (2026-10-20)
- Built for about 4–5 runs on the trip, so unlocks come fast. Options over power. Milestones unlock classes (Ranger, Paladin, Warlock via act 1–3 bosses; Bard at the first ending). Renown, earned even on failed runs, buys starting perks, legendaries, talents and content at the Camp screen. Challenge mode after the first ending. Hall of fame with AI chronicles. See [[roadtrip-rpg-meta-progression]].

## Section 10: Car and audio (2026-10-20)
- iPad built-in voices (offline, free), one narrator + NPC variations + a villain voice. The driver hears everything needed to play; no decision timers. Driver input relayed by the passenger only (voice input dropped). Manual pause only; recap on resume. Sessions of 1–3 h with node ends as stopping points. See [[roadtrip-rpg-car-audio]].

## Section 11: Visuals (decided by Claude 2026-10-20, tweak later)
- game-icons.net icons for everything (the AI picks icons for generated content), Kenney UI, dark fantasy look, night driving mode with a screen-off option, landscape locked. All free. See [[roadtrip-rpg-visuals]].

## Section 12: Technical (2026-10-20)
- Autosave after every action, no undo (snapshots only for wipe rollback), 3 run slots + meta save, export to Files. Sonnet for key story moments (~10%), Haiku otherwise; combat rounds use templates; prompt caching. Offline buffer of about 3 h. API cost shown in Settings with a budget mode. See [[roadtrip-rpg-architecture]].
