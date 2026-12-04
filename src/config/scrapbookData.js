// ============================================================================
// POOJA — A SCRAPBOOK OF US : PERSONAL CONFIGURATION
// Edit any of the text, captions, dates, or letter below to personalise
// this scrapbook with your own memories.
// ============================================================================

/**
 * Set your relationship start date in 'YYYY-MM-DD' format (e.g. '2024-02-14').
 * Leave as null if you haven't entered it yet — the scrapbook will show an
 * interactive date previewer without inventing a date.
 */
export const RELATIONSHIP_START_DATE = null;

export const HERO_DATA = {
  coverLabel: 'Personal Diary • Vol. I',
  title: 'A little world of us',
  subtitle: 'Hey Pooja, I made something special just for you.',
  buttonText: 'Open my little diary ♡',
  coverPhoto: '/images/photo4.jpg',
  coverPhotoCaption: 'Just you & me ♡',
};

export const INTRODUCTION_DATA = {
  eyebrow: 'Chapter Zero • Prelude',
  quote:
    'Some people make ordinary days feel extraordinary. You are one of those people.',
  handwrittenNote:
    'A quiet collection of moments, little smiles, and everything my heart keeps returning to whenever I think of you.',
  marginStamp: 'KEEPSAKE • FOR POOJA',
};

export const STORY_CHAPTERS = [
  {
    id: 'beginning',
    number: '01',
    tag: 'Chapter I',
    title: 'The beginning.',
    subtitle: 'Where our pages first met',
    body: 'Every favourite story starts somewhere quiet and unexpected. Before I even realised it, a simple hello turned into the part of my day I looked forward to the most.',
    handwrittenMargin: 'Write your own first-meeting memory here ♡',
    stampText: 'PAGE 01',
    accentColor: '#C87A88',
    flowerVariant: 'rose',
  },
  {
    id: 'favourite',
    number: '02',
    tag: 'Chapter II',
    title: 'My favourite person.',
    subtitle: 'In all the small, golden moments',
    body: 'Somewhere between shared laughs, late conversations, and the comfort of simply being around you, you quietly became my favourite place to be.',
    handwrittenMargin: 'Add your favourite shared moment here ✨',
    stampText: 'PAGE 02',
    accentColor: '#A94452',
    flowerVariant: 'lavender',
  },
  {
    id: 'next',
    number: '03',
    tag: 'Chapter III',
    title: 'Our next chapters.',
    subtitle: 'Blank pages waiting for us',
    body: 'As much as I treasure every memory already tucked inside this book, my favourite part is knowing how many unwritten pages are still waiting for us.',
    handwrittenMargin: 'Dreams & adventures yet to come 🌿',
    stampText: 'PAGE 03',
    accentColor: '#6D8266',
    flowerVariant: 'daisy',
  },
];

export const GALLERY_PHOTOS = [
  {
    id: 1,
    src: '/images/photo1.jpg',
    orientation: 'landscape',
    caption: 'A moment I always want to keep.',
    dateLabel: 'Memory 01',
    rotation: -3.5,
    tapeType: 'blush',
    sticker: 'butterfly',
    enterFrom: { x: -90, y: 60, rotate: -12 },
  },
  {
    id: 2,
    src: '/images/photo2.jpg',
    orientation: 'landscape',
    caption: 'Your smile lights up the whole frame.',
    dateLabel: 'Memory 02',
    rotation: 3.2,
    tapeType: 'kraft',
    sticker: 'heart',
    enterFrom: { x: 85, y: 50, rotate: 11 },
  },
  {
    id: 3,
    src: '/images/photo3.jpg',
    orientation: 'landscape',
    caption: 'Little adventures together.',
    dateLabel: 'Memory 03',
    rotation: -2.4,
    tapeType: 'sage',
    sticker: 'flower',
    enterFrom: { x: -75, y: 75, rotate: 8 },
  },
  {
    id: 4,
    src: '/images/photo4.jpg',
    orientation: 'portrait',
    caption: 'My favourite kind of ordinary day.',
    dateLabel: 'Memory 04',
    rotation: 4.2,
    tapeType: 'blush',
    sticker: 'sparkle',
    enterFrom: { x: 95, y: 70, rotate: -10 },
  },
  {
    id: 5,
    src: '/images/photo5.jpg',
    orientation: 'landscape',
    caption: 'Golden light & warm laughter.',
    dateLabel: 'Memory 05',
    rotation: -4.0,
    tapeType: 'kraft',
    sticker: 'flower',
    enterFrom: { x: -80, y: 75, rotate: -13 },
  },
  {
    id: 6,
    src: '/images/photo6.jpg',
    orientation: 'landscape',
    caption: 'Always my favourite view.',
    dateLabel: 'Memory 06',
    rotation: 2.6,
    tapeType: 'sage',
    sticker: 'butterfly',
    enterFrom: { x: 75, y: 65, rotate: 9 },
  },
];

