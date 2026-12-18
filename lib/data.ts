/* ============================================================
   EDIT YOUR BUSINESS + PRODUCTS HERE. Everything on the site reads from this file.
   Product images: put files in public/images/ named <slug>-1.webp, <slug>-2.webp, <slug>-3.webp
   (.jpg / .png also work). Until a file exists, a line drawing and its file name are shown.
   ============================================================ */

export const SITE = {
  name: 'Arsha Export LLP',
  short: 'Arsha Export',
  tagline: 'Manufacturer & Exporter',
  url: 'https://arshaexport.com', // used for share previews; change if the site lives elsewhere
  whatsapp: '919212458059', // country code + number, digits only
  phone: '+91-9212458059',
  phone2: '+91-120-4758791',
  email: 'info@arshaexport.com',
  address: 'A-287, Sector-63, Transport Nagar, Noida-201307 (UP), India',
  hours: 'Mon–Sat, 10:00 am – 7:00 pm',
  mapsUrl: 'https://maps.google.com/?q=' + encodeURIComponent('A-287, Sector 63, Transport Nagar, Noida 201307, Uttar Pradesh, India'),
  gst: '', // e.g. 'GSTIN: 09ABCDE1234F1Z5'; hidden while empty
  social: { instagram: '', linkedin: '' }, // paste your profile links here; each shows once filled in
  announcements: [
    { text: 'Export enquiries welcome from importers worldwide.', cta: 'See export details', href: '/#export' },
    { text: 'Dealer and bulk pricing on every collection.', cta: 'Get a quote', href: '/#bulk' },
    { text: 'The festive collection is in store.', cta: 'Shop now', href: '/shop/festive/' },
  ],
};

export type Art = 'jhumar' | 'lamp' | 'sidelamp' | 'bulb' | 'pot' | 'vase' | 'diya' | 'plate' | 'table' | 'chair' | 'cabinet';

export const GROUPS = ['Lighting', 'Decor', 'Furniture'] as const;
export type Group = (typeof GROUPS)[number];
/** Which figure stands in for each kind of product. Kept here, not in the client Hairline file, so server components can read it. */
export const FIGURE: Record<Art, string> = {
  jhumar: 'jhumar', lamp: 'lamp', sidelamp: 'sidelamp', bulb: 'jhalar', pot: 'pots', vase: 'clay', diya: 'festive', plate: 'ceramics',
  table: 'tables', chair: 'chairs', cabinet: 'furniture',
};

export type Category = { slug: string; name: string; group: Group; art: Art; line: string };

/** Are we open at time d? Keep in step with SITE.hours: Mon–Sat, 10:00–19:00 India time (UTC+5:30). */
export const openNow = (d = new Date()) => {
  const ist = new Date(d.getTime() + 330 * 60_000), m = ist.getUTCHours() * 60 + ist.getUTCMinutes(), day = ist.getUTCDay();
  return day >= 1 && day <= 6 && m >= 600 && m < 1140;
};

/** Export markets shown on the home page. tz is the IANA time zone used to show our workshop hours in local time. */
export const MARKETS = [
  { code: 'US', name: 'United States', native: 'United States', hello: 'Hello', lang: 'en', tz: 'America/New_York' },
  { code: 'UK', name: 'United Kingdom', native: 'United Kingdom', hello: 'Hello', lang: 'en', tz: 'Europe/London' },
  { code: 'FR', name: 'France', native: 'France', hello: 'Bonjour', lang: 'fr', tz: 'Europe/Paris' },
  { code: 'DE', name: 'Germany', native: 'Deutschland', hello: 'Hallo', lang: 'de', tz: 'Europe/Berlin' },
  { code: 'AE', name: 'United Arab Emirates', native: 'الإمارات', hello: 'مرحبا', lang: 'ar', tz: 'Asia/Dubai' },
  { code: 'SA', name: 'Saudi Arabia', native: 'السعودية', hello: 'أهلاً', lang: 'ar', tz: 'Asia/Riyadh' },
  { code: 'IR', name: 'Iran', native: 'ایران', hello: 'سلام', lang: 'fa', tz: 'Asia/Tehran' },
];
export const isRtl = (lang: string) => lang === 'ar' || lang === 'fa';

