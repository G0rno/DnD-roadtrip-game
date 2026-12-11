import { describe, expect, it } from 'vitest';
import { Rng } from '../src/engine/rng';
import { prob2d10AtLeast, checkOdds, rollCheck } from '../src/engine/checks';
import { generateItem, upgradeItem, rerollAffix } from '../src/engine/items';
import { createHero, derive, gainXp, randomDraft, rollTalentOffer, chooseTalent } from '../src/engine/character';
import {
  addToBag,
  chooseNode,
  finishCreation,
  newRun,
  reviveCosts,
  revive,
  canRevive,
  takeActSnapshot,
  afterCombatAction,
  lootDone,
} from '../src/engine/run';
import { botStep } from '../src/engine/bot';
import { endPlayerTurn, heroAttack, liveEnemies, startCombat, validEnemyTargets, isMeleeAction } from '../src/engine/combat';
import type { Run } from '../src/engine/types';
import { xpToNext } from '../src/engine/data/characters';

function setupRun(seed = 42): Run {
  const run = newRun(1, seed);
  finishCreation(run, [
    { name: 'Ana', race: 'human', cls: 'fighter', background: 'soldier', humanStat: 'might' },
    { name: 'Bo', race: 'elf', cls: 'mage', background: 'scholar' },
  ]);
  return run;
}

describe('rng', () => {
  it('is deterministic for a seed', () => {
    const a = new Rng({ rngState: 7 });
    const b = new Rng({ rngState: 7 });
    expect([a.next(), a.int(1, 10), a.next()]).toEqual([b.next(), b.int(1, 10), b.next()]);
  });
  it('int stays in range', () => {
    const r = new Rng({ rngState: 1 });
    for (let i = 0; i < 1000; i++) {
      const v = r.int(1, 10);
      expect(v).toBeGreaterThanOrEqual(1);
      expect(v).toBeLessThanOrEqual(10);
    }
  });
});

describe('skill checks', () => {
  it('computes 2d10 odds exactly', () => {
    expect(prob2d10AtLeast(2)).toBe(1);
    expect(prob2d10AtLeast(21)).toBe(0);
    expect(prob2d10AtLeast(20)).toBeCloseTo(0.01);
    expect(prob2d10AtLeast(11)).toBeCloseTo(0.55);
  });
  it('odds sum to 1 and rolls land in a tier', () => {
    const run = setupRun();
    const o = checkOdds(run, run.heroes[0], 'might', 14);
    expect(o.success + o.partial + o.failure + o.bad).toBeCloseTo(1);
    const res = rollCheck(new Rng(run), run, 'p1', 'might', 14);
    expect(['great', 'success', 'partial', 'failure', 'bad']).toContain(res.tier);
    expect(res.total).toBe(res.dice[0] + res.dice[1] + res.bonus);
  });
});

describe('items', () => {
  it('generates valid items for every rarity', () => {
    const r = new Rng({ rngState: 99 });
    for (let i = 0; i < 500; i++) {
      const rarity = (['common', 'rare', 'epic', 'legendary'] as const)[i % 4];
      const it = generateItem(r, `x${i}`, { power: 1 + (i % 40), rarity });
      const expected = { common: 0, rare: 1, epic: 2, legendary: 2 }[rarity];
      expect(it.affixes.length).toBe(expected);
      expect(new Set(it.affixes.map((a) => a.id)).size).toBe(it.affixes.length);
      if (rarity === 'legendary') expect(it.legendary).toBeTruthy();
      for (const a of it.affixes) expect(Number.isFinite(a.value)).toBe(true);
    }
  });
  it('forge upgrades a tier and rerolls an affix', () => {
    const r = new Rng({ rngState: 3 });
    const it = generateItem(r, 'a', { power: 5, rarity: 'common', slot: 'chest' });
    upgradeItem(r, it);
    expect(it.rarity).toBe('rare');
    expect(it.affixes.length).toBe(1);
    upgradeItem(r, it);
    expect(it.rarity).toBe('epic');
    upgradeItem(r, it);
    expect(it.rarity).toBe('epic');
    const before = it.affixes[0].id;
    rerollAffix(r, it, 0);
    expect(it.affixes[0].id).not.toBe(before);
  });
});

