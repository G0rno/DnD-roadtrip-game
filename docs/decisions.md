# Technical Decisions

## 2026-12-11: Procedural Act Map DAG with Synchronized Path Choices
- **Why:** Keeps existing narration (`hubSegments`), AI prefetch, bot simulations, and save compatibility working while replacing the flat path picker with a branching 11-column map (`ActMap`).
- **Alternatives rejected:** Replacing `run.choices` entirely (would break `bot.ts`, `narrate.ts`, `gm.ts`, and older saved runs without a full rewrite).
- **Consequences:** `run.map` is the source of truth for graph structure, fog of war, and per-hero split-party markers; `run.choices` stays synchronized with the currently reachable next nodes, and `ensureActMap` migrates older saves on load.

## 2026-12-11: Inline Offline SVG Icons for Items, Consumables, and Map Nodes
- **Why:** Zero external dependencies, works 100% offline in the iPad PWA, and inherits rarity/node colors automatically via `currentColor`.
- **Alternatives rejected:** Bundling hundreds of external SVG files or icon fonts (heavier PWA cache and extra asset attribution overhead for Phase 3).
- **Consequences:** All item, slot, consumable, class, and map node icons live in `src/ui/components/Icons.tsx` and scale cleanly at any resolution.