/** Workshop hours (keep in step with SITE.hours) shown in another time zone, e.g. "08:30–17:30". tz omitted = the visitor's own. */
export const hoursIn = (tz?: string, d = new Date()) => {
  const ist = new Date(d.getTime() + 330 * 60_000); // today's date in India
  const [y, m, day] = [ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate()];
  // 10:00 and 19:00 India time are 04:30 and 13:30 UTC
  const f = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: tz });
  return `${f.format(Date.UTC(y, m, day, 4, 30))}–${f.format(Date.UTC(y, m, day, 13, 30))}`;
};

/** A tel: link for a phone number as written. */
export const tel = (p: string) => `tel:${p.replace(/[^\d+]/g, '')}`;

export const CATEGORIES: Category[] = [
  { slug: 'jhumars', name: 'Jhumars', group: 'Lighting', art: 'jhumar', line: 'Crystal, brass and modern chandeliers.' },
  { slug: 'lamps', name: 'Lamps', group: 'Lighting', art: 'lamp', line: 'Table and floor lamps for every corner.' },
  { slug: 'side-lamps', name: 'Side Lamps', group: 'Lighting', art: 'sidelamp', line: 'Bedside lamps and wall sconces.' },
  { slug: 'jhalar-lights', name: 'Jhalar Lights', group: 'Lighting', art: 'bulb', line: 'Fringe and festive string lights.' },
  { slug: 'table-pots', name: 'Table Pots', group: 'Decor', art: 'pot', line: 'Ceramic and metal planters.' },
  { slug: 'clay-decor', name: 'Clay Decor', group: 'Decor', art: 'vase', line: 'Handmade terracotta vases and diyas.' },
  { slug: 'ceramics', name: 'Ceramics', group: 'Decor', art: 'plate', line: 'Glazed pots, decorative plates, vases and bowls.' },
  { slug: 'tables', name: 'Tables', group: 'Furniture', art: 'table', line: 'Dining, coffee and side tables in solid wood.' },
  { slug: 'chairs', name: 'Chairs', group: 'Furniture', art: 'chair', line: 'Rocking, dining and accent chairs.' },
  { slug: 'accent-furniture', name: 'Accent Furniture', group: 'Furniture', art: 'cabinet', line: 'Sideboards, consoles, shelves and stools.' },
];
/** "festive" is a collection built from the "Festive" badge, not a category of its own. */
export const FESTIVE: Category = { slug: 'festive', name: 'Festive Collection', group: 'Decor', art: 'diya', line: 'Diwali, wedding and celebration picks.' };
export const allCollections = [...CATEGORIES, FESTIVE];

export type Finish = { name: string; hex: string };
export type Product = {
  slug: string;
  category: string;
  name: string;
  tagline: string;
  material: string;
  finishes: Finish[];
  sizes: string[];
  price: number | null; // ₹, or null for "Price on request"
  badges: ('New' | 'Bestseller' | 'Festive')[];
  description: string;
  specs: Record<string, string>;
  rooms: Room[];
};

export type Room = 'Living room' | 'Dining room' | 'Bedroom' | 'Pooja room' | 'Balcony' | 'Events';
export const ROOMS: { name: Room; line: string; art: Art }[] = [
  { name: 'Living room', line: 'A statement jhumar, warm lamps and planters that make the room.', art: 'jhumar' },
  { name: 'Dining room', line: 'An extending table, cane chairs and a sideboard set for long family dinners.', art: 'table' },
  { name: 'Bedroom', line: 'Soft side lamps and quiet clay accents for slow evenings.', art: 'sidelamp' },
  { name: 'Pooja room', line: 'Brass, diyas and handmade clay for a calm, bright mandir.', art: 'diya' },
  { name: 'Balcony', line: 'Jhalar lights, hanging bells and pots that love the outdoors.', art: 'pot' },
  { name: 'Events', line: 'Jhumars and jhalar lights in quantity for weddings and venues.', art: 'bulb' },
];

