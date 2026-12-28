/* ============================================================
   EDIT YOUR BUSINESS + PRODUCTS HERE. Everything on the site reads from this file
   and from client-products.ts (furniture, ceramic, mirrors, vases, wall décor).
   Product images: put files in public/images/ named <slug>-1.webp, <slug>-2.webp, <slug>-3.webp
   (.jpg / .png also work). Until a file exists, a line drawing and its file name are shown.
   ============================================================ */

import { CLIENT_PRODUCTS } from './client-products';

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
    { text: 'Export enquiries welcome from importers worldwide.', cta: 'See export details', href: '/trade/' },
    { text: 'Dealer and bulk pricing on every collection.', cta: 'Get a quote', href: '/trade/#quote' },
  ],
};


export const GROUPS = ['Home Décor', 'Garden Décor'] as const;
export type Group = (typeof GROUPS)[number];
/** The line figures (public/hairline): the first ten have a file each, the rest are together in set.js. */
export type Art = 'jhumar' | 'lamp' | 'sidelamp' | 'pots' | 'clay' | 'ceramics' | 'tables' | 'chairs' | 'furniture' | 'jhalar'
  | 'pendant' | 'torchiere' | 'tripod' | 'lantern' | 'shade' | 'mug' | 'mirror' | 'knob' | 'handle'
  | 'rainchain' | 'birdbath' | 'feeder' | 'hook' | 'switchplate' | 'troughplanter' | 'bowlplanter'
  | 'list' | 'video' | 'tag' | 'parcel' | 'globe' | 'pin' | 'letter' | 'clock';

/** section: a heading that groups collections in the menus (e.g. Lighting Collection). types: the kinds of piece in a collection (e.g. Floor Lamp); each product names one, and collection pages filter by them. */
export type Category = { slug: string; name: string; group: Group; art: Art; section?: string; types?: string[]; line: string };

/** Are we open at time d? Keep in step with SITE.hours: Mon–Sat, 10:00–19:00 India time (UTC+5:30). */
export const openNow = (d = new Date()) => {
  const ist = new Date(d.getTime() + 330 * 60_000), m = ist.getUTCHours() * 60 + ist.getUTCMinutes(), day = ist.getUTCDay();
  return day >= 1 && day <= 6 && m >= 600 && m < 1140;
};

/** Minutes until we open; 0 while open. */
export const opensIn = (d = new Date()) => {
  let n = 0;
  while (!openNow(new Date(d.getTime() + n * 60_000))) n++;
  return n;
};

