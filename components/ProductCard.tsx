'use client';
import Link from 'next/link';
import Slot from './Slot';
import { useBag } from './Bag';
import { SaveButton } from './Saved';
import { type Product, artOf, categoryOf, imagesOf, priceLabel } from '@/lib/data';

/* One product, same structure everywhere: image, category, name, tagline, finishes, sizes, price, actions.
   `list` = wide row layout for the catalog's list view. `onQuickView` shows the Quick view button. */
export default function ProductCard({ p, list = false, onQuickView }: { p: Product; list?: boolean; onQuickView?: (p: Product) => void }) {
  const cat = categoryOf(p);
  const { add } = useBag();
  return (
    <article className={`pcard ${list ? 'pcard-list' : ''}`}>
      <div className="pcard-media">
        <Slot name={`${p.slug}-1`} alt={`${p.name}, ${p.material}`} art={artOf(p)} missing={p.photos === 0} />
        {imagesOf(p).length > 1 && <Slot name={`${p.slug}-2`} className="alt" label={false} />}
        <SaveButton p={p} />
        {p.badges.length > 0 && (
          <div className="pcard-badges">{p.badges.map(b => <span key={b} className={`pill pill-${b.toLowerCase()}`}>{b}</span>)}</div>
        )}
      </div>
      <div className="pcard-body">
        <p className="pcard-cat">{cat.name}</p>
        <h3 className="pcard-name"><Link href={`/product/${p.slug}/`}>{p.name}</Link></h3>
        <p className="pcard-tag">{p.tagline}</p>
        {list && <p className="pcard-desc">{p.description}</p>}
        <div className="pcard-meta">
          <span className="swatches" aria-label={`Finishes: ${p.finishes.map(f => f.name).join(', ')}`}>
            {p.finishes.map(f => <span key={f.name} className="swatch" title={f.name} style={{ background: f.hex }} />)}
          </span>
          <span>{p.sizes.length > 1 ? `${p.sizes.length} sizes` : p.sizes[0]}</span>
        </div>
        {list && (
          <dl className="pcard-specs">
            <div><dt>Material</dt><dd>{p.material}</dd></div>
            <div><dt>Sizes</dt><dd>{p.sizes.join(', ')}</dd></div>
            <div><dt>Code</dt><dd>{p.slug}</dd></div>
          </dl>
        )}
        <p className="pcard-price">{priceLabel(p)}</p>
      </div>
      <div className="pcard-actions">
        {onQuickView && <button className="btn btn-sm btn-quiet" onClick={() => onQuickView(p)} aria-label={`Quick view: ${p.name}`}>Quick view</button>}
        <button className="btn btn-sm btn-primary" onClick={() => add({ slug: p.slug, finish: p.finishes[0].name, size: p.sizes[0], qty: 1 })} aria-label={`Add ${p.name} to enquiry bag`}>Add to bag</button>
      </div>
    </article>
  );
}