describe('characters', () => {
  it('creates heroes with full HP and starting kit', () => {
    const r = new Rng({ rngState: 5 });
    let n = 0;
    const h = createHero(r, 'p1', { name: 'X', race: 'dwarf', cls: 'fighter', background: 'soldier' }, () => `u${n++}`);
    expect(h.stats.might).toBe(4);
    expect(h.hp).toBe(derive(h).maxHp);
    expect(h.equipment.weapon?.baseId).toBe('swordShield');
    expect(h.equipment.legs).toBeTruthy(); // soldier extra armor
    expect(h.belt[0]?.qty).toBe(2);
  });
  it('levels up, grants stat points every 3 levels and offers talents', () => {
    const r = new Rng({ rngState: 8 });
    let n = 0;
    const h = createHero(r, 'p1', randomDraft(r), () => `u${n++}`);
    let total = 0;
    for (let l = 1; l < 6; l++) total += xpToNext(l);
    gainXp(h, total);
    expect(h.level).toBe(6);
    expect(h.statPoints).toBe(2);
    expect(h.pendingLevelUps).toBe(5);
    const offer = rollTalentOffer(r, h);
    expect(offer.length).toBe(3);
    chooseTalent(h, offer[0]);
    expect(h.pendingLevelUps).toBe(4);
    expect(h.talents).toContain(offer[0]);
  });
});

describe('bag', () => {
  it('stacks consumables up to 3 per slot', () => {
    const run = setupRun();
    addToBag(run, { type: 'consumable', stack: { id: 'potion', qty: 2 } });
    addToBag(run, { type: 'consumable', stack: { id: 'potion', qty: 2 } });
    const stacks = run.bag.filter((b) => b?.type === 'consumable');
    expect(stacks.length).toBe(2);
  });
});

describe('combat', () => {
  it('melee can only target the front row while it stands', () => {
    const run = setupRun();
    startCombat(run, 'normal', run.regions[0]);
    const melee = validEnemyTargets(run, 'p1', isMeleeAction(run, 'p1'));
    const live = liveEnemies(run);
    if (live.some((e) => e.row === 'front')) expect(melee.every((e) => e.row === 'front')).toBe(true);
    const ranged = validEnemyTargets(run, 'p2', isMeleeAction(run, 'p2'));
    expect(ranged.length).toBe(live.length);
  });
  it('one main action per hero per turn', () => {
    const run = setupRun();
    startCombat(run, 'normal', run.regions[0]);
    const t = validEnemyTargets(run, 'p1', true)[0];
    expect(heroAttack(run, 'p1', t.uid)).toBe(true);
    const t2 = liveEnemies(run)[0];
    expect(heroAttack(run, 'p1', t2.uid)).toBe(false);
    endPlayerTurn(run);
  });
});

