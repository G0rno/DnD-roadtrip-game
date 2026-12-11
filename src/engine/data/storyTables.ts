// Offline story material and campaign generator tables.

export interface ToneDef {
  id: string;
  label: string;
  setting: string;
  tone: string;
}

export const TONES: ToneDef[] = [
  { id: 'rainKingdom', label: 'Rain-Soaked Kingdom', setting: 'A grim, rain-soaked dark fantasy kingdom', tone: 'Grim and tense, with gallows humor' },
  { id: 'fadingMagic', label: 'Fading Realm', setting: 'A fading high-fantasy realm whose old magic is dying', tone: 'Melancholic and epic' },
  { id: 'wildBaronies', label: 'Feuding Baronies', setting: 'A frontier of feuding baronies and wild magic', tone: 'Swashbuckling and irreverent' },
  { id: 'plagueUndeath', label: 'Haunted Realm', setting: 'A land haunted by a centuries-old plague of undeath', tone: 'Gothic horror' },
  { id: 'sunkenEmpire', label: 'Sunken Empire', setting: 'A fractured empire built atop drowned cities and salt roads', tone: 'Mystery-laden and brooding' },
  { id: 'ironCovenant', label: 'Iron Covenant', setting: 'A war-scarred realm ruled by rival mercenary orders', tone: 'Gritty, tactical, and dryly funny' },
  { id: 'emberWinter', label: 'Ember & Frost', setting: 'A borderland caught between volcanic wastes and endless snow', tone: 'Mythic and stark' },
  { id: 'gildedDecay', label: 'Gilded Decay', setting: 'A decadent kingdom where masks hide monsters at every inn', tone: 'Darkly theatrical and sharp' },
];

export interface VillainDef {
  id: string;
  name: string;
  title: string;
  motive: string;
  trait: string;
}

export const VILLAINS: VillainDef[] = [
  { id: 'morvane', name: 'Morvane', title: 'the Ashen Regent', motive: 'to burn the old kingdom down and rule what grows from the cinders', trait: 'Leaves scorched banners at every crossroads' },
  { id: 'sycorath', name: 'Sycorath', title: 'the Pale Archivist', motive: 'to erase every memory of the gods and rewrite history in her own name', trait: 'Steals names and alters milestones along the road' },
  { id: 'varrow', name: 'Kael Varrow', title: 'the Hollow Crown', motive: 'to reclaim a throne he lost three hundred years ago, whatever it costs the living', trait: 'Collects oaths from the dead' },
  { id: 'ysolde', name: 'Ysolde Grimm', title: 'the Thornmother', motive: 'to drown the cities in forest and return the land to the old wild', trait: 'Briars bloom wherever her riders pass' },
  { id: 'blackwake', name: 'Orrin Blackwake', title: 'the Tide-Eater', motive: 'to open the Deep Gate and let something ancient through', trait: 'Brings salt fog far inland' },
  { id: 'seraphine', name: 'Seraphine Voss', title: 'the Glass Saint', motive: 'to cage every free will inside a spotless, silent empire', trait: 'Her inquisitors wear mirrored masks' },
  { id: 'malakor', name: 'Malakor', title: 'the Debt-Collector', motive: 'to foreclose on an ancient blood pact owed by every town on the road', trait: 'Pays his soldiers in stamped bone coins' },
  { id: 'virella', name: 'Lady Virella', title: 'the Red Masque', motive: 'to turn the realm into her hunting ground before the eclipse', trait: 'Sends polite invitations before an ambush' },
];

export interface CampaignTwist {
  id: string;
  name: string;
  desc: string;
}

export const CAMPAIGN_TWISTS: CampaignTwist[] = [
  { id: 'bounty', name: 'Price on Your Heads', desc: 'Your portraits hang at every tavern. Enemies know you are coming.' },
  { id: 'eclipse', name: 'Under the Red Moon', desc: 'A blood eclipse approaches; travelers whisper of omens at night.' },
  { id: 'relic', name: 'The Stolen Key', desc: 'You carry a relic the villain desperately wants back.' },
  { id: 'oath', name: 'A Broken Vow', desc: 'One of the lieutenants used to ride beside you before their betrayal.' },
  { id: 'exiles', name: 'Last of the Watch', desc: 'The border garrisons fell last month. Only the two of you remain.' },
  { id: 'debt', name: 'A Debt in Blood', desc: 'A dying courier pressed a sealed map into your hands at the tavern.' },
  { id: 'rumor', name: 'The Whispered Prophecy', desc: 'Bards already sing of two strangers marching toward the stronghold.' },
  { id: 'bountyHunters', name: 'The Rival Hunt', desc: 'Other adventurers are racing you to claim the villain\'s head.' },
];

