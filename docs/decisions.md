# Technical Decisions

## 2026-12-11: Procedural Act Map DAG with Synchronized Path Choices
- **Why:** Keeps existing narration (`hubSegments`), AI prefetch, bot simulations, and save compatibility working while replacing the flat path picker with a branching 11-column map (`ActMap`).
- **Alternatives rejected:** Replacing `run.choices` entirely (would break `bot.ts`, `narrate.ts`, `gm.ts`, and older saved runs without a full rewrite).
- **Consequences:** `run.map` is the source of truth for graph structure, fog of war, and per-hero split-party markers; `run.choices` stays synchronized with the currently reachable next nodes, and `ensureActMap` migrates older saves on load.

## 2026-12-11: Inline Offline SVG Icons for Items, Consumables, and Map Nodes
- **Why:** Zero external dependencies, works 100% offline in the iPad PWA, and inherits rarity/node colors automatically via `currentColor`.
- **Alternatives rejected:** Bundling hundreds of external SVG files or icon fonts (heavier PWA cache and extra asset attribution overhead for Phase 3).
- **Consequences:** All item, slot, consumable, class, and map node icons live in `src/ui/components/Icons.tsx` and scale cleanly at any resolution.

## 2026-12-11: Lean Phase 6 Scope (Seed-Based Campaign Generator, Companions, and Camp Unlocks)
- **Why:** Delivers high replayability before the road trip (22 event templates, 6 temporary companions, 27 signature legendaries, seed-based campaign generator, Renown, 8 starting perks, 2 legendary unlock packs, and Challenge Mode) without destabilizing combat balance right before Phase 7 playtests.
- **Alternatives rejected:** Implementing all 4 unlockable classes (Ranger, Paladin, Warlock, Bard) and their 22 new pair combos in Phase 6 (would require full ability/talent/balance passes and delay home playtests).
- **Consequences:** Core 4 classes remain the balanced roster for Phase 7 playtesting; milestones award Renown bonuses and unlock Challenge Mode, and unlockable classes can be added cleanly later without breaking saves.