describe('run flow', () => {
  it('bot plays many runs without crashing and keeps numbers sane', () => {
    for (let s = 0; s < 12; s++) {
      const run = newRun(1, 1000 + s);
      const r = new Rng({ rngState: s + 1 });
      const a = randomDraft(r);
      finishCreation(run, [a, randomDraft(r, [a.name])]);
      for (let i = 0; i < 1500 && run.screen !== 'victory'; i++) {
        botStep(run);
        for (const h of run.heroes) {
          const max = derive(h).maxHp;
          expect(Number.isFinite(h.hp)).toBe(true);
          expect(h.hp).toBeLessThanOrEqual(max);
          expect(h.hp).toBeGreaterThanOrEqual(0);
        }
        expect(Number.isFinite(run.gold)).toBe(true);
        expect(run.gold).toBeGreaterThanOrEqual(0);
        if (run.combat) for (const e of run.combat.enemies) expect(Number.isFinite(e.hp)).toBe(true);
      }
      // Saves are plain JSON.
      const copy = JSON.parse(JSON.stringify(run));
      expect(copy).toEqual(run);
    }
  });

  it('a wipe rolls back to the act start and curses each player differently', () => {
    const run = setupRun(77);
    run.gold = 999;
    takeActSnapshot(run);
    run.gold = 5;
    run.choices = [{ type: 'fight' }];
    chooseNode(run, 0);
    for (const h of run.heroes) h.hp = 1;
    // Let enemies finish the party.
    for (let i = 0; i < 30 && run.screen === 'combat'; i++) {
      endPlayerTurn(run);
      for (const h of run.heroes) if (!h.dead) h.hp = 1;
      afterCombatAction(run);
    }
    expect(run.screen).toBe('wipe');
    expect(run.gold).toBe(999);
    const [a, b] = run.heroes;
    expect(a.curses.length).toBe(1);
    expect(b.curses.length).toBe(1);
    expect(a.curses[0]).not.toBe(b.curses[0]);
    expect(run.stats.wipes).toBe(1);
  });

  it('revive costs escalate and acolytes revive free once', () => {
    const run = setupRun();
    run.heroes[1].dead = true;
    run.heroes[1].hp = 0;
    const c0 = reviveCosts(run, 'p2');
    run.gold = 1000;
    expect(canRevive(run, 'p2', 'gold')).toBe(true);
    revive(run, 'p2', 'gold');
    expect(run.heroes[1].dead).toBe(false);
    run.heroes[1].dead = true;
    const c1 = reviveCosts(run, 'p2');
    expect(c1.gold).toBeGreaterThan(c0.gold);
    expect(c1.xp).toBeGreaterThan(c0.xp);

    const run2 = newRun(2, 9);
    finishCreation(run2, [
      { name: 'A', race: 'dwarf', cls: 'cleric', background: 'acolyte' },
      { name: 'B', race: 'gnome', cls: 'rogue', background: 'criminal' },
    ]);
    run2.heroes[1].dead = true;
    expect(canRevive(run2, 'p2', 'free')).toBe(true);
  });

  it('loot screen ends the node and moves on', () => {
    const run = setupRun();
    run.choices = [{ type: 'treasure' }];
    chooseNode(run, 0);
    expect(run.screen).toBe('loot');
    lootDone(run);
    expect(run.distance).toBe(1);
    expect(['hub', 'levelup']).toContain(run.screen);
  });
});

import { continueScene, setSceneText, setEventDraft, eventAccept, eventDone, eventRoll, addFreeTextOption } from '../src/engine/run';
import { offlineBible, offlineEvent, offlineNodeScene, story } from '../src/engine/story';
import { tierFor } from '../src/engine/checks';

