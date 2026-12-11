import type { Stat } from '../types';

// Offline event templates: used when offline or as fallback when the AI event buffer is empty.
// Covers all 8 event types plus companion recruitment.

export type Reward = 'gold' | 'item' | 'xp' | 'consumable' | 'reroll' | 'heal' | 'companion' | 'liftCurse';
export type Penalty = 'damage' | 'gold' | 'none';

export interface EventTemplate {
  id: string;
  type: 'social' | 'puzzle' | 'trap' | 'moral' | 'merchant' | 'shrine' | 'villain' | 'discovery' | 'companion';
  regions?: string[];
  title: string;
  text: string;
  options: { stat: Stat | 'none'; label: string; diff: number }[];
  reward: Reward;
  penalty: Penalty;
  success: string;
  partial: string;
  failure: string;
}

export const EVENTS: EventTemplate[] = [
  // ---------- Trap ----------
  {
    id: 'bridge',
    type: 'trap',
    title: 'The Broken Bridge',
    text: 'A rope bridge hangs in tatters over a gorge. Something glints in a pack left on the far side.',
    options: [
      { stat: 'might', label: 'Haul a fallen log across', diff: 1 },
      { stat: 'agility', label: 'Leap the gap', diff: 0 },
      { stat: 'mind', label: 'Rig the ropes into a pulley', diff: 1 },
    ],
    reward: 'item',
    penalty: 'damage',
    success: 'You cross cleanly and claim the pack.',
    partial: 'You make it across, bruised, and grab the pack.',
    failure: 'The ropes give way. You crash into the rocks below and climb back up empty-handed.',
  },
  {
    id: 'chest',
    type: 'trap',
    title: 'A Locked Chest',
    text: 'Half buried in the road: an iron-banded chest with a rusty lock and a suspicious wire.',
    options: [
      { stat: 'agility', label: 'Pick the lock', diff: 0 },
      { stat: 'might', label: 'Smash it open', diff: 1 },
      { stat: 'mind', label: 'Disarm the wire first', diff: 0 },
    ],
    reward: 'gold',
    penalty: 'damage',
    success: 'The lid swings open on a pile of coins.',
    partial: 'A needle trap pricks your hand, but the coins are yours.',
    failure: 'A poisoned needle bites deep and the lock jams for good.',
  },
  {
    id: 'wardedArch',
    type: 'trap',
    title: 'The Warded Arch',
    text: 'Glowing runes hum along a stone arch spanning the road. A skeleton clutches a fine satchel just beneath it.',
    options: [
      { stat: 'mind', label: 'Unravel the ward', diff: 0 },
      { stat: 'agility', label: 'Snatch the satchel and dive clear', diff: 1 },
      { stat: 'spirit', label: 'Push through with sheer will', diff: 1 },
    ],
    reward: 'item',
    penalty: 'damage',
    success: 'The runes fade with a soft sigh. The satchel is yours.',
    partial: 'Sparks sear your cloak as you yank the satchel free.',
    failure: 'The ward erupts in white fire, throwing you back.',
  },

  // ---------- Shrine ----------
  {
    id: 'shrine',
    type: 'shrine',
    title: 'A Forgotten Shrine',
    text: 'Moss covers a small shrine. A faint warmth still lingers on the altar stone.',
    options: [
      { stat: 'spirit', label: 'Pray', diff: 0 },
      { stat: 'mind', label: 'Decipher the runes', diff: 1 },
    ],
    reward: 'heal',
    penalty: 'none',
    success: 'Warm light washes over the party. Wounds close.',
    partial: 'A flicker of warmth. Some wounds close.',
    failure: 'The shrine stays cold and silent.',
  },
  {
    id: 'waystone',
    type: 'shrine',
    title: 'The Pilgrim Waystone',
    text: 'Carved hands cup rainwater at the top of a standing stone. Travelers leave ribbons here for luck.',
    options: [
      { stat: 'spirit', label: 'Speak a blessing', diff: 0 },
      { stat: 'might', label: 'Clear the rubble choking the basin', diff: 1 },
    ],
    reward: 'heal',
    penalty: 'none',
    success: 'Cool light steadies your breath and mends your hurts.',
    partial: 'A mild relief settles over the party.',
    failure: 'Only cold rain answers.',
  },

  // ---------- Puzzle ----------
  {
    id: 'riddle',
    type: 'puzzle',
    title: 'The Riddling Stone',
    text: 'A carved face in a boulder opens its eyes and offers a riddle, and a prize.',
    options: [
      { stat: 'mind', label: 'Answer the riddle', diff: 0 },
      { stat: 'spirit', label: 'Charm the stone', diff: 2 },
    ],
    reward: 'xp',
    penalty: 'none',
    success: 'The stone laughs and shares an old secret. You feel wiser.',
    partial: 'Close enough, says the stone, and shares half a secret.',
    failure: 'The stone closes its eyes and ignores you.',
  },
  {
    id: 'threeLiars',
    type: 'puzzle',
    title: 'Three Lantern Keepers',
    text: 'Three hooded figures guard a crossroads tollbox. One speaks truth, two lie, and they dare you to pick the real key.',
    options: [
      { stat: 'mind', label: 'Work out the logic', diff: 1 },
      { stat: 'spirit', label: 'Read their faces for tells', diff: 1 },
      { stat: 'agility', label: 'Palming test: swap the keys', diff: 2 },
    ],
    reward: 'gold',
    penalty: 'damage',
    success: 'You choose the true key. They bow and empty the tollbox into your hands.',
    partial: 'You guess right on the second try, earning a sting and half the take.',
    failure: 'The false key snaps with a shock. They vanish into the mist.',
  },
  {
    id: 'cipherPost',
    type: 'puzzle',
    title: 'The Ciphered Milestone',
    text: 'Fresh scratches mark an old milestone in the villain\'s courier code. It points to a nearby supply drop.',
    options: [
      { stat: 'mind', label: 'Crack the cipher', diff: 0 },
      { stat: 'agility', label: 'Track the courier\'s footprints instead', diff: 1 },
    ],
    reward: 'xp',
    penalty: 'none',
    success: 'You decode the route and learn how the enemy moves in this region.',
    partial: 'You piece together half the message, enough to learn a trick or two.',
    failure: 'The code refuses to yield before dusk.',
  },

  // ---------- Merchant ----------
  {
    id: 'peddler',
    type: 'merchant',
    title: 'The Wandering Peddler',
    text: 'A peddler with a creaking cart offers a "special price" to travelers who can prove their worth.',
    options: [
      { stat: 'spirit', label: 'Haggle', diff: 0 },
      { stat: 'mind', label: 'Spot the fake goods', diff: 1 },
    ],
    reward: 'consumable',
    penalty: 'gold',
    success: 'The peddler grins and hands over a free bottle.',
    partial: 'A fair trade: one small bottle for your trouble.',
    failure: 'You walk away lighter in the purse and none the richer.',
  },
  {
    id: 'shadyAlchemist',
    type: 'merchant',
    title: 'The Roadside Alchemist',
    text: 'A cloak-wrapped brewer shakes three unlabeled vials. "One is liquid gold. Name your trade."',
    options: [
      { stat: 'mind', label: 'Test the fumes by smell', diff: 0 },
      { stat: 'spirit', label: 'Bluff that you know her guild', diff: 1 },
      { stat: 'agility', label: 'Lift the best vial while she talks', diff: 2 },
    ],
    reward: 'consumable',
    penalty: 'gold',
    success: 'She laughs and tosses you her finest brew.',
    partial: 'You get a serviceable tonic, though she pockets a few coins.',
    failure: 'She swaps the vial at the last second and vanishes with your coin.',
  },

  // ---------- Social ----------
  {
    id: 'tollGuards',
    type: 'social',
    title: 'The Toll Barricade',
    text: 'Deserters wearing mismatched armor block the ford and demand coin for passage.',
    options: [
      { stat: 'spirit', label: 'Talk them down', diff: 0 },
      { stat: 'might', label: 'Intimidate the captain', diff: 1 },
      { stat: 'agility', label: 'Slip past their flank', diff: 1 },
    ],
    reward: 'gold',
    penalty: 'damage',
    success: 'They back off and even pay you to leave their camp unburned.',
    partial: 'A brief scuffle ends with them tossing a pouch to buy peace.',
    failure: 'Arrows fly as you push through the barricade.',
  },
  {
    id: 'fortune',
    type: 'social',
    title: 'The Fortune Teller',
    text: 'An old woman with clouded eyes offers to read the dice of fate.',
    options: [
      { stat: 'spirit', label: 'Let her read you', diff: 1 },
      { stat: 'mind', label: 'Match her wits', diff: 2 },
    ],
    reward: 'reroll',
    penalty: 'none',
    success: 'She presses a lucky token into your hand.',
    partial: 'She shrugs: fate is unclear. Still, you feel a little lucky.',
    failure: 'She frowns and refuses to say more.',
  },
  {
    id: 'rivalAdventurers',
    type: 'social',
    title: 'Rival Adventurers',
    text: 'Two battered mercenaries share a campfire and boast of a bounty ahead. They might trade stories or steel.',
    options: [
      { stat: 'spirit', label: 'Swap tales over their fire', diff: 0 },
      { stat: 'might', label: 'Arm-wrestle for their spare purse', diff: 1 },
      { stat: 'mind', label: 'Compare maps and routes', diff: 0 },
    ],
    reward: 'gold',
    penalty: 'gold',
    success: 'They respect your nerve and split their bounty tips with you.',
    partial: 'A friendly wager ends close, leaving you a few coins ahead.',
    failure: 'They out-drink and out-bet you before dawn.',
  },

  // ---------- Discovery ----------
  {
    id: 'ambushTrail',
    type: 'discovery',
    title: 'Tracks in the Mud',
    text: 'Fresh tracks lead off the road toward a hidden camp. It might be empty. It might not.',
    options: [
      { stat: 'agility', label: 'Sneak in', diff: 1 },
      { stat: 'might', label: 'Charge in loudly', diff: 2 },
      { stat: 'mind', label: 'Read the tracks first', diff: 0 },
    ],
    reward: 'gold',
    penalty: 'damage',
    success: 'The camp is empty and its stash is yours.',
    partial: 'A guard dog bites before you scare it off. You grab what you can.',
    failure: 'The camp was trapped. You limp back to the road.',
  },
  {
    id: 'river',
    type: 'discovery',
    title: 'The Swollen River',
    text: 'The ford is flooded. On the other side, a drowned merchant cart lies on its side.',
    options: [
      { stat: 'might', label: 'Wade across', diff: 1 },
      { stat: 'agility', label: 'Hop the stones', diff: 1 },
      { stat: 'mind', label: 'Find a safer crossing', diff: 0 },
    ],
    reward: 'item',
    penalty: 'damage',
    success: 'You reach the cart and salvage something useful.',
    partial: 'The current batters you, but you salvage something.',
    failure: 'The river sweeps you downstream. You crawl out, soaked and hurt.',
  },
  {
    id: 'fallenBanner',
    type: 'discovery',
    title: 'The Fallen Banner',
    text: 'An old war-standard juts from a cairn beside the trail, a sealed reliquary buried at its base.',
    options: [
      { stat: 'might', label: 'Heave the cairn stones aside', diff: 0 },
      { stat: 'mind', label: 'Inspect the seal before opening', diff: 1 },
    ],
    reward: 'item',
    penalty: 'damage',
    success: 'Inside lies fine gear preserved in oiled cloth.',
    partial: 'The cairn shifts onto your boot, but you pull the prize free.',
    failure: 'The stones collapse in a bruising slide.',
  },

  // ---------- Moral ----------
  {
    id: 'burningCart',
    type: 'moral',
    title: 'The Stranded Refugees',
    text: 'A family\'s wagon has a snapped axle while smoke rises behind them. Helping costs time; pressing on leaves them exposed.',
    options: [
      { stat: 'none', label: 'Stay and mend the axle with them', diff: 0 },
      { stat: 'none', label: 'Give them supplies and keep moving', diff: 0 },
      { stat: 'might', label: 'Lift the wagon while they wedge a spare wheel', diff: 0 },
    ],
    reward: 'xp',
    penalty: 'none',
    success: 'They press a blessing and a grateful word upon you before rolling to safety.',
    partial: 'The repair holds long enough for them to flee.',
    failure: 'The axle splinters again, forcing a hasty retreat.',
  },
  {
    id: 'capturedScout',
    type: 'moral',
    title: 'The Bound Deserter',
    text: 'An enemy scout hangs tied to a signpost, left to die by their own lieutenant. They beg for mercy in exchange for secrets.',
    options: [
      { stat: 'none', label: 'Cut them loose and let them run', diff: 0 },
      { stat: 'spirit', label: 'Question them firmly before deciding', diff: 0 },
      { stat: 'none', label: 'Take their pack and leave them for the road', diff: 0 },
    ],
    reward: 'xp',
    penalty: 'none',
    success: 'Their warning about the road ahead sticks in your mind.',
    partial: 'You learn a scrap of useful gossip before parting ways.',
    failure: 'They spit curses and say nothing useful.',
  },

  // ---------- Villain ----------
  {
    id: 'blackMessenger',
    type: 'villain',
    title: 'The Black Messenger',
    text: 'A rider in the villain\'s livery waits on the ridge, holding a sealed letter addressed to you by name.',
    options: [
      { stat: 'spirit', label: 'Meet their gaze and read the taunt aloud', diff: 0 },
      { stat: 'mind', label: 'Study the seal and ink for clues', diff: 1 },
      { stat: 'agility', label: 'Try to unhorse the messenger before they flee', diff: 2 },
    ],
    reward: 'xp',
    penalty: 'damage',
    success: 'The message reveals more about your enemy\'s plan than they intended.',
    partial: 'A parting bolt grazes your shoulder, but you keep the letter.',
    failure: 'The messenger triggers a flash-powder trap and rides away laughing.',
  },
  {
    id: 'burnedHamlet',
    type: 'villain',
    title: 'The Burned Hamlet',
    text: 'Cottages still smolder along the road. The lieutenant\'s crest is branded into the well-post as a warning.',
    options: [
      { stat: 'mind', label: 'Read the signs of the raid', diff: 0 },
      { stat: 'spirit', label: 'Rally the hiding survivors', diff: 1 },
      { stat: 'might', label: 'Pull down the branded post', diff: 0 },
    ],
    reward: 'xp',
    penalty: 'damage',
    success: 'You learn how the lieutenant fights and swear to make them answer for this.',
    partial: 'A falling beam grazes you, yet you salvage useful intelligence.',
    failure: 'Ash and hidden caltrops slow you down and cut deep.',
  },

  // ---------- Companion ----------
  {
    id: 'strayTraveler',
    type: 'companion',
    title: 'A Fellow Traveler',
    text: 'A road-weary stranger sits by a dead fire, nursing a bruised shoulder. "Same road, same enemies. Room for one more for a few leagues?"',
    options: [
      { stat: 'none', label: 'Welcome them along for the next few leagues', diff: 0 },
      { stat: 'spirit', label: 'Test their nerve before agreeing', diff: 0 },
    ],
    reward: 'companion',
    penalty: 'none',
    success: 'They shoulder their pack with a grin and fall into step beside you.',
    partial: 'They nod curtly and agree to watch your flank for a short stretch.',
    failure: 'They shake their head and vanish back into the brush.',
  },
  {
    id: 'trappedAlly',
    type: 'companion',
    title: 'Cornered on the Road',
    text: 'Someone is pinned behind an overturned cart, keeping scavengers at bay with a broken spear. Help them and they will owe you a debt.',
    options: [
      { stat: 'might', label: 'Break the ring and pull them free', diff: 0 },
      { stat: 'agility', label: 'Create a distraction and slip them out', diff: 0 },
      { stat: 'spirit', label: 'Drive the scavengers off with a war cry', diff: 1 },
    ],
    reward: 'companion',
    penalty: 'damage',
    success: 'They owe you their skin and insist on riding with you for a while.',
    partial: 'You take a scrape pulling them clear, and they pledge their help.',
    failure: 'They escape into the woods alone while you nurse a bruise.',
  },
];
