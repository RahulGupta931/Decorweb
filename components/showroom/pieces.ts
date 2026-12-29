import { CATEGORIES, PRODUCTS, RANGES, type Product } from '@/lib/data';

/* The pieces of /showroom/. The 3D models in public/showroom were made from the product photos.
   first: the finish shown at the start, as in the main photo.
   looks: one per finish of the product, in the same order; colours are read from the photos, so they can differ a little from the round swatches.
   metal: 'coat' (powder coat) and 'brushed' take the colour of the look.
   Without p it is an example design for a collection that has no products online yet: name and slug say what and where.
   floor: width of the baked floor shadow, in metres.
   size: width, height, depth of the model in metres. An estimate for framing only: never shown, because the real sizes are given on request. */
export type Cloth = 'velvet' | 'linen' | 'paint' | 'hide';
export type Look = { cloth?: Cloth; colour: string; metal?: 'gold' | 'black' | 'coat' | 'brushed' };
type Vec = [number, number, number];
export type Piece = { id: string; word: string; item: string; slug: string; name: string; p?: Product; floor: number; looks: Look[]; size: Vec; turn: number; first?: number; shot?: [number, number, number, number]; near: { at: Vec; turn: number; tilt: number; far: number } };

const of = (slug: string) => PRODUCTS.find(p => p.slug === slug)!;
type Made = Omit<Piece, 'item' | 'slug' | 'name'> & { p: Product };
const made = (m: Made): Piece => ({ ...m, item: m.p.type!, slug: m.p.category, name: m.p.name });
const close = ([w, h, d]: Vec, turn: number, up = .66): Piece['near'] => ({ at: [0, h * up, d * .22], turn, tilt: 20, far: Math.max(w, h * .8, .05) * 1.55 });
/** One more product: its look comes painted on the model, unless looks says otherwise. */
const more = (id: string, word: string, slug: string, floor: number, size: Vec, turn: number, colour: string, looks: Look[] = [{ colour }]): Piece => made({ id, word, p: of(slug), floor, size, turn, near: close(size, turn), looks });
/** One example design. item: the type inside a collection, or '' for the collection itself. */
const example = (id: string, word: string, slug: string, item: string, name: string, floor: number, size: Vec, turn: number, colour: string): Piece => ({ id, word, slug, item, name, floor, size, turn, near: close(size, turn, /knob|handle|hook|switch/.test(id) ? .5 : .66), looks: [{ colour }] });
const touch = (metal: Look['metal'], colour: string): Look => ({ metal, colour });
const coats = (...c: string[]) => c.map(x => touch('coat', x)), FIVE = ['#262525', '#b5431f', '#5e6a35', '#dd9f14', '#e8e1d1'];
const BRASSY = [touch('coat', '#262525'), touch('brushed', '#a07c3f'), touch('brushed', '#cdab7a'), ...coats('#b5431f', '#5e6a35', '#e8e1d1')];
const IRON = touch('coat', '#1f1e1d'), COPPER = touch('brushed', '#b86f45'), GOLD = touch('brushed', '#c79a4f');
/** The short name on the button, where a type has several pieces. */
export const TAG: Record<string, string> = {
  'c-table': 'C-table, slanted rack', nesting: 'Green and ivory', marblenest: 'White marble look', slingtable: 'Leather sling', slimnest: 'Black trays', bookbox: 'C-table, book box', ovalnest: 'Oval trays', twotier: 'Two tier',
  coffeetable: 'Beige granite look', darknest: 'Brown marble look', lownest: 'Low brown trays', rustnest: 'Rust or sand trays', brownnest: 'Brown trays', blacknest: 'Black marble look',
  conetable: 'Cone', pedestal: 'Pedestal', archtable: 'Double arch', softtable: 'Soft square', vtable: 'V base', panelround: 'Two panels', rodback: 'Rod back', trumpet: 'Trumpet', cube: 'Open cube', twisted: 'Twisted Z', zholder: 'Magazine Z', drumtable: 'Drum', crosstable: 'Cross panel', hexmosaic: 'Hexagon mosaic',
  traytable: 'Carry handle', tripod: 'Tripod', uframe: 'White stone look', stool: 'Curved back rail', pouf: 'Pouf, ring handle', xstool: 'X-frame', legpouf: 'Pouf, metal legs',
  archmirror: 'Arch', facetmirror: 'Faceted', tallocta: 'Tall octagon', leathermirror: 'Woven leather', octaframe: 'Octagon', grassmirror: 'Water grass', cutmirror: 'Long, cut corners', sunburst: 'Sunburst', roundframe: 'Round, metal', shieldmirror: 'Shield', marblemirror: 'Marble look', cutframe: 'Cut corners, metal', longframe: 'Long, rounded', woolmirror: 'Recycled wool', ovalmirror: 'Oval', roundmirror: 'Round', clovermirror: 'Clover', scallopmirror: 'Scalloped oval',
  plate: 'Iznik flowers', rosette: 'Rosette', peacock: 'Peacock spiral', scroll: 'Blue scroll', daisy: 'Blue daisy', chevron: 'Chevron', dots: 'Dots', tileset: 'Set of 4, tiles', glazeset: 'Set of 3, glazes', bohoset: 'Set of 4, boho', blackset: 'Set of 5, black and white',
};

