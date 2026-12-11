---
type: state
project: roadtrip-rpg
status: active
updated: 2026-12-11
---

# Roadtrip RPG: State

## Goal
A 2-player co-op, D&D-style game for the iPad, played during the Dec–Jan road trip from Seattle to Québec (about 100 hours of driving). An AI acts as the Game Master. Every run should be different.

## Status
Phases 1, 2, 3, 4, 5 and 6 done (Phase 6 ready for merge 2026-12-11). Deployed at https://g0rno.github.io/DnD-roadtrip-game/. Built so far: rules engine, playtest 1 fixes, sprite battle scene, procedural world map with fog of war and split-party markers, offline SVG item icons and framed hero portraits, AI Game Master, voice narration and car mode ([[roadtrip-rpg-phase5-build]]), plus Phase 6 content tables (22 event templates, 6 companions, 27 signature legendaries), campaign generator, and Camp meta-progression (Renown, starting perks, milestones, Challenge Mode). The AI and voices were tested only with stand-ins in a browser; the next real run on the iPad is the live test. Next build phase: Phase 7 (playtests and polish).

## Decisions
Current key decisions. The full Phase 1 record is in [[roadtrip-rpg-design-decisions]].
- **Platform:** PWA on the iPad home screen, hosted free on GitHub Pages. See [[roadtrip-rpg-architecture]].
- **Game Master:** hybrid. Code runs all rules and numbers; the AI narrates and picks from coded outcome tiers. See [[roadtrip-rpg-game-master]].
- **AI:** Claude API, Haiku for routine turns, Sonnet for key story moments (~10%), prompt caching. Estimated $3–10 for the trip.
- **Offline:** rules engine works with no signal; AI pre-writes about 3 h of scenes into a buffer; template narration as fallback.
- **Car:** audio-first, iPad built-in voices, driver plays by ear, passenger controls the iPad. See [[roadtrip-rpg-car-audio]].
- **Run structure:** roguelike, 4 acts of ~5 h, ~10 nodes of ~30 min per act, AI-generated villain as final boss, then endless mode.
- **Wipe:** roll back to act start with random curses. See [[roadtrip-rpg-curses]].
- **Characters:** 4 stats, 4 core classes + 4 unlockable, races and backgrounds, cooldown abilities. See [[roadtrip-rpg-characters]].
- **Rolls:** no combat rolls (fixed damage, % dodge/crit); skill checks 2d10 + stat; odds always shown.
- **Combat and co-op:** team turns, rows, ~6–8 min fights; team meter for a duo ultimate; 0 HP = dead, fallen player plays a revive adventure.
- **World:** branching node map per act with fog of war; 8 regions, 4 per run. See [[roadtrip-rpg-world]].
- **Items:** 7 slots, 4 rarities, shared bag, light crafting, hybrid legendaries. See [[roadtrip-rpg-items]].
- **Meta-progression:** fast unlocks for 4–5 runs, Renown, Camp screen. See [[roadtrip-rpg-meta-progression]].
- **Visuals:** game-icons.net + Kenney UI, dark fantasy, landscape locked. See [[roadtrip-rpg-visuals]].
- **Roles:** Claude writes all the code; Gabriel decides design and tests (3–5 h a week).

## Constraints
- Must be playable before the Dec–Jan trip. Roadmap is about 7 weeks from 2026-10-19, so done around early December.
- One shared iPad, 2 players, no networking.
- The driver can't look at the screen.
- Cell coverage will drop in places.
- The API key is entered once in the app's settings and stored only on the iPad, never in the code.

## Open questions
- Game design document: drop it (Claude's suggestion) or write it?
- Section 7–11 content drafts still need Gabriel's review.

## Next steps
Repo: https://github.com/G0rno/DnD-roadtrip-game (public). Every push to main runs the tests and deploys to GitHub Pages.
1. Gabriel: download Enhanced/Premium voices on the iPad, enter the API key (dedicated key, low credits, spending limit), play a run with sound: story quality, voices, pacing, cost.
2. Phase 7: 2–3 home playtest sessions, balance tuning, bug fixes, and actual API cost check.

## Related notes
- Plan: [[roadtrip-rpg-architecture]], [[roadtrip-rpg-roadmap]], [[roadtrip-rpg-design-checklist]], [[roadtrip-rpg-design-decisions]]
- Design drafts: [[roadtrip-rpg-characters]], [[roadtrip-rpg-world]], [[roadtrip-rpg-items]], [[roadtrip-rpg-game-master]], [[roadtrip-rpg-meta-progression]], [[roadtrip-rpg-curses]], [[roadtrip-rpg-car-audio]], [[roadtrip-rpg-visuals]]
- Build notes: [[roadtrip-rpg-phase2-build]], [[roadtrip-rpg-playtest-1-guide]], [[roadtrip-rpg-phase4-build]], [[roadtrip-rpg-phase5-build]]
- Sessions: [[2026-10-19-feasibility-and-plan]], [[2026-10-19-roadtrip-rpg-design-sections-1-6]], [[2026-10-20-roadtrip-rpg-design-sections-7-12]], [[2026-10-20-phase-2-build]], [[2026-10-20-playtest-1-fixes-and-phase-4]]
