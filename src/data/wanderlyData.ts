export type DestinationCategory = 'Culture' | 'Nature' | 'Coastal' | 'Adventure';

export interface Destination {
  id: string;
  name: string;
  country: string;
  regionLabel: string;
  category: DestinationCategory;
  experience: string;
  editorialLead: string;
  description: string;
  image: string;
  fallbackImage: string;
  imageAlt: string;
  objectPosition?: string;
  coordinates: string;
  bestSeason: string;
  idealPace: string;
  sensoryNote: string;
  highlights: string[];
  moodId: string;
}

export interface ExperienceTheme {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  categoryFilter: DestinationCategory;
  image: string;
  imageAlt: string;
  matchingDestinationIds: string[];
  accentNote: string;
}

export interface TravelStory {
  id: string;
  issue: string;
  title: string;
  dek: string;
  location: string;
  readTime: string;
  author: string;
  image: string;
  imageAlt: string;
  pullQuote: string;
  paragraphs: string[];
  relatedDestinationId: string;
}

export const HERO_DATA = {
  eyebrow: 'EDITION 04 · CURATED DISPATCH',
  headline: 'Go where the feeling takes you.',
  supportingCopy:
    'The world is waiting beyond the familiar. Discover extraordinary destinations and experiences that become unforgettable memories.',
  primaryCta: 'Explore destinations',
  secondaryCta: 'Find your next escape',
  featuredLabel: 'OIA & AEGEAN COAST · GREECE',
  featuredImage:
    'https://images.unsplash.com/photo-1544413104-810918ba7416?auto=format&fit=crop&w=1800&q=85',
  featuredImageAlt:
    'Aerial view of sunlit whitewashed cliffside architecture overlooking deep blue Aegean waters in Oia, Santorini',
  metadataCard: {
    issueTag: 'FIELD NOTE NO. 19',
    place: 'Oia to Imerovigli',
    coordinates: '36.4618° N, 25.3753° E',
    note: 'Sunlit limestone terraces, volcanic sea cliffs, and quiet morning trails.',
  },
};

