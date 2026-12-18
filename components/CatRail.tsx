import Link from 'next/link';
import Slot from './Slot';
import { CATEGORIES, FESTIVE, PRODUCTS, productsIn } from '@/lib/data';
import { COVERS } from '@/lib/photos';

/* Shop by category: an uneven 4 × 4 grid with no empty cells. The first collection with a photo takes the big
   2 × 2 cell, the second the wide 2 × 1 cell; the rest are single cells, ending with the full catalog. */
export default function CatRail() {
  const tiles = [...CATEGORIES, FESTIVE].map(c => ({ c, ...COVERS[c.slug], n: productsIn(c.slug).length }));
  // stable sort: photographed collections first, so they land in the big cells
  tiles.sort((a, b) => Number(b.photo) - Number(a.photo));
  return (
    <div className="wide cgrid">
      {tiles.map(({ c, img, photo, n }) => (
        <Link key={c.slug} href={`/shop/${c.slug}/`} className={`ctile ${photo ? 'is-photo' : ''}`} data-reveal>
          <Slot name={img} alt="" art={c.art} label={false} />
          <span className="ctile-text"><b>{c.name}</b><small>{n} pieces</small></span>
          <span className="ctile-go" aria-hidden="true">→</span>
        </Link>
      ))}
      <Link href="/catalog/" className="ctile ctile-all" data-reveal>
        <span className="ctile-num" aria-hidden="true">{PRODUCTS.length}</span>
        <span className="ctile-text"><b>Full catalog</b><small>All {PRODUCTS.length} pieces</small></span>
        <span className="ctile-go" aria-hidden="true">→</span>
      </Link>
    </div>
  );
}
