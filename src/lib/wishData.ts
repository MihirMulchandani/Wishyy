export type OccasionId = 'newyear' | 'birthday' | 'anniversary';
export type ThemeId = 'blush' | 'lavender' | 'peach' | 'mint';
export type CharacterId = 'bunny' | 'bear' | 'cat' | 'puppy';
export type GiftId = 'hug' | 'kiss' | 'flowers' | 'cake' | 'sparkler' | 'promise' | 'cocoa';
export type MelodyId = 'musicbox' | 'chimes' | 'kalimba' | 'birthday';

export type FlowerType =
  | 'tulip'
  | 'rose'
  | 'daisy'
  | 'lavender'
  | 'peony'
  | 'sunflower'
  | 'babysbreath'
  | 'poppy';

export type WrapColorId = 'kraft' | 'blush' | 'sage' | 'cream' | 'lilac';
export type RibbonColorId = 'rose' | 'plum' | 'gold' | 'mint' | 'sky';
export type CakeFlavorId = 'strawberry' | 'vanilla' | 'matcha' | 'lavender' | 'chocolate';

export interface BouquetConfig {
  flowers: FlowerType[];
  wrap: WrapColorId;
  ribbon: RibbonColorId;
}

export interface CakeConfig {
  flavor: CakeFlavorId;
  candles: number; // 1 to 7
}

export interface WishData {
  occasion: OccasionId;
  recipient: string;
  sender: string;
  year: string;
  headline: string;
  theme: ThemeId;
  character: CharacterId;
  gifts: GiftId[];
  melody: MelodyId;
  letter: string;
  promise: string;
  bouquet: BouquetConfig;
  cake: CakeConfig;
  createdAt?: number;
}

export const MAX_LETTER_LENGTH = 30000;

export const ART_ASSETS = {
  bunnyLetter: '/src/assets/images/char_bunny_letter_1798709070225.jpg',
  bearHug: '/src/assets/images/char_bear_hug_1798709069790.jpg',
  catKiss: '/src/assets/images/char_cat_kiss_1798709071372.jpg',
  puppyParty: '/src/assets/images/char_puppy_party_1798709071826.jpg',
  bearsCelebrate: '/src/assets/images/char_bears_celebrate_1798709071242.jpg',
  bouquetFlowers: '/src/assets/images/gift_bouquet_flowers_1798709071273.jpg',
} as const;

export interface OccasionOption {
  id: OccasionId;
  name: string;
  tagline: string;
  fieldLabel: string;
  defaultValue: string;
  defaultHeadline: string;
  defaultMelody: MelodyId;
  defaultGifts: GiftId[];
  heroEyebrow: string;
  heroTitle: string;
  letterLabel: string;
  openButtonLabel: string;
  envelopeSubtitle: string;
  headlinePresets: string[];
  letterPrompts: { label: string; text: string }[];
}