describe('story flow (narrated runs, offline fallbacks)', () => {
  function narrated() {
    const run = newRun(1, 99, true);
    finishCreation(run, [
      { name: 'Ana', race: 'human', cls: 'fighter', background: 'soldier' },
      { name: 'Bo', race: 'elf', cls: 'rogue', background: 'criminal' },
    ]);
    return run;
  }

  it('opens with a scene, then the path', () => {
    const run = narrated();
    expect(run.screen).toBe('scene');
    story(run).bible = offlineBible(run);
    expect(story(run).bible!.lieutenants.length).toBe(4);
    setSceneText(run, 'Intro', 'It begins.');
    continueScene(run);
    expect(run.screen).toBe('hub');
    expect(story(run).journal.length).toBe(1);
  });

  it('a fight node shows a scene first, then the fight, with the lieutenant as boss name', () => {
    const run = narrated();
    story(run).bible = offlineBible(run);
    setSceneText(run, 'Intro', 'It begins.');
    continueScene(run);
    run.choices = [{ type: 'fight' }];
    chooseNode(run, 0);
    expect(run.screen).toBe('scene');
    const s = offlineNodeScene(run, { type: 'fight' });
    setSceneText(run, s.title, s.text, s.summary);
    continueScene(run);
    expect(run.screen).toBe('combat');
    // Boss name comes from the story bible.
    const boss = newRun(2, 5, true);
    finishCreation(boss, [
      { name: 'A', race: 'human', cls: 'fighter', background: 'soldier' },
      { name: 'B', race: 'human', cls: 'mage', background: 'scholar' },
    ]);
    story(boss).bible = offlineBible(boss);
    startCombat(boss, 'boss', boss.regions[0]);
    expect(boss.combat!.enemies[0].name).toBe(story(boss).bible!.lieutenants[0].name);
  });

  it('events: draft, free-text option, no-roll choice, outcome facts and journal', () => {
    const run = narrated();
    story(run).bible = offlineBible(run);
    setSceneText(run, 'Intro', 'x');
    continueScene(run);
    run.choices = [{ type: 'event' }];
    chooseNode(run, 0);
    expect(run.screen).toBe('event');
    expect(run.event!.status).toBe('pending');
    setEventDraft(run, { ...offlineEvent(run, 'moral'), choices: [{ label: 'Spare him', stat: 'none', difficulty: 'normal' }, { label: 'Fight', stat: 'might', difficulty: 'hard' }] });
    expect(run.event!.status).toBe('ready');
    const i = addFreeTextOption(run, 'Climb the wall', 'agility', 'easy');
    expect(run.event!.options[i].freeText).toBe(true);
    eventRoll(run, 'p1', 0);
    expect(run.event!.result!.noRoll).toBe(true);
    expect(run.event!.result!.tier).toBe('success');
    eventAccept(run);
    expect(run.event!.outcomeFacts).toContain('Spare him');
    eventDone(run);
    expect(story(run).journal.some((j) => j.kind === 'event')).toBe(true);
  });

  it('tiers follow the margin', () => {
    expect(tierFor(20, 15, [5, 5])).toBe('great');
    expect(tierFor(15, 15, [5, 5])).toBe('success');
    expect(tierFor(13, 15, [5, 5])).toBe('partial');
    expect(tierFor(9, 15, [5, 5])).toBe('failure');
    expect(tierFor(5, 15, [2, 2])).toBe('bad');
    expect(tierFor(5, 30, [10, 10])).toBe('great');
  });
});

import { chunkText } from '../src/audio/voice';
import { linesSegments, roundSegments, hubSegments } from '../src/audio/narrate';

describe('narration', () => {
  it('splits long text into sentence chunks under ~220 chars', () => {
    const text = 'One sentence here. '.repeat(30);
    const chunks = chunkText(text);
    expect(chunks.length).toBeGreaterThan(1);
    for (const c of chunks) expect(c.length).toBeLessThanOrEqual(240);
    expect(chunks.join(' ').replace(/\s+/g, ' ')).toBe(text.trim().replace(/\s+/g, ' '));
  });

  it('gives the villain and lieutenants the villain voice, others NPC voices', () => {
    const run = newRun(1, 7, true);
    finishCreation(run, [
      { name: 'Ana', race: 'human', cls: 'fighter', background: 'soldier' },
      { name: 'Bo', race: 'elf', cls: 'rogue', background: 'criminal' },
    ]);
    story(run).bible = offlineBible(run);
    const v = story(run).bible!.villain.name;
    const lt = story(run).bible!.lieutenants[0].name;
    const segs = linesSegments(run, [
      { speaker: '', text: 'Rain.' },
      { speaker: v, text: 'Kneel.' },
      { speaker: lt, text: 'You heard my master.' },
      { speaker: 'Odile', text: 'Run!' },
    ], '');
    expect(segs.map((s) => s.role)).toEqual(['narrator', 'villain', 'villain', 'npc']);
  });

  it('round summaries mention HP, intents and end with a prompt', () => {
    const run = setupRun();
    startCombat(run, 'normal', run.regions[0]);
    const text = roundSegments(run)[0].text;
    expect(text).toContain('Round 1');
    expect(text).toContain('Ana');
    expect(text).toContain('Your move');
    expect(hubSegments(run, true)[0].text).toContain('Good place to stop');
  });
});

