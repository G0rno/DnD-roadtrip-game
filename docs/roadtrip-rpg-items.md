---
type: note
project: roadtrip-rpg
status: draft
updated: 2026-10-20
---
 
# Roadtrip RPG: Items and economy (draft)

Draft by Claude for Gabriel's review. Part of Phase 1, section 7 of [[roadtrip-rpg-design-checklist]]. Rules decided 2026-10-20; content (affixes, legendaries, consumables) is a draft. Exact numbers are tuned during balancing.

## Rules (decided)
- **Item types:** weapons, armor, trinkets, consumables. Code sets the stats; the AI only names and describes items.
- **Slots (7 per character):** Weapon, Head, Chest, Legs, Feet, 2 Trinkets. A weapon set counts as one item (sword + shield, 2 daggers).
- **Rarity:** Common (0 affixes), Rare (1), Epic (2), Legendary (2 + a unique effect). Affixes come from a curated pool with narrow value ranges.
- **Item power** scales with distance, so loot from old areas is weak (anti-farming).
- **No class restrictions.** Items carry a "best for" tag to help the draft.
- **Inventory:** equipped slots + a shared bag of about 10 slots + 3 belt slots per player for consumables (a stack of up to 3 per slot; using one is a minor action). Full bag means sell or salvage.
- **Gold:** shared purse, resets each run. Sources: fights, treasure, events, selling (about 25% of price). Sinks: shops, shop rerolls, flee cost, gold as one revive option.
- **Shops:** shop nodes stock about 6 items scaled to distance, always have potions, 1 paid reroll per visit.
- **Crafting (light):** salvage items into Essence; at rest nodes, the Forge can upgrade an item one tier (up to Epic) or reroll one affix. No recipe crafting.

## Armor slots
Each piece has a weight (light, medium, heavy): heavier gives more Armor, lighter gives more dodge.

| Slot | Main base stat | Typical affixes |
|---|---|---|
| Head | Status resistance | Mind or Spirit, cooldowns |
| Chest | Armor, max HP | Defense |
| Legs | Max HP, dodge | Defense, Might |
| Feet | Dodge | Agility, row swaps, fleeing |

## Drops by node

Rule (Gabriel, 2026-10-20): every enemy grade can drop every rarity; tougher enemies shift the odds up. Starting odds below are a draft, tuned during balancing.

| Source | Common | Rare | Epic | Legendary |
|---|---|---|---|---|
| Normal fight | 70% | 24% | 5.5% | 0.5% |
| Elite | 30% | 45% | 20% | 5% |
| Boss | 10% | 35% | 40% | 15% |
| Treasure | 40% | 40% | 17% | 3% |

- Bosses also guarantee at least one Epic or better item.
- Night shifts the odds one step up.


## Affix pool (draft, about 20)

**Offense**
- +damage %
- +crit chance
- +crit damage
- +damage vs enemies with a given status (e.g. vs Frozen)
- +damage vs front row / vs back row
- Small lifesteal
- Chance on hit to apply Poison, Burn or Bleed

**Defense**
- +max HP
- +Armor
- +dodge
- +status resistance
- Thorns (attackers take a little damage)
- +healing received

**Utility**
- +1 to a stat (Might, Agility, Mind, Spirit)
- -1 cooldown on one named ability (Rare and above only)
- +team meter gain
- +1 turn to statuses you apply
- +gold found
- Start each fight with a small Shield

## Legendaries

Decided 2026-10-20: a hybrid. About 30 hand-coded **signature** legendaries + unlimited **AI-composed** legendaries built from a coded effect toolkit.

### How it works
- About 30% of legendary drops are signature, 70% AI-composed (tuned in playtesting).
- The AI picks 1 trigger + 1–2 effects + an optional condition, sets values within a power budget, then names and describes the item. Code validates it before it drops; if it fails, the AI retries once, else a signature legendary drops instead.
- Offline: AI legendaries are pre-generated into the offline buffer; if the buffer is empty, a signature legendary drops.
- Effects that rewrite how a class ability works are signature only (they need code).

### Power budget rules
- Each component has a cost; frequent triggers (on hit) cost more than rare ones (on kill, fight start).
- Frequent triggers get an internal cooldown (e.g. once per turn).
- Values capped per effect; no effect can trigger its own trigger (no infinite loops).

### Toolkit (draft)
**Triggers (15):** on hit, on crit, on kill, on dodge, when hit, when your ally lands a combo, when you apply a status, at fight start, at the start of your turn, first time below 30% HP each fight, when you use an ability, when you use a consumable, on row swap, when the team meter fills, when you heal.

