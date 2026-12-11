# CLAUDE.md

## Purpose

Roadtrip RPG is a 2-player co-op, D&D-style web app (PWA) for the iPad with an AI Game Master, built for a long road trip.

## Commands

- Install dependencies: `npm install`
- Run dev server: `npm run dev`
- Run tests: `npm test`
- Run type check: `npm run typecheck` (no separate lint script is configured)
- Build production bundle: `npm run build` (`tsc --noEmit && vite build`)
- Run balance simulation: `npm run sim -- 40`

## Layout

- `src/engine/` — game rules and data tables (`src/engine/data/`), with no UI code
- `src/ui/` — Preact screens and components
- `scripts/` — balance simulation and test fixtures
- `tests/` — Vitest unit tests
- `docs/` — project state, architecture, design notes, and session logs