/** Export markets shown on the home page. at: longitude and latitude of its main trading city, for the map. tz is the IANA time zone used to show our workshop hours in local time. */
export const MARKETS: { code: string; name: string; native: string; lang: string; tz: string; at: [lon: number, lat: number] }[] = [
  { code: 'US', name: 'United States', native: 'United States', lang: 'en', tz: 'America/New_York', at: [-74, 40.7] },
  { code: 'UK', name: 'United Kingdom', native: 'United Kingdom', lang: 'en', tz: 'Europe/London', at: [-0.1, 51.5] },
  { code: 'FR', name: 'France', native: 'France', lang: 'fr', tz: 'Europe/Paris', at: [2.35, 48.9] },
  { code: 'DE', name: 'Germany', native: 'Deutschland', lang: 'de', tz: 'Europe/Berlin', at: [13.4, 52.5] },
  { code: 'AE', name: 'United Arab Emirates', native: 'الإمارات', lang: 'ar', tz: 'Asia/Dubai', at: [55.3, 25.2] },
  { code: 'SA', name: 'Saudi Arabia', native: 'السعودية', lang: 'ar', tz: 'Asia/Riyadh', at: [46.7, 24.7] },
  { code: 'IR', name: 'Iran', native: 'ایران', lang: 'fa', tz: 'Asia/Tehran', at: [51.4, 35.7] },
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
  // Home Décor: lighting collection
  { slug: 'metal-lighting', name: 'Lighting in Metal', group: 'Home Décor', section: 'Lighting Collection', art: 'pendant', types: ['Table / Bedside Lamp', 'Floor Lamp', 'Pendant / Chandelier', 'Wall Lamp'], line: 'Table and bedside lamps, floor lamps, pendants, chandeliers and wall lamps.' },
  { slug: 'terracotta-lighting', name: 'Lighting in Terracotta', group: 'Home Décor', section: 'Lighting Collection', art: 'jhumar', types: ['Table / Bedside Lamp', 'Pendant / Chandelier'], line: 'Table and bedside lamps, pendants and chandeliers.' },
  { slug: 'ceramic-lamps', name: 'Lighting in Ceramic', group: 'Home Décor', section: 'Lighting Collection', art: 'lamp', types: ['Table / Bedside Lamp', 'Pendant / Chandelier'], line: 'Table and bedside lamps, pendants and chandeliers.' },
  { slug: 'alabaster-lamps', name: 'Alabaster Lamps', group: 'Home Décor', section: 'Lighting Collection', art: 'torchiere', types: ['Table / Bedside Lamp', 'Floor Lamp', 'Pendant / Chandelier', 'Wall Lamp'], line: 'Table and bedside lamps, floor lamps, pendants, chandeliers and wall lamps.' },
  { slug: 'wood-lighting', name: 'Lighting in Wood', group: 'Home Décor', section: 'Lighting Collection', art: 'tripod', types: ['Table / Bedside Lamp', 'Floor Lamp'], line: 'Table and bedside lamps, and floor lamps.' },
  { slug: 'soft-lighting', name: 'Soft Lighting', group: 'Home Décor', section: 'Lighting Collection', art: 'lantern', types: ['Table / Bedside Lamp', 'Pendant', 'Wall Lamp'], line: 'Table and bedside lamps, pendants and wall lamps.' },
  { slug: 'lamp-shades', name: 'Lamp Shades', group: 'Home Décor', section: 'Lighting Collection', art: 'shade', types: ['Raffia Lamp Shade', 'Natural Fabric Lamp Shade', 'Digital Print Lamp Shade', 'Foiled Lamp Shade', 'Soft Shade'], line: 'Raffia, natural fabric, digital print, foiled and soft shades.' },
  // Home Décor: the rest
  { slug: 'small-furniture', name: 'Small Modern Furniture', group: 'Home Décor', art: 'tables', types: ['Bedside Table', 'Coffee Table', 'Center Table', 'Stool', 'Upholstery'], line: 'Bedside, coffee and center tables, stools and upholstery.' },
  { slug: 'ceramics', name: 'Ceramic', group: 'Home Décor', art: 'mug', types: ['Coffee Mug', 'Beer Mug', 'Tea Cup', 'Cup & Saucer', 'Tea Pot', 'Cake Stand', 'Storage Container'], line: 'Coffee and beer mugs, tea cups, cups and saucers, tea pots, cake stands and storage containers.' },
  { slug: 'home-accents', name: 'Mirrors, Vases & Wall Décor', group: 'Home Décor', art: 'mirror', types: ['Design Wall Mirror', 'Flower Vase', 'Wall Décor'], line: 'Design wall mirrors, flower vases and wall décor.' },
  { slug: 'furniture-decor', name: 'Décor for Furniture', group: 'Home Décor', art: 'knob', types: ['Ceramic Knob', 'Resin Knob', 'Metal Knob', 'Metal Handle', 'Leather Handle'], line: 'Ceramic, resin and metal knobs, and metal and leather handles.' },
  // Garden Décor
  { slug: 'rain-chains', name: 'Rain Chains', group: 'Garden Décor', art: 'rainchain', line: 'Rain chains that guide water down from the roof.' },
  { slug: 'bird-baths', name: 'Bird Baths', group: 'Garden Décor', art: 'birdbath', line: 'Bird baths for gardens and patios.' },
  { slug: 'bird-feeders', name: 'Bird Feeders', group: 'Garden Décor', art: 'feeder', line: 'Hanging and standing bird feeders.' },
  { slug: 'hooks', name: 'Hooks', group: 'Garden Décor', art: 'hook', line: 'Wall and garden hooks.' },
  { slug: 'switch-plates', name: 'Wall Switch Plates', group: 'Garden Décor', art: 'switchplate', line: 'Decorative wall switch plates.' },
  { slug: 'terracotta-planters', name: 'Terracotta Planters', group: 'Garden Décor', art: 'pots', line: 'Handmade terracotta planters.' },
  { slug: 'ceramic-planters', name: 'Ceramic Planters', group: 'Garden Décor', art: 'bowlplanter', line: 'Glazed ceramic planters with drainage.' },
  { slug: 'metal-planters', name: 'Metal Planters', group: 'Garden Décor', art: 'troughplanter', line: 'Metal planters for patios and gardens.' },
];