const GOLD = { name: 'Gold', hex: '#C8A15A' };
const BRASS = { name: 'Antique brass', hex: '#8B6A35' };
const CHROME = { name: 'Chrome', hex: '#C9CCD1' };
const BLACK = { name: 'Matte black', hex: '#2B2B2B' };
const IVORY = { name: 'Ivory', hex: '#EFE6D6' };
const TERRA = { name: 'Terracotta', hex: '#B5643C' };
const BLUE = { name: 'Blue pottery', hex: '#2F5D9E' };
const WHITE = { name: 'Glossy white', hex: '#F7F7F5' };
const WARM = { name: 'Warm white', hex: '#FFE2A8' };
const WALNUT = { name: 'Walnut', hex: '#5C3D2E' };
const TEAK = { name: 'Teak', hex: '#9A6A3F' };
const NATURAL = { name: 'Natural mango', hex: '#C9A27A' };
const MULTI = { name: 'Multicolour', hex: 'conic-gradient(#ff5a5a,#ffd84d,#5ad06a,#4da3ff,#c56bff,#ff5a5a)' };

/* SAMPLE PRODUCTS — replace with your real catalogue. */
export const PRODUCTS: Product[] = [
  { slug: 'crystal-tier-jhumar', category: 'jhumars', name: 'Crystal Tier Jhumar', tagline: 'Three tiers of cut crystal.', material: 'Crystal & brass', finishes: [GOLD, CHROME], sizes: ['18 in', '24 in', '30 in'], price: null, badges: ['Bestseller', 'Festive'], description: 'Hand-hung cut-crystal drops on a polished frame. Throws sparkle across the whole ceiling when lit.', specs: { Bulbs: '9 × E14 (not included)', Drop: 'Adjustable chain up to 36 in', Assembly: 'Ceiling hook mount, wiring guide included' }, rooms: ['Living room', 'Events'] },
  { slug: 'brass-lantern-jhumar', category: 'jhumars', name: 'Brass Lantern Jhumar', tagline: 'Hand-finished brass, candle bulbs.', material: 'Brass', finishes: [BRASS, GOLD], sizes: ['16 in', '22 in'], price: null, badges: ['New'], description: 'A classic lantern silhouette in solid brass with candle-style bulb holders.', specs: { Bulbs: '6 × E14 candle', Drop: 'Chain up to 30 in', Assembly: 'Ceiling hook mount' }, rooms: ['Living room', 'Pooja room'] },
  { slug: 'modern-ring-jhumar', category: 'jhumars', name: 'Modern Ring Jhumar', tagline: 'Clean LED rings, dimmable.', material: 'Aluminium & acrylic', finishes: [GOLD, BLACK, CHROME], sizes: ['24 in', '32 in', '40 in'], price: null, badges: [], description: 'Stacked LED rings for contemporary living and dining rooms. Built-in warm LED.', specs: { Light: 'Integrated LED, 3000K', Dimming: 'Remote included', Assembly: 'Suspension cables, adjustable' }, rooms: ['Living room'] },
  { slug: 'mughal-glass-jhumar', category: 'jhumars', name: 'Mughal Glass Jhumar', tagline: 'Coloured glass, classic detail.', material: 'Glass & brass', finishes: [BRASS], sizes: ['20 in', '26 in'], price: null, badges: ['Festive'], description: 'Coloured glass panels in a brass frame inspired by old haveli lamps.', specs: { Bulbs: '5 × E27', Drop: 'Chain up to 30 in', Assembly: 'Ceiling hook mount' }, rooms: ['Living room', 'Events'] },

  { slug: 'linen-drum-table-lamp', category: 'lamps', name: 'Linen Drum Table Lamp', tagline: 'Turned wood, soft linen.', material: 'Wood & linen', finishes: [IVORY, BLACK], sizes: ['18 in', '24 in'], price: null, badges: ['Bestseller'], description: 'A turned wooden base under a soft linen drum. Warm, even light for living rooms.', specs: { Bulb: '1 × E27 (not included)', Switch: 'Inline cord switch', Cord: '1.8 m' }, rooms: ['Living room', 'Bedroom'] },
  { slug: 'brass-arc-floor-lamp', category: 'lamps', name: 'Brass Arc Floor Lamp', tagline: 'Reaches over the sofa.', material: 'Brass & marble', finishes: [GOLD, BLACK], sizes: ['64 in'], price: null, badges: ['New'], description: 'A tall arc on a weighted marble base, made to light a reading chair or sofa.', specs: { Bulb: '1 × E27', Switch: 'Foot switch', Base: 'Marble, 12 kg' }, rooms: ['Living room'] },
  { slug: 'ceramic-gourd-lamp', category: 'lamps', name: 'Ceramic Gourd Lamp', tagline: 'Glazed by hand.', material: 'Ceramic & fabric', finishes: [TERRA, IVORY], sizes: ['20 in'], price: null, badges: [], description: 'A rounded gourd-shaped ceramic base with a pleated fabric shade.', specs: { Bulb: '1 × E27', Switch: 'Rotary', Cord: '1.5 m' }, rooms: ['Living room', 'Bedroom'] },
  { slug: 'rattan-tripod-lamp', category: 'lamps', name: 'Rattan Tripod Lamp', tagline: 'Woven shade, wooden legs.', material: 'Rattan & wood', finishes: [IVORY], sizes: ['58 in'], price: null, badges: [], description: 'A woven rattan shade on a three-leg teak stand. Casts a soft patterned glow.', specs: { Bulb: '1 × E27', Switch: 'Inline cord switch', Legs: 'Teak, foldable' }, rooms: ['Living room', 'Balcony'] },

  { slug: 'mini-mushroom-lamp', category: 'side-lamps', name: 'Mini Mushroom Lamp', tagline: 'Small lamp, big glow.', material: 'Metal', finishes: [IVORY, BLACK, TERRA], sizes: ['12 in'], price: null, badges: ['Bestseller'], description: 'A compact domed lamp for bedsides and desks.', specs: { Bulb: 'Integrated LED', Switch: 'Touch dimmer', Cord: 'USB-C' }, rooms: ['Bedroom'] },
  { slug: 'terracotta-side-lamp', category: 'side-lamps', name: 'Terracotta Side Lamp', tagline: 'Handmade clay base.', material: 'Terracotta & cotton', finishes: [TERRA], sizes: ['16 in'], price: null, badges: ['New'], description: 'A wheel-thrown clay base with a cotton shade.', specs: { Bulb: '1 × E14', Switch: 'Inline', Cord: '1.5 m' }, rooms: ['Bedroom', 'Living room'] },
  { slug: 'brass-wall-sconce', category: 'side-lamps', name: 'Brass Wall Sconce', tagline: 'For bedsides and passages.', material: 'Brass & glass', finishes: [GOLD, BRASS], sizes: ['10 in'], price: null, badges: [], description: 'A wall-mounted light with a frosted glass globe.', specs: { Bulb: '1 × E14', Mount: 'Wall plate, hardwired', Glass: 'Frosted' }, rooms: ['Bedroom', 'Pooja room'] },
  { slug: 'marble-base-lamp', category: 'side-lamps', name: 'Marble Base Lamp', tagline: 'Heavy base, soft light.', material: 'Marble & linen', finishes: [IVORY, BLACK], sizes: ['18 in'], price: null, badges: [], description: 'A solid marble base with a tapered linen shade.', specs: { Bulb: '1 × E27', Switch: 'Rotary', Base: 'Marble' }, rooms: ['Bedroom', 'Living room'] },

  { slug: 'golden-fringe-jhalar', category: 'jhalar-lights', name: 'Golden Fringe Jhalar', tagline: 'A curtain of warm drops.', material: 'Copper wire LED', finishes: [WARM], sizes: ['3 m', '6 m'], price: null, badges: ['Bestseller', 'Festive'], description: 'Fine copper-wire strands of warm-white drops for doors, windows and balconies.', specs: { Power: 'Plug-in adapter', Modes: '8 modes + memory', Outdoor: 'Splash-proof' }, rooms: ['Balcony', 'Events'] },
  { slug: 'multicolour-jhalar', category: 'jhalar-lights', name: 'Multicolour Jhalar', tagline: 'The classic festive string.', material: 'PVC LED', finishes: [MULTI, WARM], sizes: ['5 m', '10 m'], price: null, badges: ['Festive'], description: 'Bright multicolour festive lights with chase and twinkle modes.', specs: { Power: 'Plug-in', Modes: '8 modes', Connectable: 'Up to 5 sets' }, rooms: ['Balcony', 'Events'] },
  { slug: 'star-curtain-lights', category: 'jhalar-lights', name: 'Star Curtain Lights', tagline: 'Hanging stars for windows.', material: 'Copper wire LED', finishes: [WARM], sizes: ['2.5 m'], price: null, badges: ['New', 'Festive'], description: 'Strands of small stars that hang like a curtain. Lovely behind sheer drapes.', specs: { Power: 'USB + remote', Modes: '8 modes', Strands: '12' }, rooms: ['Bedroom', 'Events'] },
  { slug: 'pearl-drop-jhalar', category: 'jhalar-lights', name: 'Pearl Drop Jhalar', tagline: 'Drops that catch the light.', material: 'Acrylic LED', finishes: [WARM], sizes: ['4 m'], price: null, badges: ['Festive'], description: 'Pearl-style acrylic drops that sparkle even when switched off.', specs: { Power: 'Plug-in', Modes: 'Steady + twinkle', Outdoor: 'Indoor only' }, rooms: ['Events', 'Living room'] },

  { slug: 'ribbed-ceramic-pot', category: 'table-pots', name: 'Ribbed Ceramic Pot', tagline: 'Matte ribs, desk size.', material: 'Ceramic', finishes: [IVORY, TERRA, BLACK], sizes: ['6 in', '8 in', '10 in'], price: null, badges: ['Bestseller'], description: 'A matte ribbed planter for desks and side tables. Drainage hole and saucer.', specs: { Drainage: 'Yes, with saucer', Finish: 'Matte glaze', Care: 'Wipe clean' }, rooms: ['Living room', 'Bedroom'] },
  { slug: 'hammered-brass-planter', category: 'table-pots', name: 'Hammered Brass Planter', tagline: 'Hand-hammered shine.', material: 'Brass', finishes: [GOLD, BRASS], sizes: ['8 in', '12 in'], price: null, badges: ['Festive'], description: 'Hand-hammered brass with a warm shine. Use with a plastic inner pot.', specs: { Drainage: 'No (use inner pot)', Finish: 'Lacquered', Care: 'Dry cloth' }, rooms: ['Living room', 'Pooja room'] },
  { slug: 'speckled-stoneware-pot', category: 'table-pots', name: 'Speckled Stoneware Pot', tagline: 'Glazed, speckled, sturdy.', material: 'Stoneware', finishes: [IVORY], sizes: ['5 in', '7 in'], price: null, badges: ['New'], description: 'Speckled stoneware with a glossy glaze. Small enough for windowsills.', specs: { Drainage: 'Yes', Finish: 'Gloss glaze', Care: 'Wipe clean' }, rooms: ['Bedroom', 'Balcony'] },
  { slug: 'black-metal-stand-pot', category: 'table-pots', name: 'Black Metal Stand Pot', tagline: 'Planter on a slim stand.', material: 'Iron', finishes: [BLACK, GOLD], sizes: ['24 in', '30 in'], price: null, badges: [], description: 'A powder-coated planter raised on a slim stand for floor corners.', specs: { Drainage: 'Removable tray', Finish: 'Powder coat', Outdoor: 'Covered areas' }, rooms: ['Living room', 'Balcony'] },

  { slug: 'hand-painted-diya-set', category: 'clay-decor', name: 'Hand-painted Diya Set', tagline: 'Set of 12, painted by hand.', material: 'Terracotta', finishes: [TERRA], sizes: ['Set of 12', 'Set of 24'], price: null, badges: ['Bestseller', 'Festive'], description: 'Painted clay diyas for Diwali, pooja and table settings.', specs: { Pieces: '12 or 24', Use: 'Oil or wax', Care: 'Hand wash' }, rooms: ['Pooja room', 'Events'] },
  { slug: 'terracotta-floor-vase', category: 'clay-decor', name: 'Terracotta Floor Vase', tagline: 'Wheel-thrown, carved bands.', material: 'Terracotta', finishes: [TERRA], sizes: ['18 in', '24 in'], price: null, badges: ['New'], description: 'A tall wheel-thrown vase with carved bands. For dried stems and pampas.', specs: { Water: 'Not watertight', Finish: 'Natural clay', Care: 'Dry dust' }, rooms: ['Living room'] },
  { slug: 'clay-urli-bowl', category: 'clay-decor', name: 'Clay Urli Bowl', tagline: 'Float flowers and candles.', material: 'Terracotta', finishes: [TERRA, IVORY], sizes: ['12 in', '16 in'], price: null, badges: ['Festive'], description: 'A wide shallow bowl for floating flowers and tea lights at the entrance.', specs: { Water: 'Glazed inside', Finish: 'Hand-painted rim', Care: 'Hand wash' }, rooms: ['Living room', 'Pooja room', 'Events'] },
  { slug: 'clay-wall-bells', category: 'clay-decor', name: 'Clay Wall Bells', tagline: 'Set of 5 hanging bells.', material: 'Terracotta', finishes: [TERRA], sizes: ['Set of 5'], price: null, badges: [], description: 'Hanging clay bells with a soft chime for balconies and entrances.', specs: { Pieces: '5', Hanging: 'Jute rope', Outdoor: 'Covered areas' }, rooms: ['Balcony'] },

  { slug: 'blue-pottery-wall-plate', category: 'ceramics', name: 'Blue Pottery Wall Plate', tagline: 'Hand-painted, ready to hang.', material: 'Ceramic', finishes: [BLUE, WHITE], sizes: ['8 in', '10 in', '12 in'], price: null, badges: ['Bestseller'], description: 'A hand-painted decorative plate with a floral border. Comes with a wall hook on the back.', specs: { Hanging: 'Wall hook included', Finish: 'Gloss glaze', Care: 'Dry dust, not for food' }, rooms: ['Living room'] },
  { slug: 'decor-plate-set', category: 'ceramics', name: 'Decor Plate Set', tagline: 'Set of 3 for a wall cluster.', material: 'Ceramic', finishes: [BLUE, IVORY], sizes: ['Set of 3', 'Set of 5'], price: null, badges: ['New'], description: 'Matching decorative plates in three sizes, made to hang together as one wall piece.', specs: { Pieces: '3 or 5', Hanging: 'Hooks included', Care: 'Dry dust' }, rooms: ['Living room', 'Events'] },
  { slug: 'glazed-ceramic-planter', category: 'ceramics', name: 'Glazed Ceramic Planter', tagline: 'Deep glaze, drainage hole.', material: 'Ceramic', finishes: [BLUE, WHITE, BLACK], sizes: ['6 in', '8 in', '10 in'], price: null, badges: [], description: 'A glossy glazed pot for indoor plants, with a drainage hole and matching saucer.', specs: { Drainage: 'Yes, with saucer', Finish: 'Gloss glaze', Care: 'Wipe clean' }, rooms: ['Living room', 'Balcony'] },
  { slug: 'ceramic-bud-vase', category: 'ceramics', name: 'Ceramic Bud Vase', tagline: 'Slim neck, single stems.', material: 'Ceramic', finishes: [WHITE, IVORY, BLUE], sizes: ['6 in', '9 in'], price: null, badges: ['New'], description: 'A slim-necked vase for one or two stems. Watertight glaze inside.', specs: { Water: 'Watertight', Finish: 'Satin glaze', Care: 'Hand wash' }, rooms: ['Bedroom', 'Living room'] },
  { slug: 'painted-ceramic-bowl', category: 'ceramics', name: 'Painted Ceramic Bowl', tagline: 'For the centre table.', material: 'Ceramic', finishes: [BLUE, WHITE], sizes: ['10 in', '14 in'], price: null, badges: ['Festive'], description: 'A wide decorative bowl, hand-painted inside. Holds potpourri, fruit or floating flowers.', specs: { Use: 'Decor or dry food', Finish: 'Gloss glaze', Care: 'Hand wash' }, rooms: ['Dining room', 'Living room', 'Pooja room'] },
  { slug: 'ceramic-elephant-figurine', category: 'ceramics', name: 'Ceramic Elephant Figurine', tagline: 'A pair for the entrance.', material: 'Ceramic', finishes: [WHITE, BLUE, GOLD], sizes: ['6 in', '10 in'], price: null, badges: [], description: 'Glazed elephants with painted detail, sold as a pair for shelves and entrances.', specs: { Pieces: 'Pair', Finish: 'Gloss glaze, gold accents', Care: 'Dry dust' }, rooms: ['Living room', 'Pooja room'] },
  { slug: 'sheesham-extending-dining-table', category: 'tables', name: 'Sheesham Extending Dining Table', tagline: 'Seats four, opens to eight.', material: 'Solid sheesham wood', finishes: [WALNUT, TEAK], sizes: ['4–6 seater', '6–8 seater'], price: null, badges: ['Bestseller'], description: 'A solid-wood dining table with turned legs and a carved apron. Two hidden leaves pull out to seat up to eight.', specs: { Top: '1.2 in solid wood, bevelled edge', Extension: '2 leaves, stored under the top', Assembly: 'Legs bolt on, tools included' }, rooms: ['Dining room', 'Living room', 'Events'] },
  { slug: 'mango-wood-coffee-table', category: 'tables', name: 'Mango Wood Coffee Table', tagline: 'Low, round, hand-planed.', material: 'Mango wood', finishes: [NATURAL, WALNUT], sizes: ['30 in', '36 in'], price: null, badges: ['New'], description: 'A round coffee table with a lower shelf for books and trays. Hand-planed top, oiled finish.', specs: { Height: '16 in', Shelf: 'Lower shelf', Finish: 'Natural oil' }, rooms: ['Living room'] },
  { slug: 'brass-inlay-side-table', category: 'tables', name: 'Brass Inlay Side Table', tagline: 'Brass inlay on a wood top.', material: 'Wood & brass', finishes: [WALNUT, BLACK], sizes: ['16 in', '20 in'], price: null, badges: ['Festive'], description: 'A small side table with hand-set brass inlay on the top. Sized for a lamp beside the sofa or bed.', specs: { Height: '22 in', Inlay: 'Hand-set brass', Care: 'Dry dust, wax yearly' }, rooms: ['Living room', 'Bedroom'] },
  { slug: 'spindle-rocking-chair', category: 'chairs', name: 'Spindle Rocking Chair', tagline: 'Turned spindles, a soft cushion.', material: 'Solid sheesham wood', finishes: [WALNUT, TEAK], sizes: ['Standard'], price: null, badges: ['Bestseller'], description: 'A classic rocking chair with a spindle back, turned arms and a tufted seat cushion. Rocks smoothly on curved runners.', specs: { Seat: 'Tufted cotton cushion', Height: '42 in', Assembly: 'Fully assembled' }, rooms: ['Living room', 'Bedroom', 'Balcony'] },
  { slug: 'cane-dining-chair', category: 'chairs', name: 'Cane Dining Chair', tagline: 'Hand-woven cane back.', material: 'Wood & natural cane', finishes: [NATURAL, WALNUT, BLACK], sizes: ['Set of 2', 'Set of 4'], price: null, badges: ['New'], description: 'A light dining chair with a hand-woven cane back and a padded seat. Pairs with our dining tables.', specs: { Seat: 'Padded, removable cover', Height: '34 in', Assembly: 'Fully assembled' }, rooms: ['Dining room', 'Living room', 'Events'] },
  { slug: 'carved-accent-armchair', category: 'chairs', name: 'Carved Accent Armchair', tagline: 'Carved frame, upholstered seat.', material: 'Wood & cotton velvet', finishes: [TEAK, GOLD], sizes: ['Standard'], price: null, badges: ['Festive'], description: 'A hand-carved armchair with an upholstered seat and back. A statement piece for a corner or an entrance.', specs: { Fabric: 'Cotton velvet, colour on request', Height: '38 in', Assembly: 'Fully assembled' }, rooms: ['Living room', 'Bedroom'] },
  { slug: 'three-drawer-sideboard', category: 'accent-furniture', name: 'Three-Drawer Sideboard', tagline: 'Three drawers, two cupboards.', material: 'Solid sheesham wood', finishes: [WALNUT, TEAK, NATURAL], sizes: ['48 in', '60 in'], price: null, badges: ['Bestseller'], description: 'A sideboard with three drawers, two panelled cupboards with a shelf inside, and tapered legs. Holds crockery, linen and bar things.', specs: { Drawers: '3, on wooden runners', Cupboards: '2, one shelf each', Assembly: 'Legs screw on' }, rooms: ['Dining room', 'Living room'] },
  { slug: 'carved-console-table', category: 'accent-furniture', name: 'Carved Console Table', tagline: 'For the entrance wall.', material: 'Mango wood', finishes: [WALNUT, NATURAL], sizes: ['36 in', '48 in'], price: null, badges: ['New'], description: 'A slim console with a carved front and one drawer, made for entrances and hallways.', specs: { Depth: '14 in', Drawer: '1', Finish: 'Hand-rubbed wax' }, rooms: ['Living room', 'Pooja room'] },
  { slug: 'wooden-bookshelf', category: 'accent-furniture', name: 'Wooden Bookshelf', tagline: 'Five open shelves.', material: 'Sheesham wood', finishes: [WALNUT, TEAK], sizes: ['5 ft', '6 ft'], price: null, badges: [], description: 'An open bookshelf with five shelves for books, plants and our décor pieces.', specs: { Shelves: '5, fixed', Load: '15 kg a shelf', Assembly: 'Wall anchor included' }, rooms: ['Living room', 'Bedroom'] },
  { slug: 'brass-top-stool', category: 'accent-furniture', name: 'Brass Top Stool', tagline: 'A stool or a side table.', material: 'Wood & brass sheet', finishes: [BRASS, BLACK], sizes: ['16 in', '18 in'], price: null, badges: ['Festive'], description: 'A turned wooden stool with an embossed brass top. Use it as a seat, a plant stand or a side table.', specs: { Height: '18 in', Top: 'Embossed brass sheet', Care: 'Dry dust' }, rooms: ['Living room', 'Pooja room'] },
];

