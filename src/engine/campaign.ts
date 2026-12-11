import type { CampaignSetup } from './types';
import { Rng, newSeed } from './rng';
import { REGIONS, REGION_IDS } from './data/enemies';
import { CAMPAIGN_TWISTS, LT_NAMES, LT_TITLES, TONES, VILLAINS } from './data/storyTables';

const ACTS = 4;

/** Picks 4 distinct regions ordered by allowed acts. */
export function pickCampaignRegions(r: Rng): string[] {
  const chosen: string[] = [];
  for (let act = 1; act <= ACTS; act++) {
    const options = REGION_IDS.filter((id) => REGIONS[id].acts.includes(act) && !chosen.includes(id));
    chosen.push(r.pick(options));
  }
  return chosen;
}

/** Generates a complete campaign premise so every run starts differently. */
export function generateCampaign(seed = newSeed()): CampaignSetup {
  const r = new Rng({ rngState: (seed ^ 0x51a7) >>> 0 });
  const tone = r.pick(TONES);
  const villain = r.pick(VILLAINS);
  const twist = r.pick(CAMPAIGN_TWISTS);
  const regions = pickCampaignRegions(r);
  const ltNames = r.sample(LT_NAMES, ACTS);
  const ltTitles = r.sample(LT_TITLES, ACTS);
  return {
    seed,
    toneId: tone.id,
    toneLabel: tone.label,
    setting: tone.setting,
    tone: tone.tone,
    villainId: villain.id,
    villainName: villain.name,
    villainTitle: villain.title,
    villainMotive: villain.motive,
    villainTrait: villain.trait,
    twistId: twist.id,
    twistName: twist.name,
    twistDesc: twist.desc,
    regions,
    lieutenants: regions.map((_, i) => ({
      act: i + 1,
      name: ltNames[i],
      title: ltTitles[i],
    })),
  };
}
