---
type: note
project: roadtrip-rpg
status: active
updated: 2026-10-20
---

# Roadtrip RPG: Phase 2 build notes

What was built in Phase 2 of [[roadtrip-rpg-roadmap]], and the calls Claude made where the design notes left room. Code: https://github.com/G0rno/DnD-roadtrip-game (commit "Phase 2: core engine and basic UI").

## Stack
- Vite + TypeScript + Preact. Rules engine in `src/engine/` with no UI code, so the AI GM (Phase 4) and the map (Phase 3) plug into it.
- Tests with Vitest, including a bot that plays full runs. `npm run sim` runs a balance simulation.
- PWA: offline service worker, landscape manifest, fonts bundled. Deploys to GitHub Pages through GitHub Actions.

## Built
- Character creation: 5 guided steps per player, randomize per step or whole character.
- Combat: team turns, front/back rows (melee only reaches the front row while it stands), enemy intents shown with target and damage, odds before each attack (hit %, crit %, damage range), cooldowns, 10 statuses, all 7 class combos, team meter + Duo Strike, elites with random modifiers, bosses with 3 phases and a signature move per region, fleeing.
- Skill checks: 2d10 + stat, odds shown per hero, partial success, critical on double 10, reroll tokens. 8 template events.
- Items: 7 slots, 4 rarities, 20 affixes, 18 of the 31 signature legendaries, shared bag (10) + belts (3), shops with reroll, Rest or Forge, salvage to Essence.
- Leveling with talents (6 per class + 8 general) and a stat point every 3 levels; escalating revives (gold, XP, HP, item); wipe rollback to the act start with curses.
- Saves: autosave after every action, 3 slots, act-start and node-start snapshots, backup export to Files and import. Night driving mode.
- A temporary path picker (2–3 node choices, boss after 10 nodes) stands in for the Phase 3 map.

## Interpretations (tweak if wrong)
- **Blessed:** +20% damage and +2 on checks (there are no attack rolls, so +2 to rolls only applies to checks).
- **Twin classes combo:** each player's first ability per fight doesn't go on cooldown.
- **Rogue:** basic attacks apply Exposed; Backstab reaches the back row.
- **Cooldown N:** usable every N turns.
- **Initiative:** only matters for elite and boss fights (2d10 + best Agility, Elf +3); on a fail, enemies act first.
- **Armor:** percentage reduction that scales with distance, so it keeps its value late.
- **Enemy scaling:** gentle early, steeper late (quadratic in distance).

## Not yet in (needs later phases)
- Revive adventure and the Scholar's "enemy weakness" perk (need the AI GM, Phase 4).
- Remaining 13 signature legendaries and AI-composed legendaries (Phases 4 and 6).
- Map, fog of war, day/night (Phase 3); endless mode and meta-progression (Phase 6).

## Balance (bot simulation, 40 runs)
A naive bot wins normal fights 80–98% of the time in 5–8 rounds, the act 1 boss about 60%, and the final boss about 50%. Real tuning happens in Phase 7 playtests.

## Links
- [[roadtrip-rpg-state]]
- [[roadtrip-rpg-roadmap]]
- [[roadtrip-rpg-architecture]]