export const OCCASIONS: Record<OccasionId, OccasionOption> = {
  newyear: {
    id: 'newyear',
    name: 'New Year',
    tagline: 'Cozy midnight wishes',
    fieldLabel: 'Year',
    defaultValue: '2027',
    defaultHeadline: 'Happy New Year',
    defaultMelody: 'musicbox',
    defaultGifts: ['hug', 'kiss', 'flowers'],
    heroEyebrow: 'New Year · Birthday · Anniversary',
    heroTitle: 'Send a cozy wish they can unwrap',
    letterLabel: 'A little New Year letter for you',
    openButtonLabel: 'Open your New Year wish',
    envelopeSubtitle: 'Special New Year mail',
    headlinePresets: [
      'Happy New Year',
      'Cheers to a Sweet Year',
      'To My Favorite Person',
      'Here Is to Us',
    ],
    letterPrompts: [
      {
        label: 'Sweet & romantic',
        text: 'Every single day feels softer and brighter with you in it. Thank you for all the laughs, late-night talks, and warm moments we shared this past year. I cannot wait to collect even more memories with you in the new year ahead.',
      },
      {
        label: 'Best friend',
        text: 'Thank you for always showing up, cheering the loudest, and turning ordinary days into my favorite stories. I am so lucky to walk into a brand new year with you by my side. Wishing you endless joy, peace, and good snacks!',
      },
      {
        label: 'Warm & cozy',
        text: 'I hope this new year brings you gentle mornings, bright little surprises, and every dream you have been quietly holding onto. Whenever you need a smile or a reminder of how loved you are, come back and open this note.',
      },
    ],
  },
  birthday: {
    id: 'birthday',
    name: 'Birthday',
    tagline: 'Cake, candles & cheers',
    fieldLabel: 'Age or milestone',
    defaultValue: '',
    defaultHeadline: 'Happy Birthday',
    defaultMelody: 'birthday',
    defaultGifts: ['cake', 'flowers', 'hug'],
    heroEyebrow: 'New Year · Birthday · Anniversary',
    heroTitle: 'Send a cozy wish they can unwrap',
    letterLabel: 'A birthday letter just for you',
    openButtonLabel: 'Open your birthday wish',
    envelopeSubtitle: 'Special birthday mail',
    headlinePresets: [
      'Happy Birthday',
      'Make a Big Wish',
      'Cheers to Another Year',
      'Best Day Ever',
    ],
    letterPrompts: [
      {
        label: 'Sweet & loving',
        text: 'Happy birthday to the person who makes every ordinary day feel like a little celebration. I am so grateful for your laugh, your kindness, and every memory we get to share. Blow out the candles and dream huge—you deserve every good thing coming your way.',
      },
      {
        label: 'Best friend',
        text: 'Another trip around the sun and somehow you just keep getting cooler, kinder, and funnier. Thank you for being my favorite partner in chaos and my safest place to vent. Let us celebrate you properly this year—starting with a huge slice of cake!',
      },
      {
        label: 'Short & warm',
        text: 'Wishing you a birthday wrapped in soft mornings, loud laughter, sweet cake, and all the people who adore you most. So glad you are here in this world and in my life.',
      },
    ],
  },
  anniversary: {
    id: 'anniversary',
    name: 'Anniversary',
    tagline: 'Love notes & blooms',
    fieldLabel: 'Milestone',
    defaultValue: '1 Year',
    defaultHeadline: 'Happy Anniversary',
    defaultMelody: 'musicbox',
    defaultGifts: ['flowers', 'hug', 'kiss', 'cake'],
    heroEyebrow: 'New Year · Birthday · Anniversary',
    heroTitle: 'Send a cozy wish they can unwrap',
    letterLabel: 'An anniversary note for us',
    openButtonLabel: 'Open your anniversary wish',
    envelopeSubtitle: 'Special anniversary mail',
    headlinePresets: [
      'Happy Anniversary',
      'Cheers to Us',
      'Forever My Favorite',
      'Still Falling for You',
    ],
    letterPrompts: [
      {
        label: 'Romantic',
        text: 'Every chapter with you has been my favorite one so far. Thank you for holding my hand through the busy days, turning quiet nights into memories, and loving me so gently. Here is to every anniversary still waiting for us ahead.',
      },
      {
        label: 'Playful & sweet',
        text: 'Still cannot believe how lucky I am to have found my favorite person to share snacks, inside jokes, and long walks with. Happy anniversary—I would choose you all over again in a heartbeat.',
      },
      {
        label: 'Heartfelt',
        text: 'Looking back at everything we have built together makes my heart so full. Thank you for your patience, your warmth, and the way you always make home feel like wherever you are.',
      },
    ],
  },
};

export const OCCASION_LIST: OccasionOption[] = [
  OCCASIONS.newyear,
  OCCASIONS.birthday,
  OCCASIONS.anniversary,
];

export interface FlowerOption {
  id: FlowerType;
  name: string;
  swatch: string;
  center: string;
}

export const FLOWER_OPTIONS: FlowerOption[] = [
  { id: 'tulip', name: 'Pink Tulip', swatch: '#f6a6be', center: '#fbe0e8' },
  { id: 'rose', name: 'Blush Rose', swatch: '#e77a98', center: '#c25277' },
  { id: 'peony', name: 'Soft Peony', swatch: '#f4c2d7', center: '#fde68a' },
  { id: 'daisy', name: 'Butter Daisy', swatch: '#fffdf2', center: '#f5be4f' },
  { id: 'lavender', name: 'Lavender', swatch: '#b79be8', center: '#8e6ecc' },
  { id: 'sunflower', name: 'Sunflower', swatch: '#f9ca56', center: '#7c5035' },
  { id: 'poppy', name: 'Coral Poppy', swatch: '#f59c80', center: '#5f3b32' },
  { id: 'babysbreath', name: "Baby's Breath", swatch: '#f3f7f4', center: '#dcebe2' },
];