**Effects (20):** damage one enemy, damage all enemies, apply a status (any of the 10), extend statuses by 1 turn, heal self, heal ally, gain Shield, give ally Shield, reduce a cooldown, reset a cooldown, fill the team meter, gain dodge for 1 turn, gain crit chance for 1 turn, stacking damage % this fight, cleanse a status, strip enemy Shield, chance to refund a consumable, extra minor action, gain gold, pull a back-row enemy to the front.

**Conditions and targets (10):** vs enemies with a given status, vs front row, vs back row, vs elites and bosses, while above 50% HP, while below 50% HP, while in the front row, while in the back row, at night; targets: self, ally, random enemy, all enemies, the attacker.

### Signature legendaries (draft, 31)

**Weapons**
| Name | For | Effect |
|---|---|---|
| Twinblade Pact | Any | When your ally lands a combo, your next attack also hits a second target |
| Worldsplitter | Fighter | Cleave hits every front-row enemy and applies Staggered |
| Whisper of the Veil | Rogue | Backstab out of Vanish deals triple damage; a kill resets Vanish |
| Staff of the Long Winter | Mage | Fireball also Freezes the enemy with the most HP |
| Dawnbreaker | Cleric | Heal also deals the same amount as damage to the weakest enemy |
| Hunter's Oath | Ranger | The companion attacks twice when you crit |
| Oathkeeper | Paladin | Damage you deal to bosses heals your ally for part of it |
| Hungering Blade | Warlock | HP you spend for power fills the team meter; a kill refunds the HP |
| Lute of the Long Road | Bard | Songs last 1 extra turn and affect both players |

**Head**
| Name | Effect |
|---|---|
| Crown of Echoes | Each crit reduces your longest active cooldown by 1 |
| Seer's Circlet | Shows enemy intentions 2 turns ahead |
| Helm of the Last Stand | Below 30% HP, your cooldowns tick twice per turn |

**Chest**
| Name | Effect |
|---|---|
| Bulwark of Two | While Guarding, gain Shield from part of the damage absorbed and fill the team meter faster |
| Mirror Plate | The first status applied to you each fight is reflected to the attacker |
| Heart of the Mountain | Your Armor also adds to the damage you deal |
| Robe of Spent Stars | Each ability you use this fight adds +5% damage (stacks, resets after the fight) |

**Legs**
| Name | Effect |
|---|---|
| Bloodstep Greaves | Each Bleed tick on an enemy heals you a little |
| Rooted Legguards | Each turn you don't swap rows, gain a small Shield |
| Sprinter's Tassets | You act twice on the first turn of each fight |

**Feet**
| Name | Effect |
|---|---|
| Wanderer's Boots | Swapping rows is free and gives a short dodge boost |
| Ghoststep Sandals | Dodging an attack triggers a counterattack |
| Pathfinder's Treads | See 1 step further in the fog; treasure nodes give an extra item |

**Trinkets**
| Name | Effect |
|---|---|
| Ember Heart | When a Burning enemy dies, its Burn spreads to another enemy |
| Frost Locket | Crits on Frozen enemies deal much more damage |
| Phoenix Feather | The wearer's first revive each act costs nothing and doesn't raise the next revive's cost |
| Gambler's Coin | +1 shared reroll token per act; rerolled checks get +2 |
| Twin Hearts Pendant | Healing either player also heals the other for half |
| Merchant's Seal | Shop rerolls are free; one item per shop is half price |
| Hourglass of Dusk | At night, all your cooldowns are 1 shorter and loot odds shift one more step |
| Duo's Sigil | The duo ultimate can be used at 75% team meter |
| Vial of Plague | Poison stacks instead of refreshing |


## Consumables (draft, 10)
| Name | Effect |
|---|---|
| Healing potion | Restore a share of HP |
| Greater healing potion | Restore a large share of HP (rarer, pricier) |
| Antidote | Remove Poison, Burn, Bleed and Weak |
| Bomb | Damage all enemies and apply Burn |
| Smoke bomb | Flee a non-boss fight with no gold or item cost |
| Stat elixir | +2 to one stat for the rest of the fight |
| Whetstone | Your next 3 attacks apply Bleed |
| Ward scroll | Shield on both players |
| Focus tonic | Reset one ability's cooldown |
| Meter draught | Add a chunk to the team meter |

## Open points

- **Rest nodes (decided 2026-10-20):** a choice between Rest (heal) and Forge (upgrade a tier or reroll an affix), not both.
- Exact numbers: affix ranges, prices, Essence costs, drop rates (tuned during balancing).


## Links
- [[roadtrip-rpg-state]]
- [[roadtrip-rpg-design-checklist]]
- [[roadtrip-rpg-characters]]
- [[roadtrip-rpg-world]]