export const DESTINATIONS: Destination[] = [
  {
    id: 'kyoto',
    name: 'Kyoto',
    country: 'Japan',
    regionLabel: 'Kansai Region',
    category: 'Culture',
    experience: 'Ancient streets and Japanese traditions.',
    editorialLead: 'Cedar temples, lantern-lit alleys, and the quiet discipline of craft.',
    description:
      'Step off the main thoroughfares at dawn to hear temple bells echo across mossy stone paths, cedar machiya townhouses, and centuries-old tea rooms in Higashiyama.',
    image:
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1400&q=80',
    fallbackImage:
      'https://images.unsplash.com/photo-1777036137303-12b7926bc97a?auto=format&fit=crop&w=1200&q=75',
    imageAlt:
      'Traditional wooden pagoda at twilight along a stone-paved historic lane in Higashiyama, Kyoto',
    objectPosition: 'center 45%',
    coordinates: '35.0116° N, 135.7681° E',
    bestSeason: 'March – May & Oct – Nov',
    idealPace: '5 – 7 unhurried days',
    sensoryNote: 'Roasted hojicha tea, rain-washed slate, and cedarwood incense.',
    highlights: [
      'Dawn walks along the Philosopher’s Path before the city wakes',
      'Private stoneware pottery & matcha rituals in Uji',
      'Lantern-lit evening strolls through Pontocho and Gion backstreets',
    ],
    moodId: 'find-culture',
  },
  {
    id: 'bali',
    name: 'Bali',
    country: 'Indonesia',
    regionLabel: 'Central Highlands & Coast',
    category: 'Nature',
    experience: 'Tropical landscapes and hidden escapes.',
    editorialLead: 'Emerald rice terraces, volcanic ridges, and mist-draped jungle sanctuaries.',
    description:
      'Beyond the coastal hum lies Sidemen and Munduk—quiet upland valleys where morning fog lifts over sculpted terraced hills, hidden waterfalls, and open-air pavilions.',
    image:
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1400&q=80',
    fallbackImage:
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=75',
    imageAlt:
      'Balinese lakeside temple reflected in calm mountain water framed by lush highland greenery',
    objectPosition: 'center center',
    coordinates: '8.4095° S, 115.1889° E',
    bestSeason: 'April – October',
    idealPace: '6 – 9 restorative days',
    sensoryNote: 'Warm frangipani petals, volcanic earth after rain, and distant gamelan.',
    highlights: [
      'Sunrise ridge walks above emerald rice terraces in Sidemen',
      'Forest bathing and spring-fed water temples in the central hills',
      'Slow afternoons overlooking secluded southern limestone coves',
    ],
    moodId: 'slow-down',
  },
  {
    id: 'amalfi-coast',
    name: 'Amalfi Coast',
    country: 'Italy',
    regionLabel: 'Campania Littoral',
    category: 'Coastal',
    experience: 'Dramatic coastlines and beautiful seaside villages.',
    editorialLead: 'Lemon groves stacked above luminous Mediterranean coves.',
    description:
      'Pastel cliffside villages cling to vertical limestone headlands above the Tyrrhenian Sea—best experienced on foot along high stone trails or by wooden boat at golden hour.',
    image:
      'https://images.unsplash.com/photo-1561956021-947f09ae0101?auto=format&fit=crop&w=1400&q=80',
    fallbackImage:
      'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1400&q=80',
    imageAlt:
      'Sunlit Italian seaside town terraced onto dramatic Mediterranean coastal cliffs above blue water',
    objectPosition: 'center 52%',
    coordinates: '40.6340° N, 14.6027° E',
    bestSeason: 'May – June & September',
    idealPace: '4 – 6 coastal days',
    sensoryNote: 'Crushed lemon leaves, sea salt on warm stone, and late afternoon espresso.',
    highlights: [
      'Walking the high Sentiero degli Dei ridge between Bomerano and Positano',
      'Quiet morning swims in tucked-away pebble coves near Praiano',
      'Terrace gardens and string recitals overlooking the gulf in Ravello',
    ],
    moodId: 'chase-the-coast',
  },
  {
    id: 'cappadocia',
    name: 'Cappadocia',
    country: 'Türkiye',
    regionLabel: 'Central Anatolia',
    category: 'Adventure',
    experience: 'Sunrise balloon experiences and unusual landscapes.',
    editorialLead: 'Rose-tinted valleys, carved stone dwellings, and silence at first light.',
    description:
      'Sculpted over millennia by wind and volcanic ash, Cappadocia feels otherworldly at daybreak as scores of balloons drift quietly over honeycombed canyons and fairy chimneys.',
    image:
      'https://images.unsplash.com/photo-1456846602846-65c937210b50?auto=format&fit=crop&w=1400&q=80',
    fallbackImage:
      'https://images.unsplash.com/photo-1687681188708-19ee3ce122fb?auto=format&fit=crop&w=1400&q=80',
    imageAlt:
      'Hot air balloons drifting above sculpted volcanic rock valleys and plateaus in Cappadocia at sunrise',
    objectPosition: 'center 18%',
    coordinates: '38.6431° N, 34.8289° E',
    bestSeason: 'April – June & Sept – Oct',
    idealPace: '3 – 5 atmospheric days',
    sensoryNote: 'Crisp Anatolian dawn air, warm clay dust, and spiced black tea.',
    highlights: [
      'First-light ascent above Rose Valley and the Love Valley ridges',
      'Exploring ancient subterranean rock-cut monasteries and frescoes',
      'Dusk horseback rides through ochre canyons as shadows lengthen',
    ],
    moodId: 'get-adventurous',
  },
  {
    id: 'ladakh',
    name: 'Ladakh',
    country: 'India',
    regionLabel: 'Trans-Himalayan Plateau',
    category: 'Adventure',
    experience: 'Himalayan landscapes and mountain exploration.',
    editorialLead: 'High-altitude passes, cobalt lakes, and monasteries perched in thin mountain air.',
    description:
      'Where arid copper ridges meet glaciers above 3,500 meters, Ladakh strips travel back to sky, wind, and scale—from Zanskar monoliths to whitewashed hilltop gompas.',
    image:
      'https://images.unsplash.com/photo-1784154060002-99f6c53547ad?auto=format&fit=crop&w=1400&q=80',
    fallbackImage:
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1400&q=80',
    imageAlt:
      'Dramatic rocky Himalayan peak rising above an arid high-altitude valley in Ladakh, India',
    objectPosition: 'center 42%',
    coordinates: '34.1526° N, 77.5771° E',
    bestSeason: 'June – September',
    idealPace: '7 – 10 high-altitude days',
    sensoryNote: 'Crisp alpine wind, juniper smoke, and butter-lamp stillness.',
    highlights: [
      'Crossing high mountain passes into the quiet valleys of Nubra and Zanskar',
      'Morning prayer chants overlooking the Indus River at Thiksey Monastery',
      'Stargazing beneath some of the clearest high-altitude night skies on earth',
    ],
    moodId: 'get-adventurous',
  },
];