export const PIECES: Piece[] = [
  made({ id: 'pouf', word: 'Pouf', p: of('drum-pouf-with-ring-handle'), floor: 1.5, size: [.48, .58, .46], turn: -28, near: { at: [.1, .4, .14], turn: -30, tilt: 18, far: .52 },
    looks: [{ cloth: 'velvet', colour: '#77716f', metal: 'black' }, { cloth: 'velvet', colour: '#d3c6b2', metal: 'gold' }] }),
  made({ id: 'stool', word: 'Stool', p: of('round-upholstered-stool-with-curved-back-rail'), floor: 1.6, size: [.52, .6, .5], turn: 34, near: { at: [.13, .43, .16], turn: 26, tilt: 16, far: .55 },
    looks: [{ cloth: 'linen', colour: '#d9cfbf', metal: 'gold' }, { cloth: 'velvet', colour: '#c4ab93', metal: 'gold' }, { cloth: 'velvet', colour: '#12402a', metal: 'gold' }] }),
  made({ id: 'c-table', word: 'C-table', p: of('c-shape-side-table-with-slanted-magazine-rack'), floor: 1.7, size: [.55, .52, .34], turn: -30, first: 1, near: { at: [.19, .16, .1], turn: -44, tilt: 24, far: .8 },
    looks: ['#262525', '#b5431f', '#5e6a35', '#dd9f14', '#e8e1d1'].map(colour => ({ cloth: 'paint', colour })) }),
  made({ id: 'nesting', word: 'Nesting', p: of('round-nesting-side-tables-green-and-ivory'), floor: 1.9, size: [.76, .57, .52], turn: -20, near: { at: [.06, .52, .1], turn: -16, tilt: 26, far: .8 },
    looks: [{ colour: '#1d4a38', metal: 'gold' }] }),
  made({ id: 'vase', word: 'Vase', p: of('royal-blue-fluted-vase'), floor: 0.75, size: [.16, .3, .16], turn: -12, near: { at: [0, .25, .02], turn: -20, tilt: 20, far: .34 },
    looks: [{ colour: '#0f1fa0' }] }),
  // the home banner shows the five above; the rest appear in the showroom only
  more('coffeetable', 'Coffee table', 'round-nesting-coffee-tables-beige-granite-look', 2.2, [.96, .42, .81], -8, '#b9ab8c'),
  more('conetable', 'Center table', 'cone-base-round-tray-table', 1.3, [.4, .5, .4], -20, '', [touch('brushed', '#a4643c'), touch('coat', '#262525'), touch('brushed', '#c79a4f'), touch('coat', '#e8e1d1'), touch('coat', '#5e6a35'), touch('coat', '#b5431f')]),
  more('traytable', 'Tray stool', 'round-tray-table-with-carry-handle', 1.3, [.42, .5, .42], -14, '', [touch('coat', '#b0432a'), touch('coat', '#262525'), touch('coat', '#66743f'), touch('coat', '#dd9f14'), touch('coat', '#e8e1d1')]),
  more('coffeemug', 'Coffee mug', 'blue-and-white-stripe-mug', .36, [.121, .1, .084], -24, '#4a4da8'),
  more('beermug', 'Beer mug', 'blue-ringed-beer-mug', .42, [.14, .15, .1], 18, '#4c6194'),
  more('teacup', 'Tea cup', 'maroon-and-caramel-cup', .34, [.116, .09, .085], -28, '#8a3a34'),
  more('cupsaucer', 'Cup & saucer', 'amber-reactive-cup-and-saucer', .42, [.154, .072, .154], -18, '#a5763c'),
  more('teapot', 'Tea pot', 'jade-melon-teapot', .6, [.24, .143, .153], -16, '#4f9f82'),
  more('cakestand', 'Cake stand', 'white-ribbed-cake-stand', .8, [.3, .12, .3], -20, '#c9c2b4'),
  more('jar', 'Jar', 'green-stripe-jar-with-pink-lid', .36, [.112, .143, .112], -20, '#9aa765'),
  more('archmirror', 'Mirror', 'tall-arch-mirror', 2.4, [.7, 1.5, .16], -32, '', [touch('coat', '#1f1e1d'), touch('brushed', '#b86f45'), touch('brushed', '#c79a4f')]),
  more('plate', 'Wall plate', 'iznik-style-flower-plate', .7, [.28, .276, .07], -16, '#7f8bb8'),

  example('cagelamp', 'Metal light', 'metal-lighting', '', 'Cage pendant in black metal', 1.2, [.4, .56, .4], 0, '#8a8074'),
  example('clayshade', 'Terracotta', 'terracotta-lighting', '', 'Bell pendant in terracotta', 1, [.3, .5, .3], 0, '#c07a58'),
  example('ceramiclamp', 'Ceramic lamp', 'ceramic-lamps', '', 'Ceramic table lamp with cone shade', 1, [.34, .41, .34], -20, '#d9ab90'),
  example('alabaster', 'Alabaster', 'alabaster-lamps', '', 'Alabaster bowl lamp on a brass stem', .6, [.18, .465, .18], -20, '#cdb487'),
  example('woodlamp', 'Wood lamp', 'wood-lighting', '', 'Turned wood table lamp', .8, [.22, .39, .22], -20, '#b5834f'),
  example('softlantern', 'Soft light', 'soft-lighting', '', 'Ribbed fabric lantern', 1, [.32, .374, .32], -20, '#c9ae7c'),
  example('rafiashade', 'Lamp shade', 'lamp-shades', '', 'Woven raffia lamp shade', .9, [.3, .22, .3], -20, '#c49d63'),
  example('ceramicknob', 'Ceramic knob', 'furniture-decor', 'Ceramic Knob', 'Ceramic knob with a painted flower', .36, [.11, .11, .05], -28, '#7d8fc0'),
  example('resinknob', 'Resin knob', 'furniture-decor', 'Resin Knob', 'Marbled resin knob', .36, [.11, .11, .05], -28, '#5a9b9c'),
  example('metalknob', 'Metal knob', 'furniture-decor', 'Metal Knob', 'Fluted brass knob', .36, [.11, .11, .046], -28, '#b89150'),
  example('metalhandle', 'Metal handle', 'furniture-decor', 'Metal Handle', 'Brass bar handle', .5, [.19, .1, .05], -28, '#b89150'),
  example('leatherhandle', 'Leather pull', 'furniture-decor', 'Leather Handle', 'Folded leather pull', .36, [.1, .11, .046], -34, '#9b6440'),
  example('rainchain', 'Rain chain', 'rain-chains', '', 'Rain chain with copper cups', .6, [.12, .87, .12], -20, '#b87a54'),
  example('birdbath', 'Bird bath', 'bird-baths', '', 'Bird bath on a pedestal', 1.6, [.48, .6, .48], -20, '#a59c8a'),
  example('birdfeeder', 'Bird feeder', 'bird-feeders', '', 'Hanging tube feeder', .6, [.16, .41, .16], -20, '#7f8f73'),
  example('gardenhook', 'Hook', 'hooks', '', 'Wrought iron double hook', .5, [.12, .2, .09], -36, '#8d6a4c'),
  example('switchplate', 'Switch plate', 'switch-plates', '', 'Switch plate with painted flowers', .5, [.13, .2, .04], -22, '#8092bd'),
  example('claypot', 'Clay planter', 'terracotta-planters', '', 'Terracotta pot with saucer', .7, [.225, .196, .225], -20, '#c07a58'),
  example('glazedpot', 'Glazed pot', 'ceramic-planters', '', 'Ribbed planter in a reactive glaze', .75, [.236, .167, .236], -20, '#5f9490'),
  example('metalpot', 'Metal planter', 'metal-planters', '', 'Brass planter on a black stand', 1.1, [.32, .357, .32], -20, '#b89150'),

  // the rest of the furniture, the mirrors and the plates (studio/furniture.py)
  more('marblenest', 'Nesting', 'round-nesting-side-tables-white-marble-look', 2, [.64, .52, .53], 14, '#b9b5ad'),
  more('slingtable', 'Side table', 'side-table-with-leather-magazine-sling', 1.5, [.4, .6, .3], 34, '', coats('#c0a27a', '#262525', '#e9e7e1', '#5e6a35', '#4a4c50')),
  more('slimnest', 'Nesting', 'round-tray-nesting-tables-black', 1.8, [.64, .56, .5], -6, '#6f6a66'),
  more('bookbox', 'C-table', 'c-shape-side-table-with-book-box', 1.7, [.46, .55, .32], -34, '', coats(...FIVE)),
  more('ovalnest', 'Nesting', 'oval-tray-nesting-tables-brown', 2.2, [.76, .62, .6], -4, '#8a5a42'),
  more('twotier', 'Side table', 'two-tier-round-side-table-black', 1.5, [.4, .62, .4], 0, '#6f6a66'),
  more('darknest', 'Coffee table', 'round-nesting-coffee-tables-dark-brown-marble-look', 2.6, [1, .45, .8], -4, '#8a6a52'),
  more('lownest', 'Coffee table', 'round-tray-nesting-coffee-tables-dark-brown', 2.6, [1.06, .4, .82], -4, '#8a5a42'),
  more('rustnest', 'Coffee table', 'round-tray-nesting-coffee-tables', 2.4, [.86, .49, .7], -4, '', [{ cloth: 'hide', colour: '#a5401c' }, { cloth: 'hide', colour: '#a88a5e' }]),
  more('brownnest', 'Coffee table', 'round-tray-nesting-coffee-tables-brown', 2.4, [.86, .49, .7], -4, '#8a5a42'),
  more('blacknest', 'Coffee table', 'round-nesting-coffee-tables-black-marble-look', 2.4, [.8, .46, .8], 0, '#6f6a66'),
  more('pedestal', 'Center table', 'pedestal-round-tray-table', 1.4, [.4, .5, .4], -20, '', [touch('brushed', '#a4643c'), touch('coat', '#262525'), touch('brushed', '#c79a4f'), ...coats('#e8e1d1', '#5e6a35', '#b5431f')]),
  more('archtable', 'Center table', 'double-arch-round-table', 1.6, [.5, .5, .5], -18, '', BRASSY),
  more('softtable', 'Center table', 'soft-square-pedestal-table', 1.5, [.42, .55, .42], -24, '', coats('#e8e1d1', '#b5431f', '#5e6a35', '#262525', '#b9a184')),
  more('vtable', 'Center table', 'square-tray-table-with-v-base', 1.3, [.35, .5, .35], -20, '', coats(...FIVE)),
  more('panelround', 'Center table', 'two-panel-leg-round-table', 1.6, [.5, .45, .5], -16, '', coats('#5e6a35', '#b5431f', '#e8e1d1', '#262525', '#b9a184')),
  more('rodback', 'Center table', 'c-shape-table-with-rod-back', 1.4, [.4, .5, .3], 30, '', BRASSY),
  more('trumpet', 'Center table', 'trumpet-base-round-tray-table', 1.4, [.4, .5, .4], -20, '', [touch('brushed', '#c9a67c'), ...coats('#262525', '#e9e7e1', '#5e6a35', '#4a4c50')]),
  more('cube', 'Center table', 'open-cube-table', 1.4, [.36, .45, .36], 34, '', coats('#262525', '#e8e1d1', '#b5431f', '#5e6a35', '#93847a')),
  more('twisted', 'Center table', 'twisted-z-table', 1.4, [.4, .5, .4], 24, '', coats('#e8e1d1', '#262525', '#b0553a', '#46603a', '#93847a')),
  more('zholder', 'Center table', 'z-shape-table-with-magazine-holder', 1.4, [.42, .5, .3], -30, '', coats(...FIVE)),
  more('drumtable', 'Center table', 'drum-base-round-table', 1.4, [.4, .5, .4], -20, '', [touch('coat', '#262525'), touch('brushed', '#b08a45'), ...coats('#e8e1d1', '#b5431f', '#5e6a35', '#4a4c50')]),
  more('crosstable', 'Center table', 'cross-panel-base-round-table', 1.5, [.48, .5, .48], -20, '', [...coats('#262525', '#e8e1d1', '#b5431f', '#5e6a35'), touch('brushed', '#b8924f')]),
  more('hexmosaic', 'Center table', 'hexagon-mosaic-table-blue-and-white', 1.8, [.6, .45, .54], -8, '#6f86b4'),
  more('tripod', 'Accent table', 'tripod-accent-table-beige-stone-look', 1.4, [.38, .55, .38], 0, '#b9a88c'),
  more('uframe', 'Accent table', 'round-accent-table-white-stone-look', 1.6, [.46, .56, .46], 0, '#c4a468'),
  more('xstool', 'Stool', 'x-frame-upholstered-stool', 1.6, [.5, .49, .38], 30, '', [{ cloth: 'velvet', colour: '#12402a', metal: 'gold' }, { cloth: 'velvet', colour: '#cf9a9a', metal: 'gold' }]),
  more('legpouf', 'Pouf', 'drum-pouf-with-metal-legs', 1.6, [.45, .48, .45], 0, '', [{ cloth: 'velvet', colour: '#c08a12', metal: 'gold' }]),
  ...([
    ['facetmirror', 'round-faceted-beveled-mirror', [.38, .38], 1], ['tallocta', 'tall-octagon-beveled-mirror', [.33, .59], 1.2], ['leathermirror', 'woven-leather-frame-mirror', [.61, .92], 1.8, [COPPER, IRON, GOLD]], ['octaframe', 'octagon-metal-frame-mirror', [.6, .6], 1.4, [IRON, GOLD, COPPER]],
    ['grassmirror', 'water-grass-frame-mirror', [.9, .6], 2], ['cutmirror', 'long-cut-corner-beveled-mirror', [.55, .77], 1.6], ['sunburst', 'sunburst-wheel-mirror', [.6, .6], 1.4, [IRON, COPPER, GOLD]], ['roundframe', 'round-metal-frame-mirror', [.4, .4], 1, [COPPER, IRON, GOLD]],
    ['shieldmirror', 'shield-shape-beveled-mirror', [.6, .76], 1.6], ['marblemirror', 'dark-marble-look-frame-mirror', [.5, 1.1], 2], ['cutframe', 'cut-corner-metal-frame-mirror', [.4, .6], 1.2, [GOLD, IRON]], ['longframe', 'long-rounded-corner-mirror', [.3, 1.22], 2, [IRON, GOLD]],
    ['woolmirror', 'recycled-wool-frame-round-mirror', [.4, .4], 1], ['ovalmirror', 'oval-beveled-mirror', [.45, .6], 1.2], ['roundmirror', 'round-beveled-mirror', [.4, .4], 1], ['clovermirror', 'clover-shape-beveled-mirror', [.48, .48], 1.2], ['scallopmirror', 'scalloped-oval-beveled-mirror', [.4, .6], 1.3],
  ] as [string, string, [number, number], number, Look[]?][]).map(([id, slug, [w, h], floor, looks]) => more(id, 'Mirror', slug, floor, [w, h, .08], -26, '#9aa3a3', looks)),
  // shot: the middle of the photo's plates (from the left, from the bottom), photo widths per metre, and how high the middle hangs; furniture.py prints them
  ...([
    ['rosette', 'red-and-green-rosette-plate', '#8d8fb0', [.28, .27, .07], .7, [.5063, .5380, 2.6593, .1358]], ['peacock', 'peacock-spiral-glaze-plate', '#5f8f98', [.28, .27, .07], .7, [.5169, .5411, 2.7300, .1358]], ['scroll', 'blue-scroll-medallion-plate', '#7f8bb8', [.28, .27, .07], .7, [.4833, .4947, 2.6071, .1358]], ['daisy', 'blue-daisy-tile-plate', '#6f86b8', [.28, .27, .07], .7, [.4958, .5228, 2.8143, .1358]], ['chevron', 'black-and-white-chevron-plate', '#8b8783', [.28, .27, .07], .7, [.5000, .5295, 2.7943, .1358]], ['dots', 'black-and-white-dot-plate', '#8b8783', [.28, .27, .07], .7, [.5095, .5211, 2.7464, .1358]],
    ['tileset', 'blue-and-white-tile-pattern-plates', '#7f95c4', [.43, .41, .07], 1.3, [.4985, .5012, 1.9362, .2045]], ['glazeset', 'mixed-glaze-plates', '#7190a4', [.45, .37, .07], 1.3, [.4937, .4997, 1.8223, .1868]], ['bohoset', 'boho-sun-and-rainbow-plates', '#cf8a5a', [.49, .48, .07], 1.3, [.4910, .5509, 1.7830, .2407]], ['blackset', 'black-and-white-pattern-plates', '#8b8783', [.61, .46, .07], 1.3, [.4939, .4859, 1.5974, .2278]],
  ] as [string, string, string, Vec, number, Piece['shot']][]).map(([id, slug, colour, size, floor, shot]) => ({ ...more(id, /set$/.test(id) ? 'Wall plates' : 'Wall plate', slug, floor, size, -16, colour), shot })),
];
/** The pieces in menu order: range by range, type by type. at: their places in PIECES; kinds: the same, one group per type. */
export const SHELVES = RANGES.map(r => {
  const at = PIECES.map((_, i) => i).filter(i => r.cats.some(c => c.slug === PIECES[i].slug)).sort((a, b) => rank(a) - rank(b)), kinds: number[][] = [];
  for (const i of at) { const k = kinds.at(-1); if (k && rank(k[0]) === rank(i)) k.push(i); else kinds.push([i]); }
  return { r, at, kinds };
});
function rank(i: number) { const c = CATEGORIES.findIndex(x => x.slug === PIECES[i].slug); return c * 100 + (CATEGORIES[c].types?.indexOf(PIECES[i].item) ?? 0); }
export const pieceOf = (slug: string) => PIECES.find(x => x.p?.slug === slug);