export const categoryOf = (p: Product) => CATEGORIES.find(c => c.slug === p.category)!;
export const productsIn = (slug: string) => (slug === 'festive' ? PRODUCTS.filter(p => p.badges.includes('Festive')) : PRODUCTS.filter(p => p.category === slug));
export const imagesOf = (p: Product) => [1, 2, 3].map(i => `${p.slug}-${i}`);
/** "18 in" → "18 in · 46 cm" for buyers who think in metric; other sizes stay as written. */
export const metric = (s: string) => {
  const m = s.match(/^(\d+(?:\.\d+)?) in$/);
  return m ? `${s.replace(" ", "\u00a0")} · ${Math.round(Number(m[1]) * 2.54)}\u00a0cm` : s; // nbsp keeps "61 cm" on one line
};
export const priceLabel = (p: Product) => (p.price == null ? 'Price on request' : '₹' + p.price.toLocaleString('en-IN'));
export const wa = (text = 'Hi, I would like to know more about your products.') => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

/* REPLACE with your real figures. */
// shortcut: these figures are placeholders, so the section stays hidden until they are confirmed
export const SHOW_STATS = false;
export const STATS = [
  { value: '15+', label: 'Years in business' },
  { value: '2,500+', label: 'Designs in store' },
  { value: '40+', label: 'Cities supplied' },
  { value: '24 h', label: 'Typical quote reply' },
];