export interface WrapOption {
  id: WrapColorId;
  name: string;
  outer: string;
  inner: string;
  stripe: string;
}

export const WRAP_OPTIONS: WrapOption[] = [
  { id: 'kraft', name: 'Kraft', outer: '#d9be9f', inner: '#ebd8c0', stripe: '#f7eee2' },
  { id: 'blush', name: 'Blush', outer: '#f3cad8', inner: '#fbe6ed', stripe: '#fff5f8' },
  { id: 'sage', name: 'Sage', outer: '#b9d8c7', inner: '#d9eee2', stripe: '#eef8f2' },
  { id: 'cream', name: 'Cream', outer: '#f1e7d5', inner: '#fcf7ee', stripe: '#e5d4b7' },
  { id: 'lilac', name: 'Lilac', outer: '#d4c5ec', inner: '#ebe3f8', stripe: '#f6f2fc' },
];

export interface RibbonOption {
  id: RibbonColorId;
  name: string;
  color: string;
  shadow: string;
}

export const RIBBON_OPTIONS: RibbonOption[] = [
  { id: 'rose', name: 'Rose', color: '#cf7491', shadow: '#ab5571' },
  { id: 'plum', name: 'Plum', color: '#7a58b5', shadow: '#5b3c90' },
  { id: 'gold', name: 'Gold', color: '#dfb159', shadow: '#ba8b34' },
  { id: 'mint', name: 'Sage', color: '#5fa085', shadow: '#447b64' },
  { id: 'sky', name: 'Sky', color: '#7aa9d6', shadow: '#5884b0' },
];

export interface CakeFlavorOption {
  id: CakeFlavorId;
  name: string;
  frosting: string;
  frostingDark: string;
  sponge: string;
  cream: string;
  berry: string;
  sprinkles: string[];
}

export const CAKE_FLAVORS: CakeFlavorOption[] = [
  {
    id: 'strawberry',
    name: 'Strawberry Cream',
    frosting: '#ffdbe6',
    frostingDark: '#f4b6ca',
    sponge: '#fce6d2',
    cream: '#fff9fb',
    berry: '#dc5b78',
    sprinkles: ['#f472b6', '#fde047', '#86efac', '#c4b5fd'],
  },
  {
    id: 'vanilla',
    name: 'Butter Vanilla',
    frosting: '#fff6de',
    frostingDark: '#f0dfaf',
    sponge: '#f8e3be',
    cream: '#ffffff',
    berry: '#e06c64',
    sprinkles: ['#fb923c', '#f472b6', '#60a5fa', '#a7f3d0'],
  },
  {
    id: 'matcha',
    name: 'Matcha Honey',
    frosting: '#d7f0dc',
    frostingDark: '#b2dab9',
    sponge: '#cde5c2',
    cream: '#fffdf4',
    berry: '#d96b7e',
    sprinkles: ['#fde68a', '#fda4af', '#6ee7b7', '#ffffff'],
  },
  {
    id: 'lavender',
    name: 'Lavender Berry',
    frosting: '#e9defb',
    frostingDark: '#cfc0ee',
    sponge: '#f4ecfc',
    cream: '#fffbff',
    berry: '#7a58b5',
    sprinkles: ['#c4b5fd', '#f9a8d4', '#fef08a', '#bae6fd'],
  },
  {
    id: 'chocolate',
    name: 'Cocoa Fudge',
    frosting: '#9d7463',
    frostingDark: '#7c5749',
    sponge: '#8a604e',
    cream: '#f9e7dc',
    berry: '#d95b6f',
    sprinkles: ['#fde68a', '#f9a8d4', '#ffffff', '#fdba74'],
  },
];

export const DEFAULT_BOUQUET: BouquetConfig = {
  flowers: ['tulip', 'daisy', 'lavender', 'babysbreath'],
  wrap: 'kraft',
  ribbon: 'rose',
};

export const DEFAULT_CAKE: CakeConfig = {
  flavor: 'strawberry',
  candles: 5,
};