export const EXPERIENCE_THEMES: ExperienceTheme[] = [
  {
    id: 'slow-down',
    index: '01',
    title: 'Slow Down',
    subtitle: 'Peaceful retreats and quiet moments.',
    description:
      'Mornings measured by sunlight on timber decks, unhurried tea rituals, and landscapes where silence does the talking.',
    categoryFilter: 'Nature',
    image:
      'https://images.unsplash.com/photo-1556751003-a249a53dc9b7?auto=format&fit=crop&w=1200&q=80',
    imageAlt:
      'Golden-hour wooden lakeside retreats nestled beneath lush trees beside calm reflective water',
    matchingDestinationIds: ['bali', 'kyoto'],
    accentNote: 'Restorative stays & calm water',
  },
  {
    id: 'get-adventurous',
    index: '02',
    title: 'Get Adventurous',
    subtitle: 'Mountains, trails and outdoor exploration.',
    description:
      'High passes, dawn ridge traverses, and vast horizons that remind you how big and untamed the world still feels.',
    categoryFilter: 'Adventure',
    image:
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80',
    imageAlt:
      'Emerald alpine lake and wooden boats beneath steep mountain peaks in crisp morning light',
    matchingDestinationIds: ['ladakh', 'cappadocia'],
    accentNote: 'High-altitude passes & ascents',
  },
  {
    id: 'find-culture',
    index: '03',
    title: 'Find Culture',
    subtitle: 'Traditions, architecture and local experiences.',
    description:
      'Living craftsmanship, neighborhood markets, sacred geometry, and stories passed down across generations of makers.',
    categoryFilter: 'Culture',
    image:
      'https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?auto=format&fit=crop&w=1200&q=80',
    imageAlt:
      'Snow-capped Mount Fuji framed by spring cherry blossom branches against a clear morning sky',
    matchingDestinationIds: ['kyoto'],
    accentNote: 'Living heritage & craft rituals',
  },
  {
    id: 'chase-the-coast',
    index: '04',
    title: 'Chase the Coast',
    subtitle: 'Oceans, beaches and coastal escapes.',
    description:
      'Cliffside footpaths, salt-warmed terraces, and long afternoons shaped by the rhythm of tide and twilight.',
    categoryFilter: 'Coastal',
    image:
      'https://images.unsplash.com/photo-1659395688635-80a02916c76e?auto=format&fit=crop&w=1200&q=80',
    imageAlt:
      'Aerial view of winding cliffside coastal road and clear turquoise sea coves',
    matchingDestinationIds: ['amalfi-coast', 'bali'],
    accentNote: 'Cliffside sea walks & coves',
  },
];

