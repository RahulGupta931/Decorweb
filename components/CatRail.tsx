import Link from 'next/link';
import Hairline from './Hairline';
import { CATEGORIES, FESTIVE, FIGURE, PRODUCTS, productsIn } from '@/lib/data';

/* Shop by category: an uneven 4 × 4 grid with no empty cells, every collection shown as its moving line drawing.
   The first collection takes the big 2 × 2 cell, the second the wide 2 × 1 cell; the rest are single cells, ending with the full catalog. */
export default function CatRail() {
  return (
    <div className="wide cgrid">
      {[...CATEGORIES, FESTIVE].map(c => (
        <Link key={c.slug} href={`/shop/${c.slug}/`} className="ctile" data-reveal>
          <div className="slot"><Hairline name={FIGURE[c.art]} className="slot-art" /></div>
          <span className="ctile-text"><b>{c.name}</b><small>{productsIn(c.slug).length} pieces</small></span>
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