export interface ThemePalette {
  id: ThemeId;
  name: string;
  description: string;
  pageBg: string;
  heroGlowA: string;
  heroGlowB: string;
  cardBg: string;
  cardBorder: string;
  accent: string;
  accentHover: string;
  accentSoft: string;
  accentInk: string;
  ink: string;
  inkMuted: string;
  envelopeBody: string;
  envelopeFlap: string;
  envelopeInner: string;
  swatchColors: [string, string, string];
  confetti: string[];
  themeColorHex: string;
}

export const THEMES: Record<ThemeId, ThemePalette> = {
  blush: {
    id: 'blush',
    name: 'Blush Morning',
    description: 'Rose petals & warm milk',
    pageBg: 'linear-gradient(160deg, #fff5f8 0%, #fffaf6 52%, #f8f2ff 100%)',
    heroGlowA: 'rgba(249, 179, 200, 0.42)',
    heroGlowB: 'rgba(216, 198, 255, 0.35)',
    cardBg: '#fffdfb',
    cardBorder: '#f2d9e2',
    accent: '#c25277',
    accentHover: '#a94164',
    accentSoft: '#fcebf1',
    accentInk: '#ffffff',
    ink: '#3f2633',
    inkMuted: '#735364',
    envelopeBody: '#fbe3eb',
    envelopeFlap: '#f6d0dd',
    envelopeInner: '#fff7fa',
    swatchColors: ['#f8c6d7', '#e5d4f7', '#c25277'],
    confetti: ['#f7a6c0', '#d8b4f8', '#fde68a', '#bae6d4', '#fbcfe8', '#fed7aa'],
    themeColorHex: '#fff5f8',
  },
  lavender: {
    id: 'lavender',
    name: 'Lavender Dream',
    description: 'Twilight lilac & soft stars',
    pageBg: 'linear-gradient(160deg, #f5f2ff 0%, #fcfaff 52%, #fff3f8 100%)',
    heroGlowA: 'rgba(202, 187, 255, 0.42)',
    heroGlowB: 'rgba(255, 199, 224, 0.34)',
    cardBg: '#fffdff',
    cardBorder: '#dfd6f3',
    accent: '#6f4ea8',
    accentHover: '#5b3c90',
    accentSoft: '#f0eafb',
    accentInk: '#ffffff',
    ink: '#2d2342',
    inkMuted: '#63567a',
    envelopeBody: '#e8e0fa',
    envelopeFlap: '#dad0f5',
    envelopeInner: '#f9f6ff',
    swatchColors: ['#d6c8f5', '#f7cfe0', '#6f4ea8'],
    confetti: ['#c4b5fd', '#f9a8d4', '#fef08a', '#a7f3d0', '#ddd6fe', '#bfdbfe'],
    themeColorHex: '#f5f2ff',
  },
  peach: {
    id: 'peach',
    name: 'Peach Cocoa',
    description: 'Buttercream & cozy honey',
    pageBg: 'linear-gradient(160deg, #fff5ec 0%, #fffbf4 52%, #fff1f2 100%)',
    heroGlowA: 'rgba(255, 204, 170, 0.42)',
    heroGlowB: 'rgba(255, 227, 173, 0.38)',
    cardBg: '#fffefc',
    cardBorder: '#f2dac6',
    accent: '#b85c38',
    accentHover: '#9a492a',
    accentSoft: '#fceee4',
    accentInk: '#ffffff',
    ink: '#3f291f',
    inkMuted: '#75584a',
    envelopeBody: '#fae4d2',
    envelopeFlap: '#f4d3b8',
    envelopeInner: '#fff8f2',
    swatchColors: ['#f8cbb0', '#fde2a8', '#b85c38'],
    confetti: ['#fdba74', '#fca5a5', '#fde68a', '#d9f99d', '#fecdd3', '#fed7aa'],
    themeColorHex: '#fff5ec',
  },
  mint: {
    id: 'mint',
    name: 'Mint Sparkle',
    description: 'Fresh sage & butter sun',
    pageBg: 'linear-gradient(160deg, #f0fbf6 0%, #fbfffd 52%, #fff8eb 100%)',
    heroGlowA: 'rgba(167, 232, 206, 0.42)',
    heroGlowB: 'rgba(255, 234, 181, 0.36)',
    cardBg: '#fcfffd',
    cardBorder: '#cfe9dd',
    accent: '#2c7a62',
    accentHover: '#22614d',
    accentSoft: '#e4f5ee',
    accentInk: '#ffffff',
    ink: '#1f3b33',
    inkMuted: '#4e6e64',
    envelopeBody: '#d9f2e7',
    envelopeFlap: '#c4e8d8',
    envelopeInner: '#f4fcf8',
    swatchColors: ['#b5e8d2', '#fbe6ab', '#2c7a62'],
    confetti: ['#86efac', '#fde68a', '#f9a8d4', '#bae6fd', '#a7f3d0', '#fed7aa'],
    themeColorHex: '#f0fbf6',
  },
};

