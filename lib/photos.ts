import fs from 'node:fs';
import path from 'node:path';
import { PRODUCTS, allCollections, productsIn, type Product } from './data';

/** Build time only (server components): is there a real photo for this image name in public/images? */
export const hasPhoto = (name: string) =>
  ['webp', 'jpg', 'png'].some(e => fs.existsSync(path.join(process.cwd(), 'public', 'images', `${name}.${e}`)));

/** Slugs of products that have a main photo, so home sections can put real photos first. */
export const PHOTO_SLUGS = PRODUCTS.filter(p => hasPhoto(`${p.slug}-1`)).map(p => p.slug);

/** Photographed products first, the rest after, each group in catalogue order. */
export const photosFirst = (list: Product[]) =>
  [...list.filter(p => PHOTO_SLUGS.includes(p.slug)), ...list.filter(p => !PHOTO_SLUGS.includes(p.slug))];

/* Cover picture for a collection: a chosen photo, else its first photographed product, else nav-<slug> (line drawing until added). */
const PICK: Record<string, string> = { jhumars: 'modern-ring-jhumar-1', lamps: 'linen-drum-table-lamp-1', festive: 'mughal-glass-jhumar-2' };
export type Cover = { img: string; photo: boolean };
export const coverOf = (slug: string): Cover => {
  const own = productsIn(slug).find(p => hasPhoto(`${p.slug}-1`));
  const img = PICK[slug] && hasPhoto(PICK[slug]) ? PICK[slug] : own ? `${own.slug}-1` : `nav-${slug}`;
  return { img, photo: hasPhoto(img) };
};
export const COVERS: Record<string, Cover> = Object.fromEntries(allCollections.map(c => [c.slug, coverOf(c.slug)]));