export const TRAVEL_STORIES: TravelStory[] = [
  {
    id: 'story-cappadocia',
    issue: 'DISPATCH 01 · ANATOLIA',
    title: 'A sunrise above the valleys of Cappadocia.',
    dek: 'In the blue hour before dawn, stone canyons hold their breath as dozens of silent flames illuminate the volcanic skyline.',
    location: 'Göreme & Rose Valley, Türkiye',
    readTime: '5 min read',
    author: 'Elena Vance',
    image:
      'https://images.unsplash.com/photo-1687681188708-19ee3ce122fb?auto=format&fit=crop&w=1400&q=80',
    imageAlt:
      'Hot air balloons drifting low across sculpted white volcanic valleys in Cappadocia at sunrise',
    pullQuote:
      '“At five hundred feet above the ridges, the only sound is the occasional sigh of a burner—and beneath you, a landscape sculpted before history kept records.”',
    paragraphs: [
      'You wake before the birds in Cappadocia. Stepping onto a cool stone terrace in Göreme while the sky is still indigo, the valley below looks carved from shadow and pale chalk.',
      'Within twenty minutes, the first amber glow catches the ridges of Red Valley. One by one, envelopes swell against the horizon until the sky holds a quiet constellation of rising color—never rushed, drifting strictly with the morning wind currents.',
      'Back on earth, the true magic of Central Anatolia unfolds on foot: narrow paths winding past pigeon-house cliffs, cool cave chapels, and long breakfasts of wild thyme honey and warm flatbread on sun-bleached rugs.',
    ],
    relatedDestinationId: 'cappadocia',
  },
  {
    id: 'story-kyoto',
    issue: 'DISPATCH 02 · KANSAI',
    title: 'Getting lost in the streets of Kyoto.',
    dek: 'Why putting away the map in Higashiyama reveals a slower, quieter rhythm of cedar latticework, mossy courtyards, and craft.',
    location: 'Higashiyama & Uji, Japan',
    readTime: '6 min read',
    author: 'Kenji Takahashi',
    image:
      'https://images.unsplash.com/photo-1777036137303-12b7926bc97a?auto=format&fit=crop&w=1400&q=80',
    imageAlt:
      'Quiet lantern-lit traditional Japanese street and wooden facades in historic Kyoto',
    pullQuote:
      '“Kyoto does not reward haste. Its finest courtyards sit three turns past the obvious thoroughfare, waiting behind a single cedar sliding door.”',
    paragraphs: [
      'Most travelers arrive in Kyoto with an itinerary packed to the quarter-hour. Yet the city gives its truest self to the wanderer who steps out at six in the morning with nowhere urgent to be.',
      'Along the stone-flagged lanes of Ninenzaka and quiet residential canals near Nanzen-ji, shutters lift slowly. Shopkeepers sweep water across granite thresholds; the scent of fresh hinoki shavings and roasted green tea drifts from corner workshops.',
      'By afternoon, crossing the river toward Uji slows time even further—shaded tatami rooms overlooking manicured moss gardens remind you that attention itself is the rarest luxury of travel.',
    ],
    relatedDestinationId: 'kyoto',
  },
  {
    id: 'story-himalayas',
    issue: 'DISPATCH 03 · HIMALAYA',
    title: 'Finding stillness in the Himalayas.',
    dek: 'Above three thousand meters, where mountain light turns copper and prayer flags trace the wind across Zanskar.',
    location: 'Zanskar & Leh, Ladakh',
    readTime: '7 min read',
    author: 'Aarav Mehta',
    image:
      'https://images.unsplash.com/photo-1784154058592-5c9d201c290a?auto=format&fit=crop&w=1400&q=80',
    imageAlt:
      'Towering sacred monolith peak standing in serene isolation across a high Himalayan valley in Ladakh',
    pullQuote:
      '“In Ladakh, distance is measured not in kilometers, but in light—how the sun turns bare slate from violet to burnished gold before noon.”',
    paragraphs: [
      'Climbing out of the river basin onto the Trans-Himalayan plateau teaches an immediate humility. The air thins, chatter drops away, and every ridge line stands sharp enough to feel close enough to touch.',
      'In the remote Lungnak Valley, villages cluster beside glacial streams like emerald brushstrokes against ochre rock. Hospitality arrives in the form of steaming salted butter tea and unhurried conversation beside warm stoves.',
      'As dusk settles over the high passes, stars emerge with astonishing clarity—a reminder that stepping far beyond familiar comforts often brings you closest to yourself.',
    ],
    relatedDestinationId: 'ladakh',
  },
];

export const CTA_IMAGE = {
  src: 'https://images.unsplash.com/photo-1585216658790-094546fa88e1?auto=format&fit=crop&w=1200&q=80',
  alt: 'Sunlit minimalist architectural courtyard and serene reflection pool framed by warm stone walls',
};