export interface CharacterOption {
  id: CharacterId;
  name: string;
  role: string;
  image: string;
  bgTint: string;
  greetingLine: string;
}

export const CHARACTERS: Record<CharacterId, CharacterOption> = {
  bunny: {
    id: 'bunny',
    name: 'Mochi Bunny',
    role: 'Carries your sealed letter',
    image: ART_ASSETS.bunnyLetter,
    bgTint: '#fff5f7',
    greetingLine: 'Mochi Bunny hopped over with something special!',
  },
  bear: {
    id: 'bear',
    name: 'Honey Bear',
    role: 'Delivers the warmest hugs',
    image: ART_ASSETS.bearHug,
    bgTint: '#fff4ec',
    greetingLine: 'Honey Bear saved the biggest hug just for you!',
  },
  cat: {
    id: 'cat',
    name: 'Peach Kitty',
    role: 'Sends sweet floating kisses',
    image: ART_ASSETS.catKiss,
    bgTint: '#fff0f5',
    greetingLine: 'Peach Kitty has a whole pocket of kisses for you!',
  },
  puppy: {
    id: 'puppy',
    name: 'Boba Puppy',
    role: 'Brings party hat sparkles',
    image: ART_ASSETS.puppyParty,
    bgTint: '#fff9ec',
    greetingLine: 'Boba Puppy lit a sparkler just to cheer for you!',
  },
};

export interface GiftOption {
  id: GiftId;
  name: string;
  shortLabel: string;
  tagline: string;
  image: string;
  bgTint: string;
  boxColor: string;
  ribbonColor: string;
  animationStyle: 'hug' | 'kiss' | 'flowers' | 'cake' | 'sparkler' | 'promise' | 'cocoa';
  revealTitle: string;
  revealMessage: string;
  buttonLabel: string;
}