/* REPLACE with real customer reviews. */
export const REVIEWS = [1, 2, 3, 4, 5, 6].map(i => ({
  quote: 'Add a real customer review here: what they bought and how it looks in their home.',
  name: 'Customer name',
  place: 'City',
  image: `review-${i}`,
}));

/* EDIT these answers to match your policies. */
export const FAQ = [
  { q: 'Do you sell wholesale to shops and decorators?', a: 'Yes. Send us your list on WhatsApp or use the bulk quote form, and we will share dealer pricing for your quantities.' },
  { q: 'Do you export outside India?', a: 'Yes. Export enquiries are welcome from importers worldwide. Send us your product list, quantities and destination country on WhatsApp or email, and we reply with export pricing and delivery details.' },
  { q: 'Do you deliver outside the city?', a: 'Yes, we pack glass, crystal and clay for safe transport and ship across India. Delivery time and charges depend on your city and order size.' },
  { q: 'Can I see a product before buying?', a: 'Visit the showroom, or ask on WhatsApp for a live video call and we will show you the piece switched on.' },
  { q: 'Do you install jhumars?', a: 'We can arrange installation in and around the city. Ask when you order and we will confirm the charge.' },
  { q: 'Can you supply lights for weddings and events?', a: 'Yes. Tell us the venue size and event date in the bulk quote form and we will suggest quantities.' },
];
