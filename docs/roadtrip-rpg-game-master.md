---
type: note
project: roadtrip-rpg
status: draft
updated: 2026-10-20
---

# Roadtrip RPG: Game Master and events (draft)

Draft by Claude for Gabriel's review. Part of Phase 1, section 8 of [[roadtrip-rpg-design-checklist]]. Rules decided 2026-10-20; content (outcome tiers, event catalog, companions, story bible) is a draft.

## Rules (decided)
- **Event types:** social, puzzles, traps, moral choices, merchants, companions, shrines, villain encounters.
- **GM personality:** one consistent narrator whose tone follows the run's rolled setting. Fair, a bit witty, never adversarial. Never sets difficulty or fudges results; always warns before real danger.
- **Player freedom:** each decision shows 2–4 set choices + "Something else" (free text or voice). The AI maps free text to a stat + difficulty from an allowed list, or says it isn't possible. Combat uses set actions only.
- **AI vs code:** code runs stats, rolls, damage, loot, gold, XP, map, enemies, scaling, saves and budgets. The AI writes narration, dialogue, scenarios, choice wording, names and story, maps free text, and composes legendaries. Rewards and penalties come from coded outcome tiers; the AI never invents amounts.
- **Main quest:** at run start the AI writes a story bible, saved and sent with every prompt. Act bosses are the villain's lieutenants.
- **Language:** UI in English. Narration in English or French (a setting).
- **Content:** mature (18+): graphic violence and gore, swearing, horror, dark themes. Sexual content stays off-screen (the Claude API usage policy doesn't allow explicit sexual content).

## Outcome tiers (skill checks)
2d10 + stat vs difficulty. The margin sets the tier.

| Margin | Tier | Typical result |
|---|---|---|
| +5 or more | Great success | Goal + a bonus reward |
| 0 to +4 | Success | Goal achieved |
| -1 to -3 | Partial | Goal achieved at a cost |
| -4 to -7 | Failure | Goal missed, minor penalty |
| -8 or less | Bad failure | Goal missed, major penalty |

**Reward menu (coded amounts, scaled by distance):** small or large gold, an item (rarity odds shifted up), XP, heal, a buff for the next fight, a reroll token, team meter, information (reveal map nodes, an enemy weakness), a companion.

**Penalty menu:** HP loss, gold loss, a debuff for the next fight, a status at the start of the next fight, an ambush (harder next fight), a lost consumable, time passes (night falls).

**Free-text difficulty:** the AI picks Easy / Normal / Hard / Very hard; the code turns it into a number around the distance-scaled base.

## Event catalog (templates the AI fills)
- **Social:** talk past a guard; calm an angry mob; bargain with a monster; win over a rival adventurer.
- **Puzzles:** a riddle door; a symbol or order puzzle; a "which one is lying" set of NPCs; a cipher left by the villain. Answers checked by the AI against the stored solution; a Mind check buys a hint.
- **Traps:** a trapped chest; a collapsing bridge; a poisoned corridor; a magic ward.
- **Moral choices:** spare or kill a beaten enemy; help villagers or chase the villain's trail; keep a cursed treasure or destroy it; side with one of two factions.
- **Merchants:** travelling merchant (a haggle check lowers prices); a shady dealer selling one item with a hidden curse or bonus.
- **Companions:** a stranger asks to join for a few nodes.
- **Shrines:** offer HP, gold or an item for a random buff, a blessing or a curse (odds shown).
- **Villain encounters:** a vision, a messenger, a ruined village, a direct taunt. At least 2 per act.

## Companions (draft, 6 templates)
One at a time, for 2–4 nodes. Acts automatically at the end of the team turn. The AI gives each a name and personality.

| Template | Role in combat | Outside combat |
|---|---|---|
| Sellsword | Front-row brute | Bonus to intimidation |
| Hedge witch | Small heals | Identifies curses on items |
| Scout | Back-row archer | Reveals the next node |
| Scholar | Weak, applies Exposed | Bonus to puzzles and knowledge |
| Thief | Steals gold mid-fight | Bonus to traps and locks |
| Beast | Tank, taunts | Tracks; finds a hidden treasure node |

## Moral flags
- Up to about 10 per run, stored in the save.
- Each flag has a possible payoff: a returning NPC, a changed event, a help or hindrance in the final fight.
- The AI must pay off at least half of them before the ending.

## Story bible (generated at run start)
- Setting and tone
- Villain: name, motive, signature boss mechanic (picked from the coded list), 4 lieutenants (the act bosses)
- 4-act outline matched to the run's 4 regions, with 2+ foreshadowing beats per act
- Recurring NPCs
- Moral flags and their status (updated during play)

## GM rules (for the AI prompt)
- Keep each narration chunk short (under about 90 seconds read aloud).
- End every scene with clear choices, read aloud, with the odds.
- Never decide outcomes; only describe what the code rolled.
- Stay consistent with the story bible.
- Warn before real danger.
- Follow the content rating.

## Links
- [[roadtrip-rpg-state]]
- [[roadtrip-rpg-design-checklist]]
- [[roadtrip-rpg-items]]
- [[roadtrip-rpg-world]]
