import fs from 'node:fs';
import path from 'node:path';
import { CATEGORIES, PRODUCTS, productsIn, spread, type Category, type Product } from './data';

/** Build time only (server components): is there a real photo for this image name in public/images? */
export const hasPhoto = (name: string) =>
  ['webp', 'jpg', 'png'].some(e => fs.existsSync(path.join(process.cwd(), 'public', 'images', `${name}.${e}`)));

/** Slugs of products that have a main photo, so home sections can put real photos first. */
export const PHOTO_SLUGS = PRODUCTS.filter(p => hasPhoto(`${p.slug}-1`)).map(p => p.slug);

/** Photographed products first, the rest after, each group in catalogue order. */
export const photosFirst = (list: Product[]) =>
  [...list.filter(p => PHOTO_SLUGS.includes(p.slug)), ...list.filter(p => !PHOTO_SLUGS.includes(p.slug))];

/* Cover picture for a collection: a chosen photo, else its first photographed product, else nav-<slug> (line drawing until added). */
const PICK: Record<string, string> = { 'small-furniture': 'cone-base-round-tray-table-1', ceramics: 'cream-and-blue-scroll-teapot-1', 'home-accents': 'water-grass-frame-mirror-1' };
export type Cover = { img: string; photo: boolean };
export const coverOf = (slug: string): Cover => {
  const own = productsIn(slug).find(p => hasPhoto(`${p.slug}-1`));
  const img = PICK[slug] && hasPhoto(PICK[slug]) ? PICK[slug] : own ? `${own.slug}-1` : `nav-${slug}`;
  return { img, photo: hasPhoto(img) };
};
export const COVERS: Record<string, Cover> = Object.fromEntries(CATEGORIES.map(c => [c.slug, coverOf(c.slug)]));

/* ---------- related: what to show next to a piece or a collection ---------- */
const withPhoto = PRODUCTS.filter(p => PHOTO_SLUGS.includes(p.slug));
const finishes = (p: Product) => p.finishes.map(f => f.name);
const shared = (a: Product, b: Product) => finishes(a).filter(f => finishes(b).includes(f)).length;

/** Closest pieces first: same type, then the same colours, then the same material, all from its own collection. */
export const similarTo = (p: Product, n = 8) => {
  const score = (x: Product) => (x.type === p.type ? 4 : 0) + Math.min(shared(x, p), 2) + (x.material === p.material ? 1 : 0);
  return withPhoto.filter(x => x.slug !== p.slug && x.category === p.category).sort((a, b) => score(b) - score(a)).slice(0, n);
};
/** Pieces from the other collections in one of its colours, one of each type first. Fewer than n when the colour is rare. */
export const sameColour = (p: Product, n = 4) =>
  spread(withPhoto.filter(x => x.category !== p.category && shared(x, p))).slice(0, n);

/** Types that go in the same room or on the same table, for collections that have none of their own online or as a next step. */
const GOES_WITH: Record<string, string[]> = {
  'Lighting Collection': ['Bedside Table', 'Design Wall Mirror', 'Coffee Table', 'Flower Vase'],
  'small-furniture': ['Design Wall Mirror', 'Flower Vase', 'Wall Décor', 'Tea Cup'],
  ceramics: ['Coffee Table', 'Wall Décor', 'Flower Vase', 'Bedside Table'],
  'home-accents': ['Bedside Table', 'Stool', 'Coffee Table', 'Storage Container'],
  'furniture-decor': ['Bedside Table', 'Center Table', 'Design Wall Mirror', 'Stool'],
  'Garden Décor': ['Flower Vase', 'Wall Décor', 'Storage Container', 'Tea Pot'],
};
export const goesWith = (c: Category) =>
  (GOES_WITH[c.slug] ?? GOES_WITH[c.section ?? c.group] ?? []).map(t => withPhoto.filter(p => p.type === t)).filter(l => l.length)
    // a different one of the type for each collection, so sister pages do not all show the same four
    .map(l => l[CATEGORIES.indexOf(c) % l.length]);
/** Six other collections: its own family first, then the rest. */
export const siblings = (c: Category, n = 6) => {
  const near = (x: Category) => (c.section && x.section === c.section ? 2 : 0) + (x.group === c.group ? 1 : 0);
  return CATEGORIES.filter(x => x !== c).sort((a, b) => near(b) - near(a)).slice(0, n);
};

/** Colours most pieces come in, for shopping by colour. */
export const COLOURS = Object.values(PRODUCTS.flatMap(p => p.finishes).reduce<Record<string, { name: string; hex: string; n: number }>>((all, f) => {
  (all[f.name] ??= { ...f, n: 0 }).n++;
  return all;
}, {})).sort((a, b) => b.n - a.n).slice(0, 12);

/** For the menus and the range explorer: product slugs and nav-<collection> pictures that have a photo. */
export const HAVE = [...PHOTO_SLUGS, ...CATEGORIES.map(c => `nav-${c.slug}`).filter(hasPhoto)];

/** Photographed pieces for a moving wall, dealt over n columns. */
export const wallOf = (slugs: string[], n: number) => {
  const shots = slugs.flatMap(s => withPhoto.find(p => p.slug === s) ?? []).map(p => ({ slug: p.slug, name: p.name, img: `${p.slug}-1` }));
  return Array.from({ length: n }, (_, i) => shots.filter((_, k) => k % n === i));
};
/** Pieces shot in a room, in one warm light: the walls on the home, catalog and trade pages. */
export const ROOM_SHOTS = ['x-frame-upholstered-stool', 'water-grass-frame-mirror', 'cone-base-round-tray-table', 'peacock-spiral-glaze-plate', 'drum-pouf-with-metal-legs', 'green-arch-pattern-jar-with-wooden-lid', 'tall-arch-mirror', 'two-panel-leg-round-table', 'jade-melon-teapot', 'round-upholstered-stool-with-curved-back-rail', 'boho-sun-and-rainbow-plates', 'tripod-accent-table-beige-stone-look', 'royal-blue-fluted-vase', 'c-shape-side-table-with-book-box', 'clover-shape-beveled-mirror', 'red-and-green-rosette-plate', 'trumpet-base-round-tray-table', 'coral-teardrop-vase'];