export type Finish = { name: string; hex: string };
export type Product = {
  slug: string;
  category: string;
  type?: string; // one of its category's types
  name: string;
  tagline: string;
  material: string;
  finishes: Finish[];
  sizes: string[];
  price: number | null; // ₹, or null for "Price on request"
  badges: ('New' | 'Bestseller')[];
  description: string;
  specs: Record<string, string>;
  rooms: Room[];
  photos?: number; // how many photos it has; 3 when not given
};

export type Room = 'Living room' | 'Bedroom' | 'Pooja room' | 'Balcony' | 'Events';

/* The products themselves are in client-products.ts, one line each. */
export const PRODUCTS: Product[] = CLIENT_PRODUCTS;

export const categoryOf = (p: Product) => CATEGORIES.find(c => c.slug === p.category)!;
/** Line drawing for a piece without a photo: by its type where the collection's own drawing shows something else. */
const TYPE_ART: Record<string, Art> = {
  'Table / Bedside Lamp': 'lamp', 'Floor Lamp': 'torchiere', 'Wall Lamp': 'sidelamp', Pendant: 'pendant', 'Pendant / Chandelier': 'pendant',
  Stool: 'chairs', Upholstery: 'chairs', 'Design Wall Mirror': 'mirror', 'Flower Vase': 'clay', 'Wall Décor': 'ceramics',
  'Metal Handle': 'handle', 'Leather Handle': 'handle',
};
/** The client's own number for a piece, as in their Excel list. */
export const refOf = (p: Product) => p.specs.Reference ?? p.slug;
export const typeArt = (c: Category, t = '') => TYPE_ART[t] ?? c.art;
export const artOf = (p: Product) => typeArt(categoryOf(p), p.type);
/** "Pendant / Chandelier Lamp" → "Pendant / Chandelier": the heading already says lamps or shades. */
export const shortType = (t: string) => t.replace(/( Lamp)?( Shade)?$/, '');
export const productsIn = (slug: string) => PRODUCTS.filter(p => p.category === slug);
/** One piece of each type in turn, so the first few of a long list show the whole range. */
export const spread = (list: Product[]) => {
  const seen: Record<string, number> = {};
  return list.map(p => ({ p, n: (seen[p.type ?? ''] = (seen[p.type ?? ''] ?? 0) + 1) })).sort((a, b) => a.n - b.n).map(x => x.p);
};
/** "3 pieces", or a plain note for collections with nothing online yet. */
export const countOf = (slug: string) => { const n = productsIn(slug).length; return n ? `${n} ${n === 1 ? 'piece' : 'pieces'}` : 'Designs on request'; };
/** Catalog filtered to several collections. */
export const catalogHref = (list: Category[]) => `/catalog/?cat=${list.map(c => c.slug).join(',')}`;
/** The six product ranges, in catalogue order. short: the name in the bars; art: its icon; tint: the ground of its banners. */
export const LIGHTING = CATEGORIES.filter(c => c.section === 'Lighting Collection');
export const GARDEN = CATEGORIES.filter(c => c.group === 'Garden Décor');
export type Range = { id: string; name: string; short: string; line: string; art: Art; tint: string; img: string; cats: Category[] };
export const RANGES: Range[] = [
  { id: 'lighting', name: 'Lighting Collection', short: 'Lighting', line: 'Metal, terracotta, ceramic, alabaster, wood, shades', art: 'lantern', tint: '#f6ecd8', img: 'nav-alabaster-lamps', cats: LIGHTING },
  { id: 'furniture', name: 'Small Modern Furniture', short: 'Furniture', line: 'Tables, stools, upholstery', art: 'tables', tint: '#ebebdf', img: 'cone-base-round-tray-table-1', cats: CATEGORIES.filter(c => c.slug === 'small-furniture') },
  { id: 'ceramic', name: 'Ceramic', short: 'Ceramic', line: 'Mugs, cups, tea pots, cake stands', art: 'mug', tint: '#e2eaf0', img: 'jade-melon-teapot-1', cats: CATEGORIES.filter(c => c.slug === 'ceramics') },
  { id: 'home-decor', name: 'Home Décor', short: 'Home Décor', line: 'Mirrors, vases, wall décor', art: 'mirror', tint: '#f3e6db', img: 'water-grass-frame-mirror-1', cats: CATEGORIES.filter(c => c.slug === 'home-accents') },
  { id: 'furniture-decor', name: 'Décor for Furniture', short: 'Knobs & handles', line: 'Knobs and handles', art: 'knob', tint: '#e8e8e4', img: 'nav-furniture-decor', cats: CATEGORIES.filter(c => c.slug === 'furniture-decor') },
  { id: 'garden', name: 'Garden Décor', short: 'Garden', line: 'Rain chains, bird baths, planters', art: 'bowlplanter', tint: '#e1ebdd', img: 'nav-terracotta-planters', cats: GARDEN },
];
/** Where a range opens. */
export const rangeHref = (r: Range) => (r.cats.length > 1 ? catalogHref(r.cats) : `/shop/${r.cats[0].slug}/`);
/** One type inside a collection. */
export const typeHref = (c: Category, t: string) => `/shop/${c.slug}/?type=${encodeURIComponent(t)}`;
/* Photo for a type of piece: its first photographed product, unless a better one is named here. */
const TYPE_SHOT: Record<string, string> = { Upholstery: 'drum-pouf-with-metal-legs', 'Design Wall Mirror': 'tall-octagon-beveled-mirror' };
export type Option = { key: string; name: string; href: string; img: string; art: Art; note: string; types: { t: string; href: string }[] };
/** What a range opens to: its collections, or for a range that is one collection, its types. photos: image names and product slugs that have a photo; img is '' without one. */
export const optionsOf = (r: Range, photos: string[]): Option[] => r.cats.length > 1
  ? r.cats.map(c => ({ key: c.slug, name: c.name, href: `/shop/${c.slug}/`, img: photos.includes(`nav-${c.slug}`) ? `nav-${c.slug}` : '', art: c.art, note: 'Designs on request', types: (c.types ?? []).map(t => ({ t: shortType(t), href: typeHref(c, t) })) }))
  : r.cats[0].types!.map(t => {
    const own = productsIn(r.cats[0].slug).filter(p => p.type === t), shot = TYPE_SHOT[t] ?? own.find(p => photos.includes(p.slug))?.slug;
    return { key: t, name: t, href: typeHref(r.cats[0], t), img: shot ? `${shot}-1` : '', art: typeArt(r.cats[0], t), note: own.length ? `${own.length} pieces` : 'On request', types: [] };
  });