export const GIFTS: Record<GiftId, GiftOption> = {
  hug: {
    id: 'hug',
    name: 'Warm Bear Hug',
    shortLabel: 'Hug',
    tagline: 'A tight squeeze that lasts all year',
    image: ART_ASSETS.bearHug,
    bgTint: '#fff4ec',
    boxColor: '#fde2cf',
    ribbonColor: '#d97852',
    animationStyle: 'hug',
    revealTitle: 'Incoming giant bear hug!',
    revealMessage:
      'Wrapping both arms around you right now. Redeemable anytime you miss me, feel tired, or just want a cozy moment.',
    buttonLabel: 'Squeeze again',
  },
  kiss: {
    id: 'kiss',
    name: 'Sweet Kisses',
    shortLabel: 'Kisses',
    tagline: 'A shower of soft pink hearts',
    image: ART_ASSETS.catKiss,
    bgTint: '#fff0f5',
    boxColor: '#fbd8e6',
    ribbonColor: '#cf5681',
    animationStyle: 'kiss',
    revealTitle: 'Catch all these kisses!',
    revealMessage:
      'Sending you a forehead kiss, a cheek kiss, and a whole flurry of little hearts floating your way.',
    buttonLabel: 'Blow more kisses',
  },
  flowers: {
    id: 'flowers',
    name: 'Custom Bouquet',
    shortLabel: 'Bouquet',
    tagline: 'Design your own stems, wrap & bow',
    image: ART_ASSETS.bouquetFlowers,
    bgTint: '#f2fbf7',
    boxColor: '#d7f0e4',
    ribbonColor: '#4c9979',
    animationStyle: 'flowers',
    revealTitle: 'Fresh blooms made for you',
    revealMessage:
      'Hand-picked stems wrapped just the way you like—because you deserve soft, bright things always.',
    buttonLabel: 'Shower petals',
  },
  cake: {
    id: 'cake',
    name: 'Celebration Cake',
    shortLabel: 'Cake',
    tagline: 'Blow out the candles & cut a slice',
    image: ART_ASSETS.puppyParty,
    bgTint: '#fff7f2',
    boxColor: '#ffe0ea',
    ribbonColor: '#c95c82',
    animationStyle: 'cake',
    revealTitle: 'Make a wish & blow the candles!',
    revealMessage:
      'Tap each flickering candle (or hit the button) to blow them out, then cut yourself the very first slice!',
    buttonLabel: 'Toss confetti',
  },
  sparkler: {
    id: 'sparkler',
    name: 'Midnight Sparkler',
    shortLabel: 'Sparkler',
    tagline: 'Make a wish under pastel stars',
    image: ART_ASSETS.puppyParty,
    bgTint: '#fff9ec',
    boxColor: '#fdf0c9',
    ribbonColor: '#c98e2b',
    animationStyle: 'sparkler',
    revealTitle: 'Make your special wish!',
    revealMessage:
      'Close your eyes for three seconds, think of something wonderful, and let these tiny stars carry it forward.',
    buttonLabel: 'Light more stars',
  },
  promise: {
    id: 'promise',
    name: 'Secret Promise',
    shortLabel: 'Promise',
    tagline: 'A tiny note tucked inside',
    image: ART_ASSETS.bunnyLetter,
    bgTint: '#fff5f7',
    boxColor: '#ebdffc',
    ribbonColor: '#7a58b5',
    animationStyle: 'promise',
    revealTitle: 'A little promise to keep',
    revealMessage: 'Here is one promise just for you, sealed inside this note.',
    buttonLabel: 'Celebrate promise',
  },
  cocoa: {
    id: 'cocoa',
    name: 'Cocoa & Cheers',
    shortLabel: 'Cheers',
    tagline: 'Two warm mugs under the confetti',
    image: ART_ASSETS.bearsCelebrate,
    bgTint: '#f7f2fb',
    boxColor: '#e7e0f7',
    ribbonColor: '#9061a8',
    animationStyle: 'cocoa',
    revealTitle: 'Cheers to us!',
    revealMessage:
      'Clinking two steaming mugs of cocoa with you—to slow mornings, belly laughs, and every happy memory waiting for us.',
    buttonLabel: 'Clink mugs again',
  },
};

export interface MelodyOption {
  id: MelodyId;
  name: string;
  vibe: string;
}

export const MELODIES: MelodyOption[] = [
  { id: 'musicbox', name: 'Music Box Lullaby', vibe: 'Gentle twinkling waltz' },
  { id: 'birthday', name: 'Birthday Music Box', vibe: 'Sweet classic celebration tune' },
  { id: 'chimes', name: 'New Year Chimes', vibe: 'Warm nostalgic midnight bells' },
  { id: 'kalimba', name: 'Starlight Kalimba', vibe: 'Cheerful sunny plucks' },
];

export const DEFAULT_WISH: WishData = {
  occasion: 'newyear',
  recipient: '',
  sender: '',
  year: '2027',
  headline: 'Happy New Year',
  theme: 'blush',
  character: 'bunny',
  gifts: ['hug', 'flowers', 'cake'],
  melody: 'musicbox',
  letter:
    'Thank you for making this past year so much warmer and brighter just by being in it. Wishing you gentle mornings, loud laughs, and all the happiness your heart can hold in the year ahead.',
  promise: 'More cozy dates, surprise treats, and always saving the biggest hug for you.',
  bouquet: DEFAULT_BOUQUET,
  cake: DEFAULT_CAKE,
};

export const THEME_LIST: ThemePalette[] = [
  THEMES.blush,
  THEMES.lavender,
  THEMES.peach,
  THEMES.mint,
];

export const CHARACTER_LIST: CharacterOption[] = [
  CHARACTERS.bunny,
  CHARACTERS.bear,
  CHARACTERS.cat,
  CHARACTERS.puppy,
];

export const GIFT_LIST: GiftOption[] = [
  GIFTS.hug,
  GIFTS.kiss,
  GIFTS.flowers,
  GIFTS.cake,
  GIFTS.sparkler,
  GIFTS.promise,
  GIFTS.cocoa,
];
