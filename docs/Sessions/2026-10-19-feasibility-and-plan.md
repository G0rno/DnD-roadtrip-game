---
type: session
project: roadtrip-rpg
status: done
updated: 2026-10-19
---

# 2026-10-19: Feasibility and plan

## Summary
Checked whether a 2-player co-op, D&D-style iPad game with an AI Game Master is feasible for the Dec–Jan road trip. It is, with a tight scope. Compared a procedural GM with an AI GM, explained how offline play works, compared the Pro plan with the API for cost and limits, and drafted a 6-phase roadmap.

## Decisions
- Web app (PWA) on the iPad, hosted on GitHub Pages
- Hybrid GM: code runs the rules, the AI narrates
- Claude API with Haiku 5.5 for routine turns and Sonnet 5.5 for key moments, estimated at $3–10 for the trip
- An offline pre-generation buffer plus a template fallback
- Audio-first design, so the driver plays by ear

- Visuals: simple RPG interface, asset-pack art, procedural node map (+1 week, 7-week roadmap)
- Phase 0 done; repo G0rno/DnD-roadtrip-game connected with write access
- Run structure: roguelike with scaling on both sides, an ending, then an endless mode until death

## Notes created or updated
- [[roadtrip-rpg-state]]
- [[roadtrip-rpg-architecture]]
- [[roadtrip-rpg-roadmap]]
- `CLAUDE.md` (active projects)

- [[roadtrip-rpg-design-checklist]]

## Next steps
- Phase 0 setup (Console, GitHub, Claude Project)
- Choose the run structure, then Claude drafts the game design document
