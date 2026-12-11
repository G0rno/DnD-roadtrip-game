---
type: note
project: roadtrip-rpg
status: active
updated: 2026-10-20
---

# Roadtrip RPG: Design checklist

Everything to decide for the game design document (Phase 1). Checked items are decided; details are in [[roadtrip-rpg-state]].

## 1. Run structure and core loop

- [x] Roguelike runs: both sides scale; a well-optimized party can outpace enemies
- [x] Ending after about 20 hours, then an optional endless mode until death
- [x] Enemy scaling based on distance travelled on the map
- [x] Anti-farming: little or no reward in areas below the party's level
- [x] Acts: 4 acts of about 5 h each, each with its own region, map and act boss
- [x] Play loop: longer nodes of about 30 min (mini-quests of several scenes), combat-heavy
- [x] Final boss: the villain generated at the start of the run, foreshadowed across acts
- [x] Wipe (both down): roll back to the start of the current act; each player gets a different random curse from a set
- [x] Curses: 10 curses, last until the act boss is beaten, stack on repeat wipes, liftable at shrines; see [[roadtrip-rpg-curses]]
- [x] Endless mode: a new region about every 2 h, each scaling faster than the last; no checkpoints, first wipe ends the run
- [x] Score: distance travelled + bosses killed. Records: furthest distance, fastest ending, hall of fame of past parties



## 2. Characters

- [x] Stats: 4 stats (Might, Agility, Mind, Spirit)
- [x] Classes: 4 core at the start (Fighter, Rogue, Mage, Cleric), 4 unlockable (Ranger, Paladin, Warlock, Bard)
- [x] Class roles, starting kit, synergies for 2 players: see [[roadtrip-rpg-characters]]
- [x] Races and backgrounds: 4 races (Human, Dwarf, Elf, Gnome), 6 backgrounds; see [[roadtrip-rpg-characters]]
- [x] Character creation: about 5 min, guided (race, class, background, stat points), with a randomize option per step or for the whole character
- [x] Leveling: each level gives HP and a choice of 1 of 3 talents/abilities; a stat point every 3 levels
- [x] XP curve: fast levels early, slower later (XP needed grows each level). Exact curve tuned during balancing
- [x] Ability system: cooldowns
- [x] HP carries over between fights; healing at rest nodes and with potions
- [x] Revives get progressively more costly each time within a run


## 3. Rules and dice

- [x] Skill over luck: builds and optimization decide power; luck exists but plays a small role
- [x] Combat: attacks always hit, with fixed damage in a narrow range. Dodge and crit are % chances from stats (Agility). No attack roll
- [x] Skill checks: 2d10 + stat vs a difficulty number (bell curve, so stats decide most outcomes)
- [x] Show the odds before a roll, and show enemy intentions (what each enemy plans next turn)
- [x] Skill checks use the 4 stats directly; difficulty scales with distance; races and backgrounds add bonuses
- [x] Luck: crits (no fumbles); the party shares a few reroll tokens, earned through play
- [x] Resting and healing: HP carries over; heal at rest nodes and with potions


## 4. Combat

- [x] Turn order: team turns. Both players act in any order (to set up combos), then all enemies act as their intentions showed
- [x] Positioning: front and back rows on each side. Melee hits the front row; the back row is safer
- [x] Actions per turn: 1 main action (attack or ability) + 1 minor (item, swap row, defend)
- [x] Enemies: a family per region, built from shared roles (brute, archer, caster, support/healer), with readable intention patterns
- [x] Elites: optional map nodes with better loot; each elite has 1–2 random modifiers (e.g. Armored, Vampiric, Enraged)
- [x] Bosses: 2–3 phases and one signature mechanic, coded by hand and themed by the AI. The final villain works the same way
- [x] Status effects: about 10. The 4 class statuses (Staggered, Exposed, Frozen, Blessed) plus Poison, Burn, Bleed, Weak, Shield, Regen
- [x] Target length of a normal fight: about 6–8 min (5–7 rounds)
- [x] Fleeing: allowed in any fight except bosses; no reward, and the party loses some gold or an item


## 5. Co-op, split party and death

- [x] Co-op synergies: class combos plus a shared team meter, filled by landing combos and spent on a duo ultimate
- [x] Party splits: rare and story-driven, about 1 per act, from map forks or story events. Solo scenes must work by ear for the driver
- [x] Split scenes alternate every 3–5 min, ideally on a cliffhanger
- [x] Reunion: each player brings back loot or a clue; reuniting gives a temporary buff and a full team meter
- [x] Gold is a shared purse; item drops are drafted (players take turns picking, alternating who picks first)
- [x] XP is shared equally, so levels stay in sync
- [x] A fallen player can be revived quickly, several ways: a short revive adventure, or giving up XP, health or an item. Each revive in a run costs more than the last
- [x] During a revive, the fallen player plays the short revive adventure, alternating with the other player's scenes
- [x] Downed vs dead: no difference. 0 HP means dead and needs a revive
- [x] Run end: both players down = wipe, retry the act with curses (main run); first wipe ends endless mode