/** Image names of a piece: always at least one, so a piece without photos shows its line drawing. */
export const imagesOf = (p: Product) => Array.from({ length: Math.max(1, p.photos ?? 3) }, (_, i) => `${p.slug}-${i + 1}`);
/** Both units, for buyers anywhere: "18 in" → "18 in · 46 cm", "40 × 60 cm" → "40 × 60 cm (15.7 × 23.6 in)". Other sizes stay as written. */
export const metric = (s: string) => {
  const m = s.match(/^(\d+(?:\.\d+)?) in$/);
  if (m) return `${s.replace(' ', '\u00a0')} · ${Math.round(Number(m[1]) * 2.54)}\u00a0cm`; // nbsp keeps "61 cm" on one line
  return / cm\b/.test(s) ? `${s} (${s.replace(/\d+(\.\d+)?/g, n => String(Math.round(Number(n) / .254) / 10)).replace(/\bcm\b/g, 'in')})` : s;
};
export const priceLabel = (p: Product) => (p.price == null ? 'Price on request' : '₹' + p.price.toLocaleString('en-IN'));
export const wa = (text = 'Hi, I would like to know more about your products.') => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

/** Four pieces from different collections that suit one place. The first is the large photo. */
export const SETS = [
  { name: 'By the bed', text: 'A side table that slides under the frame, a mirror, a vase and a cup.', slugs: ['c-shape-side-table-with-book-box', 'tall-arch-mirror', 'olive-jug-vase-with-handle', 'sand-drip-round-cup'] },
  { name: 'Living room corner', text: 'A copper-toned table, a round stool, a woven mirror and four plates for the wall.', slugs: ['cone-base-round-tray-table', 'round-upholstered-stool-with-curved-back-rail', 'water-grass-frame-mirror', 'boho-sun-and-rainbow-plates'] },
  { name: 'Tea for guests', text: 'A teapot, a cake stand, storage jars and a cup with its saucer.', slugs: ['jade-melon-teapot', 'pink-gingham-cake-stand', 'green-arch-pattern-jar-with-wooden-lid', 'vintage-butterfly-cup-and-saucer'] },
];