export const LT_TITLES = [
  'the Bloodied Hand',
  'the Whisper',
  'the Iron Vow',
  'the Last Herald',
  'the Gravewarden',
  'the Smiling Knife',
  'the Ember Saint',
  'the Frost-Tongue',
  'the Bell-Ringer',
  'the Houndmaster',
  'the Blind Judge',
  'the Cinder Knight',
];

export const LT_NAMES = [
  'Varek',
  'Isra',
  'Morgath',
  'Selene Dask',
  'Brother Hollis',
  'Thane Ulrik',
  'Nyssa',
  'Corvo',
  'Lady Brinn',
  'Dorian Graye',
  'Sera Kestrel',
  'Gideon Marsh',
];

export const NPCS = [
  { name: 'Old Tamsin', role: 'wandering peddler', description: 'A hunched trader who seems to know more than she sells.' },
  { name: 'Brother Aldous', role: 'disgraced priest', description: 'Drinks too much, prays too little, but still knows the old rites.' },
  { name: 'Wren', role: 'runaway scout', description: 'A sharp-eyed youth who saw the villain\'s soldiers burn her village.' },
  { name: 'Captain Hollis Reed', role: 'deserter', description: 'Left the villain\'s army in disgust and wants to make amends.' },
  { name: 'Mirella', role: 'bell-founder', description: 'Casts ward-bells that chime when monsters approach.' },
  { name: 'Fennick', role: 'mapmaker', description: 'Draws roads that no longer exist, and a few that do.' },
  { name: 'Sable', role: 'retired fence', description: 'Knows the true owner of every stolen blade on the frontier.' },
  { name: 'Granny Voss', role: 'ferrywoman', description: 'Charges one secret per crossing, never coin.' },
];

export const SCENES: Record<string, string[]> = {
  fight: [
    'The road narrows. Shapes move between the {terrain}. {enemies} step out, weapons ready. There is no going around them.',
    'A crude barricade blocks the way, and the ones who built it are still here: {enemies}. They look hungry.',
    'You hear them before you see them. {enemies}, sent by {villain}\'s agents or just bad luck, close in.',
    'Fresh tracks cross the {terrain}. Moments later, {enemies} spring from cover with blades drawn.',
  ],
  elite: [
    'Bones litter the ground around a hulking figure. Even the other {enemies} keep their distance from it. This one is dangerous.',
    'A champion of {villain} waits on the road, flanked by {enemies}. It has been expecting you.',
    'A banner bearing {lieutenant}\'s mark snaps in the wind. Beneath it stands an elite warband of {enemies}.',
  ],
  rest: [
    'A sheltered hollow, a ring of old stones, and dry wood. For a while, the {region} feels almost safe.',
    'An abandoned waystation still has a roof and a cold forge. You could rest here, or put the forge to work.',
    'Behind a ridge of {terrain}, an old watch-fire still holds embers. A rare chance to breathe.',
  ],
  shop: [
    'A cart painted in faded colors sits by the road. Its owner waves you over with a grin that has seen better teeth.',
    'Lanterns swing over a merchant\'s stall at the crossroads. Everything has a price, and some things have a story.',
    'A mule-train pauses by the {terrain}. The quartermaster opens a trunk of salvaged gear.',
  ],
  treasure: [
    'Half buried under {terrain}, an old chest. Someone hid it well, and never came back.',
    'Among the remains of a fallen adventurer, something still glints.',
    'A hollow milestone hides a waxed-leather parcel left by an earlier expedition.',
  ],
  boss: [
    'The road ends at the lair of {lieutenant}, {ltitle}, sworn to {villain}. There is no turning back now.',
    'Torches flare along the {terrain}. {lieutenant}, {ltitle}, steps forward to end your march.',
  ],
};

export const TERRAIN: Record<string, string> = {
  forest: 'whispering trees',
  marsh: 'reeds and black water',
  goblin: 'scrubby hills',
  ashen: 'ash drifts and cooling lava',
  north: 'snowdrifts',
  desert: 'sand and broken columns',
  underdark: 'dripping stone',
  cursed: 'fog and grave markers',
};

export const OUTROS = [
  'The last of them falls. You catch your breath and check your wounds.',
  'Silence returns to the {region}. You search the bodies and move on.',
  'It is over, for now. Somewhere, {villain} will hear of this.',
  'You wipe your blades and step past the fallen. The road ahead still waits.',
];