## 6. World and map

- [x] Map structure: each act is a branching graph, about 10 nodes deep along the chosen path, 2–3 choices per step, ending at the act boss. Node types: fight, elite, event, shop, rest, treasure, boss
- [x] Regions: a pool of about 8 region themes; each run picks 4, ordered by danger. Each region has its own enemy family
- [x] Region list and themes: see [[roadtrip-rpg-world]]
- [x] Fog of war: node types visible for the next 2 steps, only the path shape beyond; Elves see 1 step further
- [x] Time: light day/night cycle, alternating every few nodes. Night brings tougher enemies, better loot and different events. No supply management
- [x] Setting and tone: vary per run, rolled along with the villain


## 7. Items and economy

- [x] Item types: weapons, armor, trinkets, consumables. Code sets stats; the AI names and describes
- [x] Equipment slots: 7 per character: Weapon, Head, Chest, Legs, Feet, 2 Trinkets
- [x] Rarity: Common, Rare, Epic, Legendary (0/1/2/2+unique affixes from a curated pool); item power scales with distance; no class restrictions
- [x] Inventory: shared bag of about 10 slots + 3 belt slots per player for consumables
- [x] Gold, shops, crafting: shared purse reset each run; shop nodes with about 6 items and 1 reroll; light crafting (salvage to Essence, upgrade a tier or reroll an affix at rest nodes). Content draft: see [[roadtrip-rpg-items]]


- [x] Drops: every enemy grade can drop every rarity, odds shift up with toughness
- [x] Legendaries: ~30 signature (coded) + unlimited AI-composed from a coded toolkit with a power budget


- [x] Rest nodes: a choice between Rest (heal) and Forge (upgrade or reroll)


## 8. Game Master and events

- [x] Event types: social, puzzles, traps, moral choices, merchants, companions, shrines, villain encounters
- [x] GM personality: one narrator, tone follows the run's setting; fair, a bit witty, never fudges, warns before danger
- [x] Player freedom: 2–4 set choices + "Something else" (free text or voice) mapped by the AI to a stat + difficulty; combat uses set actions only
- [x] AI vs code: code runs all numbers; the AI narrates and picks from coded outcome tiers
- [x] Main quest and villain: a story bible generated at run start, sent with every prompt; act bosses are the villain's lieutenants
- [x] Game language: UI in English; narration in English or French (a setting)
- [x] Content: mature (18+): gore, swearing, horror, dark themes; sexual content off-screen
- Content draft: see [[roadtrip-rpg-game-master]]


## 9. Meta-progression

- [x] Progression between runs: yes
- [x] New options, not raw power (only small chosen starting perks)
- [x] Earned through milestones (fixed unlocks) and Renown (spent at Camp between runs, earned even on failed runs)
- [x] Unlocks: 4 classes via boss milestones, starting perks, signature legendaries, talents, content, Challenge mode after the first ending
- [x] Hall of fame: every run saved with an AI-written chronicle; records on top
- Content draft: see [[roadtrip-rpg-meta-progression]]


## 10. Car and audio experience

- [x] Narration voice: iPad built-in voices (offline, free); one narrator, NPC variations, distinct villain voice; adjustable speed
- [x] Driver hears everything needed to play; the screen adds detail; build management by the passenger or at stops; no timers
- [x] Driver input: relayed by the passenger only (no voice input)
- [x] Pausing: manual only; recap on resume (longer after 2 h+); screen stays awake
- [x] Session length: 1–3 h, node ends announced as stopping points
- Content draft: see [[roadtrip-rpg-car-audio]]


## 11. Visuals

- [x] Art style and assets: game-icons.net icons (AI picks icons by tag), Kenney UI, dark fantasy tabletop look, standard rarity colors
- [x] Screens: full list in [[roadtrip-rpg-visuals]]
- [x] Color theme: dark by default; night driving mode + screen-off option
- [x] Orientation: landscape, locked; large buttons
- Decided by Claude at Gabriel's request; tweak during the build


## 12. Technical (Claude proposes, Gabriel confirms)

- [x] Saves: autosave after every action; node and act snapshots (wipe rollback only, no undo); 3 run slots + meta save; export to Files
- [x] Haiku vs Sonnet: Sonnet for key story moments (~10%), Haiku for the rest; combat rounds use templates; prompt caching
- [x] Offline buffer: about 3 h of content, refilled when online, level shown in Settings
- [x] API cost shown in Settings (session, run, total, by model); budget mode (Haiku only) and a warning threshold
- Details: see [[roadtrip-rpg-architecture]]


## Links
- [[roadtrip-rpg-state]]
- [[roadtrip-rpg-roadmap]]
- [[roadtrip-rpg-architecture]]