import {
  availableMapNodes,
  computeIsNight,
  generateActMap,
  isNodeRevealed,
  moveHeroMarker,
  visionRadius,
} from '../src/engine/map';
import { NODES_PER_ACT } from '../src/engine/run';

describe('world map (Phase 3)', () => {
  it('generates a connected branching DAG ending at the act boss', () => {
    for (let seed = 1; seed <= 10; seed++) {
      const map = generateActMap(new Rng({ rngState: seed }), 1, 'forest', NODES_PER_ACT);
      expect(map.cols).toBe(NODES_PER_ACT + 1);
      const bossNodes = map.nodes.filter((n) => n.type === 'boss');
      expect(bossNodes.length).toBe(1);
      expect(bossNodes[0].col).toBe(NODES_PER_ACT);

      // Every non-boss node has at least one forward edge.
      for (const n of map.nodes) {
        if (n.type !== 'boss') expect(n.next.length).toBeGreaterThanOrEqual(1);
      }

      // Every node is reachable from column 0.
      const byId = new Map(map.nodes.map((n) => [n.id, n]));
      const seen = new Set<string>(map.nodes.filter((n) => n.col === 0).map((n) => n.id));
      const queue = [...seen];
      while (queue.length) {
        const cur = byId.get(queue.shift()!)!;
        for (const nxt of cur.next) {
          if (!seen.has(nxt)) {
            seen.add(nxt);
            queue.push(nxt);
          }
        }
      }
      expect(seen.size).toBe(map.nodes.length);

      // Early placement rules and pre-boss rest.
      expect(map.nodes.filter((n) => n.col < 2 && n.type === 'elite').length).toBe(0);
      expect(map.nodes.filter((n) => n.col === 0 && n.type === 'rest').length).toBe(0);
      expect(map.nodes.some((n) => n.col === NODES_PER_ACT - 1 && n.type === 'rest')).toBe(true);
    }
  });

  it('applies fog of war with Elf bonus and Frozen North blizzard', () => {
    const run = setupRun(12); // Ana (human) + Bo (elf)
    run.regions[0] = 'forest';
    run.isNight = false;
    expect(visionRadius(run)).toBe(3);

    // Without an Elf: base 2, blizzard in Frozen North drops to 1.
    run.heroes[1].race = 'dwarf';
    expect(visionRadius(run)).toBe(2);
    run.regions[0] = 'north';
    run.isNight = true;
    expect(visionRadius(run)).toBe(1);

    const col0 = run.map!.nodes.find((n) => n.col === 0)!;
    const col4 = run.map!.nodes.find((n) => n.col === 4)!;
    const boss = run.map!.nodes.find((n) => n.type === 'boss')!;
    expect(isNodeRevealed(run, col0)).toBe(true);
    expect(isNodeRevealed(run, col4)).toBe(false);
    expect(isNodeRevealed(run, boss)).toBe(true);
  });

  it('tracks day/night cycle and per-hero split-party markers', () => {
    expect(computeIsNight('forest', 0)).toBe(false);
    expect(computeIsNight('forest', 3)).toBe(true);
    expect(computeIsNight('forest', 6)).toBe(false);
    expect(computeIsNight('underdark', 0)).toBe(true);

    const run = setupRun(21);
    const startChoices = availableMapNodes(run.map);
    expect(startChoices.length).toBeGreaterThanOrEqual(2);
    chooseNode(run, 0);
    expect(run.map!.currentNodeId).toBe(startChoices[0].id);
    expect(run.map!.playerNodes).toEqual({ p1: startChoices[0].id, p2: startChoices[0].id });

    // Split party markers can diverge independently.
    moveHeroMarker(run.map, 'p2', startChoices[1].id);
    expect(run.map!.playerNodes.p1).toBe(startChoices[0].id);
    expect(run.map!.playerNodes.p2).toBe(startChoices[1].id);
  });
});

