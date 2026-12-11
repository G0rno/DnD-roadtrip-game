---
type: note
project: roadtrip-rpg
status: active
updated: 2026-10-20
---

# Roadtrip RPG: Playtest 1 fixes and Phase 4 build

What was built after [[roadtrip-rpg-playtest-1-guide]] (Gabriel's feedback) and in Phase 4 of [[roadtrip-rpg-roadmap]]. Live at https://g0rno.github.io/DnD-roadtrip-game/

## Playtest 1 feedback → fixes
- **Taps needing several touches:** double-tap-zoom detection turned off app-wide (iPad Safari ignores the no-zoom setting), no shrinking press animation, bigger tabs.
- **Compare items:** a Compare button on loot, shop and bag items. Shows the item next to each hero's gear with the real stat changes in green or red, plus legendary effects gained or lost.
- **Combat screen:** rebuilt as a scene. Region backdrops (8, drawn by code), pixel sprites from 0x72's DungeonTileset II (CC0), nameplates with HP and statuses, enemy intent chips, odds shown on targets, a compact action menu and detail box. Enemy turns play one action at a time (lunge, hit, damage number, HP bar ticking down). Heroes pick a look at creation.
- **Story and immersion:** Phase 4, below.

## Phase 4: AI Game Master
- **Story bible** at run start (Sonnet): setting and tone, villain, 4 lieutenants (they are the act bosses and the boss fights use their names), act hooks and beats, recurring NPCs.
- **Scenes:** a short scene before every step (Haiku), act intros, boss confrontations and the ending (Sonnet), a one-line aftermath after each fight.
- **Events:** the code picks the type (social, puzzle, trap, moral, merchant, shrine, villain, discovery; about 2 villain encounters per act; shrines lift curses when cursed). The AI writes the scene and 2–4 choices with stat + difficulty; moral choices can need no roll. "Something else": free text, mapped by the AI to a stat and difficulty, or refused. The code applies the reward or penalty; the AI narrates it; the exact result is always shown.
- **Outcome tiers (from the GM note):** great +5 or double 10, success, partial −1..−3, failure −4..−7, bad −8 or less.
- **Memory:** journal (Chronicle, The quest, People, Choices), moral flags, NPCs met; the last 8 journal summaries go with every prompt. "Previously..." recap on resume.
- **Tech:** Claude API called from the browser; key entered in Settings, stored only on the iPad (not in backups). JSON schema outputs, prompt caching on the GM rules and story bible. Cost per session, run and all-time in Settings; budget mode (Haiku only) and a warning threshold.
- **Offline:** while there's signal, the scenes on offer and 2 events per region are pre-written. Without signal or key: buffer, then templates and an offline story bible from tables.
- Narration language: English or French (Settings).

## Testing
Engine tests (19) pass. The full AI flow was tested in a browser against a fake API (request format, model routing, screens). Not yet tested with a real key; Gabriel's first real run is the live test.

## Not yet (later phases)
Companions in combat, puzzle answers checked by the AI, reveal-map rewards (Phase 3/6); voice narration (Phase 5).

## Links
- [[roadtrip-rpg-state]]
- [[roadtrip-rpg-game-master]]
- [[roadtrip-rpg-phase2-build]]
