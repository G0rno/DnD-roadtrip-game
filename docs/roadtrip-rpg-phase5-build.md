---
type: note
project: roadtrip-rpg
status: active
updated: 2026-10-20
---

# Roadtrip RPG: Phase 5 build (voice narration and car mode)

Built 2026-10-20 following [[roadtrip-rpg-car-audio]]. Live at https://g0rno.github.io/DnD-roadtrip-game/

## Voices
- The iPad's built-in voices through the browser (free, offline). The game picks the best-quality voice for the narration language (Premium > Enhanced > default; French prefers fr-CA). Novelty and robotic voices are never picked.
- One narrator, NPC voices (other installed voices with pitch variations, consistent per character), a deeper, slower voice for the villain and the lieutenants.
- The AI now returns every scene, event and outcome as speaker-tagged lines; dialogue is shown set apart on screen with the speaker's name.

## What the driver hears
- Scenes, act intros, boss confrontations, ending.
- Events: the scene, then each choice with its stat and both heroes' odds, "or something else", any new free-text choice, the roll ("15 against 11. Success."), then the narrated outcome and the exact coded result.
- Combat: a round summary at the start of each turn (HP, what each enemy will do; detailed mode adds enemy HP, statuses and team meter), then every action read in order as it plays; the next action waits for the voice.
- Loot, level-ups, path choices, "Step complete. Good place to stop.", rest, shop, revive, wipe and curses, final score.
- Recap on resume: 2–3 sentences, or a longer "previously on..." after 2 hours away.
- English or French (spoken summaries translated; ability and enemy names stay as named).

## Car mode
- Audio bar in the top bar: voice on/off, pause/resume, skip, repeat, screen off.
- Screen wake lock while playing; if unsupported, set iPad Auto-Lock to Never.
- Screen off: black overlay, audio keeps playing, tap to wake.
- Settings: speed 0.8–1.3×, brief or detailed combat, narrator voice picker, character voices on/off, keep awake, Test voices.
- Tip in Settings: download Enhanced or Premium voices (Settings → Accessibility → Spoken Content → Voices).

## Testing
22 engine tests pass. Narration tested in a browser with a recording speech stand-in and a fake AI (voice routing, order, content). Not yet heard on the real iPad.

## Links
- [[roadtrip-rpg-state]]
- [[roadtrip-rpg-car-audio]]
- [[roadtrip-rpg-phase4-build]]

## Fix 2026-10-21: downloaded voices not showing
iPad Safari returned the voice list late without notifying the page, so the game only saw the voices present at startup. It now re-reads the list on every use, at startup for 10 s and when the app comes back to the front. Settings shows the voice count, a Refresh button and the full list. Siri voices can't be used by websites; after downloading a voice, fully close and reopen the game (or restart the iPad).

## Limitation found 2026-10-21: no Enhanced/Premium voices in web apps
Gabriel downloaded Karen, Lee and Matilda Premium; Safari only lists the built-in compact voices (6 English, 2 French). Apple confirmed this is intended: web apps (Safari and home-screen apps, every iPad browser) only get the pre-installed voices, never downloaded ones or Siri voices. Not fixable in code. Options: keep the built-in voices, add a paid cloud voice service for story lines (pre-recorded while there's signal), or go native (needs a Mac, rejected earlier). Waiting for Gabriel's choice.