import { generateCampaign } from '../src/engine/campaign';
import { LEGENDARIES } from '../src/engine/data/items';
import { EVENTS } from '../src/engine/data/events';
import { makeLegendary } from '../src/engine/items';
import { checkBonus } from '../src/engine/checks';
import { finishNode, recruitCompanion, rerollCampaign, reviveFree, score } from '../src/engine/run';
import { calculateRenown, challengeScoreMultiplier } from '../src/engine/meta';
import { awardMilestone, buyLegendaryBatch, buyStartingPerk, type Meta } from '../src/engine/save';
import { addStatus, heroAbility } from '../src/engine/combat';

describe('content, companions, campaign & meta (Phase 6)', () => {
  it('generates deterministic campaigns and feeds them into the offline bible', () => {
    const a = generateCampaign(101);
    const b = generateCampaign(101);
    expect(a).toEqual(b);
    expect(a.regions.length).toBe(4);
    expect(new Set(a.regions).size).toBe(4);
    expect(a.lieutenants.length).toBe(4);

    const run = newRun(1, 101, true);
    const prevVillain = run.campaign!.villainId;
    const bible = offlineBible(run);
    expect(bible.villain.name).toBe(run.campaign!.villainName);
    expect(bible.lieutenants[0].name).toBe(run.campaign!.lieutenants[0].name);

    rerollCampaign(run, 202);
    expect(run.seed).toBe(202);
    expect(run.regions).toEqual(run.campaign!.regions);
    expect(run.campaign!.seed).toBe(202);
    void prevVillain;
  });

  it('recruits companions, applies combat and out-of-combat bonuses, and expires after N nodes', () => {
    const run = setupRun(55);
    const baseMind = checkBonus(run, run.heroes[0], 'mind');
    const baseVision = visionRadius(run);

    recruitCompanion(run, 2, 'scholar');
    expect(run.companion?.templateId).toBe('scholar');
    expect(checkBonus(run, run.heroes[0], 'mind')).toBe(baseMind + 2);

    // Scholar exposes an enemy on endPlayerTurn.
    startCombat(run, 'normal', run.regions[0]);
    endPlayerTurn(run);
    expect(run.combat!.enemies.some((e) => e.statuses.some((s) => s.id === 'exposed'))).toBe(true);

    // Scout grants +1 vision radius.
    recruitCompanion(run, 2, 'scout');
    expect(visionRadius(run)).toBe(baseVision + 1);

    // Expires after 2 nodes.
    finishNode(run);
    expect(run.companion?.nodesLeft).toBe(1);
    finishNode(run);
    expect(run.companion).toBeUndefined();
  });

  it('supports expanded event templates and all 27 signature legendaries', () => {
    expect(EVENTS.length).toBeGreaterThanOrEqual(20);
    expect(Object.keys(LEGENDARIES).length).toBe(27);

    const run = setupRun(66);
    const r = new Rng({ rngState: 66 });

    // Seer's Circlet adds +8% dodge and +10% damage (beyond base light-head stats).
    const before = derive(run.heroes[0]);
    const circlet = makeLegendary(r, 'leg1', 'seersCirclet', 1);
    circlet.affixes = [];
    run.heroes[0].equipment.head = circlet;
    const after = derive(run.heroes[0]);
    expect(after.dodge).toBe(before.dodge + (circlet.base.dodge ?? 0) + 8);
    expect(after.damagePct).toBe(before.damagePct + 10);

    // Pathfinder's Treads adds +1 vision.
    const visBefore = visionRadius(run);
    run.heroes[0].equipment.feet = makeLegendary(r, 'leg2', 'pathfindersTreads', 1);
    expect(visionRadius(run)).toBe(visBefore + 1);

    // Phoenix Feather revives once per act for free without raising reviveCount.
    run.heroes[0].equipment.trinket1 = makeLegendary(r, 'leg3', 'phoenixFeather', 1);
    run.heroes[0].dead = true;
    run.heroes[0].hp = 0;
    run.reviveCount = 2;
    expect(reviveFree(run, 'p1')).toBe(true);
    expect(revive(run, 'p1', 'free')).toBe(true);
    expect(run.heroes[0].dead).toBe(false);
    expect(run.reviveCount).toBe(2);
    expect(reviveFree(run, 'p1')).toBe(false);

    // Hourglass of Dusk lowers cooldowns by 1 at night.
    run.heroes[0].equipment.trinket2 = makeLegendary(r, 'leg4', 'hourglassOfDusk', 1);
    run.isNight = true;
    startCombat(run, 'normal', run.regions[0]);
    heroAbility(run, 'p1', 'guard');
    expect(run.combat!.heroes.p1.cooldowns.guard).toBe(2); // base 3 - 1 at night

    // Bloodstep Greaves heals hero when Bleed ticks on an enemy.
    run.heroes[0].equipment.legs = makeLegendary(r, 'leg5', 'bloodstepGreaves', 1);
    run.heroes[0].hp = Math.max(1, run.heroes[0].hp - 15);
    const hpBeforeBleed = run.heroes[0].hp;
    addStatus(run.combat!.enemies[0].statuses, 'bleed', 2, 10, 'p1');
    endPlayerTurn(run);
    expect(run.heroes[0].hp).toBeGreaterThanOrEqual(hpBeforeBleed);
  });

  it('tracks meta-progression Renown, Camp unlocks, starting perks, and Challenge Mode', () => {
    const meta: Meta = {
      runsStarted: 1,
      bestDistance: 0,
      hall: [],
      renown: 0,
      totalRenown: 0,
      milestones: [],
      unlockedPerks: [],
      unlockedBatches: [],
      challengeUnlocked: false,
    };
    expect(awardMilestone(meta, 'act1')).toBe(15);
    expect(awardMilestone(meta, 'act1')).toBe(0); // idempotent
    expect(awardMilestone(meta, 'ending')).toBe(40);
    expect(meta.challengeUnlocked).toBe(true);
    expect(meta.renown).toBe(55);

    expect(buyStartingPerk(meta, 'veteransBlade')).toBe(true);
    expect(meta.unlockedPerks).toContain('veteransBlade');
    expect(buyStartingPerk(meta, 'veteransBlade')).toBe(false);
    expect(meta.renown).toBe(30);

    // Insufficient renown for batch1 (40), succeeds after earning more.
    expect(buyLegendaryBatch(meta, 'batch1')).toBe(false);
    meta.renown += 20;
    expect(buyLegendaryBatch(meta, 'batch1')).toBe(true);
    expect(meta.unlockedBatches).toContain('batch1');

    // Starting perks + Challenge Mode apply at run start.
    const run = newRun(1, 77);
    finishCreation(
      run,
      [
        { name: 'Ana', race: 'human', cls: 'fighter', background: 'soldier', perk: 'veteransBlade' },
        { name: 'Bo', race: 'elf', cls: 'mage', background: 'scholar', perk: 'tinkerer' },
      ],
      ['toughFoes', 'cursedRoad'],
    );
    expect(run.heroes[0].equipment.weapon?.rarity).toBe('rare');
    expect(run.essence).toBe(12);
    expect(challengeScoreMultiplier(run.challenges)).toBeCloseTo(1.5);
    run.distance = 10;
    run.stats.bossesKilled = 1;
    expect(score(run)).toBe(300); // (100 + 100) * 1.5
    expect(calculateRenown(run, 'victory')).toBeGreaterThan(50);
  });
});
