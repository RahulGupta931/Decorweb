import { PRODUCTS, type Product } from '@/lib/data';

/* The pieces of /showroom/. The 3D models in public/showroom were made from the product photos.
   first: the finish shown at the start, as in the main photo.
   looks: one per finish of the product, in the same order; colours are read from the photos, so they can differ a little from the round swatches.
   size: width, height, depth of the model in metres. An estimate for framing only: never shown, because the real sizes are given on request. */
export type Cloth = 'velvet' | 'linen' | 'paint';
export type Look = { cloth?: Cloth; colour: string; metal?: 'gold' | 'black' };
type Vec = [number, number, number];
export type Piece = { id: string; word: string; p: Product; looks: Look[]; size: Vec; turn: number; first?: number; near: { at: Vec; turn: number; tilt: number; far: number } };

const of = (slug: string) => PRODUCTS.find(p => p.slug === slug)!;
export const PIECES: Piece[] = [
  { id: 'pouf', word: 'Pouf', p: of('drum-pouf-with-ring-handle'), size: [.48, .58, .46], turn: -28, near: { at: [.1, .4, .14], turn: -30, tilt: 18, far: .52 },
    looks: [{ cloth: 'velvet', colour: '#77716f', metal: 'black' }, { cloth: 'velvet', colour: '#d3c6b2', metal: 'gold' }] },
  { id: 'stool', word: 'Stool', p: of('round-upholstered-stool-with-curved-back-rail'), size: [.52, .6, .5], turn: 34, near: { at: [.13, .43, .16], turn: 26, tilt: 16, far: .55 },
    looks: [{ cloth: 'linen', colour: '#d9cfbf', metal: 'gold' }, { cloth: 'velvet', colour: '#c4ab93', metal: 'gold' }, { cloth: 'velvet', colour: '#12402a', metal: 'gold' }] },
  { id: 'c-table', word: 'C-table', p: of('c-shape-side-table-with-slanted-magazine-rack'), size: [.55, .52, .34], turn: -30, first: 1, near: { at: [.19, .16, .1], turn: -44, tilt: 24, far: .8 },
    looks: ['#262525', '#b5431f', '#5e6a35', '#dd9f14', '#e8e1d1'].map(colour => ({ cloth: 'paint', colour })) },
  { id: 'nesting', word: 'Nesting', p: of('round-nesting-side-tables-green-and-ivory'), size: [.76, .57, .52], turn: -20, near: { at: [.06, .52, .1], turn: -16, tilt: 26, far: .8 },
    looks: [{ colour: '#1d4a38', metal: 'gold' }] },
  { id: 'vase', word: 'Vase', p: of('royal-blue-fluted-vase'), size: [.16, .3, .16], turn: -12, near: { at: [0, .25, .02], turn: -20, tilt: 20, far: .34 },
    looks: [{ colour: '#0f1fa0' }] },
];
export const pieceOf = (slug: string) => PIECES.find(x => x.p.slug === slug);