export const DAY_COUNTER_DATA = {
  eyebrow: 'Counting Time With You',
  title: 'Our Days Together',
  quote: 'Every day with you is a little memory worth keeping.',
};

export const REASONS_CARDS = [
  {
    id: 'smile',
    title: 'Your smile.',
    frontTag: 'Note 01',
    message:
      'The way your smile arrives effortlessly and instantly softens even the heaviest kind of day.',
    motif: 'flower',
  },
  {
    id: 'habits',
    title: 'Your little habits.',
    frontTag: 'Note 02',
    message:
      'All the tiny, endearing things you do without even noticing — they are my favourite details in the world.',
    motif: 'butterfly',
  },
  {
    id: 'conversations',
    title: 'Our conversations.',
    frontTag: 'Note 03',
    message:
      'How talking with you about everything and nothing at all makes hours feel like minutes.',
    motif: 'heart',
  },
  {
    id: 'happy',
    title: 'The way you make me happy.',
    frontTag: 'Note 04',
    message:
      'You bring a warmth and calm into my life that feels like coming home every single time.',
    motif: 'sparkle',
  },
  {
    id: 'you',
    title: 'Simply being you.',
    frontTag: 'Note 05',
    message:
      'Your kindness, your laughter, your heart — I never want you to be anything other than wonderfully you.',
    motif: 'ribbon',
  },
];

export const LOVE_LETTER_DATA = {
  eyebrow: 'Sealed With Affection',
  title: 'A Letter For You',
  envelopeTo: 'For Pooja ♡',
  envelopeFrom: 'Tucked safely inside',
  salutation: 'Dearest Pooja,',
  paragraphs: [
    'I wanted to make you a small quiet corner of the internet that belongs only to us — somewhere that feels like turning the pages of a real keepsake book.',
    'Thank you for bringing so much softness, laughter, and warmth into my days. Even the simplest moments feel brighter when you are part of them.',
    'You can replace these paragraphs with your own personal words anytime in src/config/scrapbookData.js — though one thing will never need editing: how grateful I am for you.',
  ],
  closing: 'Always yours,',
  signature: 'With all my heart ♡',
};

export const SURPRISE_DATA = {
  eyebrow: 'Tucked In The Back Pocket',
  title: 'A Little Secret Note',
  buttonText: 'One last little surprise...',
  revealedTitle: 'Just in case nobody reminded you today...',
  revealedMessage:
    'You are deeply cherished, endlessly admired, and the brightest part of this little world of ours, Pooja. Every flower in this book blooms a little happier just because it is yours.',
  interactiveCharms: [
    {
      id: 'charm-1',
      type: 'butterfly',
      label: 'Monarch Whisper',
      note: 'You make my heart flutter every single time. 🦋',
      position: { top: '12%', left: '8%' },
    },
    {
      id: 'charm-2',
      type: 'flower',
      label: 'Pressed Rose',
      note: 'If moments were petals, I would press all of ours forever. 🌸',
      position: { top: '18%', right: '9%' },
    },
    {
      id: 'charm-3',
      type: 'butterfly',
      label: 'Blush Wing',
      note: 'My favourite notification is still your name. ♡',
      position: { bottom: '18%', left: '10%' },
    },
    {
      id: 'charm-4',
      type: 'flower',
      label: 'Meadow Daisy',
      note: 'Here is to a hundred more smiles just like yours. ✨',
      position: { bottom: '14%', right: '8%' },
    },
  ],
};

export const FOOTER_DATA = {
  headline: 'Our story is still being written...',
  subline: 'To more memories, more laughter and more us. ♡',
  buttonText: 'Return to the beginning ♡',
  colophon: 'Handcrafted for Pooja • Kept with love',
};
