---
type: note
project: roadtrip-rpg
status: approved
updated: 2026-10-19
---

# Roadtrip RPG: Characters (draft)

Draft by Claude for Gabriel's review. Part of Phase 1, section 2 of [[roadtrip-rpg-design-checklist]].

## Stats
- **Might:** melee damage, max HP, breaking and lifting
- **Agility:** dodge, crits, initiative, ranged damage, stealth and traps
- **Mind:** spell power, knowledge checks, puzzles
- **Spirit:** healing, resistance to curses and status effects, willpower, social checks

## Core classes

Each class applies one status that the other classes can exploit, so every pair of classes has a combo.

| Class | Role | Main stat | Starting kit | Starting abilities (cooldown) | Applies |
|---|---|---|---|---|---|
| Fighter | Tank, frontline | Might | Sword, shield, medium armor, 2 potions | Guard: take hits for the ally (3). Cleave: hit 2 enemies (2) | Staggered |
| Rogue | Single-target burst | Agility | 2 daggers, light armor, lockpicks, smoke bomb | Backstab: big damage, more on a debuffed enemy (2). Vanish: untargetable for 1 turn (4) | Exposed |
| Mage | Area damage, control | Mind | Staff, robes, spellbook | Fireball: hits all enemies (3). Frost Bind: enemy skips its next turn (4) | Frozen |
| Cleric | Healing, support | Spirit | Mace, medium armor, holy symbol | Heal (2). Bless: ally gets +2 to rolls and damage for 2 turns (3) | Blessed (on ally) |

**Status effects**
- Staggered: enemy deals less damage for 1 turn
- Exposed: enemy takes extra damage from the next hit
- Frozen: enemy skips a turn; a heavy hit on a Frozen enemy shatters it for double damage
- Blessed: ally gets +2 to rolls and damage

**Pair combos**
| Pair | Combo |
|---|---|
| Fighter + Rogue | Fighter staggers, Rogue backstabs the staggered target for bonus damage |
| Fighter + Mage | Mage freezes, Fighter shatters for double damage |
| Fighter + Cleric | Cleric blesses the Fighter's Guard: guarded hits heal the Fighter |
| Rogue + Mage | Rogue exposes, Fireball crits on exposed enemies |
| Rogue + Cleric | Blessed Rogue Vanish also cleanses the Cleric |
| Mage + Cleric | Bless on the Mage lowers spell cooldowns by 1 |
| Same class twice | Shared class passive: both players' first ability each fight starts off cooldown |

## Unlockable classes (meta-progression)
- **Ranger** (Agility / Spirit): ranged damage, an animal companion that acts each turn
- **Paladin** (Might / Spirit): tank-healer hybrid, smites undead and fiends
- **Warlock** (Mind): curses and damage over time, spends own HP for power
- **Bard** (Spirit / Mind): buffs and debuffs through songs; suited to audio play

## Races
Each gives one stat bonus and one passive.

| Race | Bonus | Passive |
|---|---|---|
| Human | +1 to any stat | Once per level-up, reroll the 3 talent options |
| Dwarf | +1 Might | Resists poison; rest nodes heal 25% more |
| Elf | +1 Agility | Sees one node further on the map; bonus to initiative |
| Gnome | +1 Mind | The first ability used in each fight has its cooldown cut by 1 |

## Backgrounds

Each gives one small perk, mostly outside combat.

| Background | Perk |
|---|---|
| Soldier | Starts with an extra armor piece; bonus to intimidation |
| Scholar | Knowledge checks are easier; shows one enemy weakness per fight |
| Criminal | Bonus to traps, locks and stealth checks |
| Merchant | Shop prices 15% lower; starts with extra gold |
| Acolyte | Reviving costs one step less on the escalating revive scale; the first revive of the run is free |
| Outlander | Finds extra supplies at rest nodes; can reveal one hidden node per act |

**Revive escalation (all characters):** each revive in a run costs more than the last (a longer revive adventure, or a bigger XP, HP or item cost).


## Open points
- Exact numbers (damage, HP, cooldown lengths) are set during balancing.
- Unlocked classes need their own kits and combos once confirmed.