/** How an order works, on the home and About pages. */
export const STEPS: { title: string; text: string; art: Art }[] = [
  { title: 'Send your list', text: 'Products, quantities and your city and country, here or on WhatsApp.', art: 'list' },
  { title: 'See it live', text: 'Photos or a live video of every piece.', art: 'video' },
  { title: 'Get your price', text: 'Dealer and bulk rates, with stock and delivery time.', art: 'tag' },
  { title: 'Packed and shipped', text: 'Packed for fragile and sent to your door, with tracking.', art: 'parcel' },
];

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
  { q: 'Do you deliver within India?', a: 'Yes, we pack glass, ceramic and terracotta for safe transport and ship across India. Delivery time and charges depend on your city and order size.' },
  { q: 'Can I see a product before buying?', a: 'Visit the showroom, or ask on WhatsApp for a live video call and we will show you the piece switched on.' },
  { q: 'Do you install chandeliers?', a: 'We can arrange installation in and around Noida. Ask when you order and we will confirm the charge.' },
  { q: 'Can you supply lights for weddings and events?', a: 'Yes. Tell us the venue size and event date in the bulk quote form and we will suggest quantities.' },
];

/* The Help page: the answers above by topic, plus how the site itself works. EDIT to match your policies. */
export const HELP: { id: string; title: string; text: string; art: Art; items: { q: string; a: string }[] }[] = [
  { id: 'ordering', title: 'Ordering and prices', text: 'From the enquiry bag to a quote.', art: 'list', items: [
    { q: 'How do I order from this website?', a: 'Add pieces to the enquiry bag, choose finishes and quantities, then send the whole list on WhatsApp or by email. We reply with prices, stock and delivery to your city and country. Nothing is charged on the website.' },
    { q: 'Why are there no prices online?', a: 'Prices depend on finish, size and quantity. Send us the pieces and how many you need, and we reply with a price for exactly that.' },
    FAQ[0], FAQ[5],
  ] },
  { id: 'delivery', title: 'Delivery and export', text: 'Across India and to importers worldwide.', art: 'parcel', items: [
    FAQ[1], FAQ[2],
    { q: 'How is an order packed?', a: 'Glass, ceramic and terracotta are packed for fragile transport, and your order is sent to your door with tracking.' },
    FAQ[4],
  ] },
  { id: 'pieces', title: 'The pieces', text: 'Seeing, saving and asking for designs.', art: 'mug', items: [
    FAQ[3],
    { q: 'Can you make a design I do not see here?', a: 'Send us a photo or a size on WhatsApp and we reply. Some collections are not online yet, so ask even if you do not find it in the catalog.' },
    { q: 'Will my piece look exactly like the photo?', a: 'Handmade pieces vary slightly. Ask for photos or a live video of the piece before you order.' },
    { q: 'How do I keep a list of pieces I like?', a: 'Tap the heart on any piece. The Saved page keeps your list in this browser, shows the pieces side by side and lets you ask about all of them at once.' },
  ] },
];
