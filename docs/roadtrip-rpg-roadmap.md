---
type: note
project: roadtrip-rpg
status: active
updated: 2026-12-11
---

# Roadtrip RPG: Roadmap

About 7 weeks from 2026-10-19, so done around early December, before the Dec–Jan trip. Visuals added 1 week, so the content phase stays lean. Claude writes the code; Gabriel decides and tests.

## Phase 0: Setup (≈30 min, Gabriel)

- [x] Anthropic Console account, about $10 of credits, and a spending limit
- [x] GitHub account (code and free hosting on GitHub Pages)
- [x] Claude Project "Roadtrip RPG"


## Phase 1: Game design document (week 1)

Worked through [[roadtrip-rpg-design-checklist]] section by section; decisions logged in [[roadtrip-rpg-state]]. Then Claude writes the game design document.

- [x] 1. Run structure and core loop (4 acts of ~5 h, ~30 min combat-heavy nodes, act retry with curses, endless mode, score). Curses: [[roadtrip-rpg-curses]]
- [x] 2. Characters: 4 stats, 4 core + 4 unlockable classes, races, backgrounds, leveling. See [[roadtrip-rpg-characters]]
- [x] 3. Rules and dice: no attack rolls, 2d10 + stat for skill checks, odds and enemy intentions shown, reroll tokens
- [x] 4. Combat: team turns, front/back rows, 1 action + 1 minor, enemy families, elites, bosses, ~10 statuses
- [x] 5. Co-op, split party and death: duo ultimate, rare splits, shared gold, drafted items, 0 HP = dead
- [x] 6. World and map: branching paths, 8 regions (4 per run), fog of war, day/night, tone per run. See [[roadtrip-rpg-world]]
- [x] 7. Items and economy: 7 slots, 4 rarities, signature + AI-composed legendaries, light crafting. See [[roadtrip-rpg-items]]
- [x] 8. Game Master and events: event types, outcome tiers, companions, story bible, 18+ content. See [[roadtrip-rpg-game-master]]
- [x] 9. Meta-progression: options over power, milestones + Renown, Camp, hall of fame. See [[roadtrip-rpg-meta-progression]]
- [x] 10. Car and audio experience: iPad voices, passenger relays input, manual pause. See [[roadtrip-rpg-car-audio]]
- [x] 11. Visuals: game-icons.net, dark fantasy look, night mode, landscape. See [[roadtrip-rpg-visuals]]
- [x] 12. Technical: autosave, Haiku/Sonnet split, 3 h buffer, cost tracking. See [[roadtrip-rpg-architecture]]
- [ ] Write the game design document


## Phase 2: Core engine and basic UI, no AI (week 2)

- [x] Character creation, skill checks (2d10 + stat), combat, inventory, leveling
- [x] Combat: team turns, front/back rows, enemy intentions, cooldowns, status effects, team meter
- [x] Health bars, stats, odds shown before rolls, status icons
- [x] Inventory grid with equipment and gold, character sheets, combat screen
- [x] Saves (including act-start snapshots for wipe retries), plus an export to the Files app
- [x] Fully offline; tested in a browser at home


## Phase 3: Art and world map (week 3)

Done 2026-12-11 (PR #1, verified with unit tests and live Chrome landscape playtest).
- [x] Character portraits and item icons (framed class portraits + offline inline SVG icons for weapons, armor, trinkets, consumables, and map nodes)
- [x] Procedural world map: branching 11-column act DAG, fog of war (2 steps base, +1 Elf, 1 in Frozen North blizzard), day/night cycle, and per-player markers for split-party play


## Phase 4: AI Game Master (week 4)

Done 2026-10-20, before Phase 3 (order swapped at Gabriel's call). See [[roadtrip-rpg-phase4-build]].
- [x] GM instructions and a compact game-state summary
- [x] Model routing: Haiku for routine turns, Sonnet for key moments
- [x] Pre-generation buffer and offline template fallback
- [x] API key entered in the app's settings, stored only on the iPad
- [x] Story bible, scenes before every step, AI events with free text, journal, recap, cost tracking


## Phase 5: Car experience (week 5)

Done 2026-10-20. See [[roadtrip-rpg-phase5-build]].
- [x] Text-to-speech narration (iPad voices, narrator + NPC + villain voices, speaker-tagged lines)
- [x] Large buttons and a passenger-friendly flow (voice input dropped by design)
- [x] Keep awake, screen off, offline narration
- [ ] Installed on the iPad home screen and tested in airplane mode (Gabriel)


## Phase 6: Content and replayability, lean (week 5)

Done 2026-12-11 (branch `feat/phase-6-content`, verified with unit tests, 40-run balance sim, and live Chrome landscape playtest).
- [x] Tables of enemies, items, events, regions and story hooks; the AI GM covers extra variety (22 offline event templates, 6 companion templates with combat + out-of-combat bonuses, 27 signature legendaries, 8 tones/villains/twists)
- [x] A campaign generator, so every run starts differently (seed-based tone, villain, twist, lieutenants, 4-act route with preview and reroll at creation, plus Camp meta-progression with Renown, 8 starting perks, 2 legendary unlock packs, milestones, and Challenge Mode)

## Phase 7: Playtest and polish (weeks 6–7)
- [ ] 2–3 sessions at home: balance, bugs, actual API cost

## Links
- [[roadtrip-rpg-state]]
- [[roadtrip-rpg-architecture]]
