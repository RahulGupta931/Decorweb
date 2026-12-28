'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Slot from './Slot';
import Hairline from './Hairline';
import ProductCard from './ProductCard';
import { useBag } from './Bag';
import { PRODUCTS, artOf, categoryOf, metric, refOf, wa, type Product } from '@/lib/data';

export const HeartIcon = ({ on = false }: { on?: boolean }) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill={on ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true"><path d="M12 20S4 15.200 4 9.400A4.400 4.400 0 0 1 12 6.800a4.400 4.400 0 0 1 8 2.600C20 15.200 12 20 12 20Z" /></svg>
);

/** Keeps a piece on the Saved page. label: with words, for the product page; without, the round button on a card. */
export function SaveButton({ p, label = false }: { p: Product; label?: boolean }) {
  const { saved, toggleSave } = useBag();
  const on = saved.includes(p.slug);
  return (
    <button type="button" className={label ? 'share-btn t-caption' : 'save-btn'} aria-pressed={on} aria-label={`Save ${p.name}`} onClick={() => toggleSave(p.slug)}>
      <HeartIcon on={on} />{label && (on ? 'Saved' : 'Save')}
    </button>
  );
}

const bySlug = (list: string[]) => list.flatMap(s => PRODUCTS.find(p => p.slug === s) ?? []);
const ROWS: [string, (p: Product) => string][] = [
  ['Collection', p => categoryOf(p).name],
  ['Type', p => p.type ?? '—'],
  ['Material', p => p.material],
  ['Finishes', p => p.finishes.map(f => f.name).join(', ')],
  ['Size', p => p.sizes.map(metric).join(', ')],
  ['Reference', p => refOf(p)],
];

/** The Saved page: the pieces, then the same pieces side by side. */
export function SavedList() {
  const { saved, clearSaved, add, ready } = useBag();
  const list = bySlug(saved);
  if (!ready) return <div className="wide sv-wait" aria-hidden="true" />;
  if (!list.length) return (
    <section className="wide nf">
      <div>
        <h1 className="d-xl">Nothing saved yet</h1>
        <p>Tap the heart on any piece to keep it here, compare it with others and ask about all of them at once.</p>
        <div className="hi-ctas"><Link className="btn btn-dark" href="/catalog/">Browse the catalog</Link></div>
      </div>
      <Hairline name="list" className="nf-fig" />
    </section>
  );
  const message = `Hi, please send prices and availability for:\n${list.map((p, i) => `${i + 1}. ${p.name} (ref. ${refOf(p)})`).join('\n')}`;
  return (
    <>
      <section className="wide sv-head">
        <div>
          <h1 className="d-xl">Saved pieces</h1>
          <p>{list.length} {list.length === 1 ? 'piece' : 'pieces'}, kept in this browser.</p>
        </div>
        <div className="hi-ctas">
          <a className="btn btn-primary" href={wa(message)} target="_blank" rel="noopener">Ask about all on WhatsApp</a>
          <button className="btn btn-secondary" onClick={() => list.forEach(p => add({ slug: p.slug, finish: p.finishes[0].name, size: p.sizes[0], qty: 1 }))}>Add all to bag</button>
          <button className="btn btn-quiet" onClick={() => { if (confirm('Remove all saved pieces?')) clearSaved(); }}>Clear</button>
        </div>
      </section>
      <section className="wide" aria-label="Saved pieces">
        <div className="pgrid pgrid-4 sv-grid">
          {list.map(p => <ProductCard key={p.slug} p={p} />)}
          {/* fills what is left of the last row */}
          <Link className="sv-more" href="/catalog/"><Hairline name="list" icon /><b>Add more pieces</b><span>Tap the heart in the catalog</span></Link>
        </div>
      </section>
      {list.length > 1 && (
        <section className="section" aria-labelledby="compare">
          <div className="wide hd"><h2 className="d-lg" id="compare">Side by side</h2></div>
          <div className="wide">
            <div className="cmp" tabIndex={0} role="region" aria-labelledby="compare">
              <table style={{ '--n': list.length } as React.CSSProperties}>
                <thead>
                  <tr>
                    <td />
                    {list.map(p => <th key={p.slug} scope="col"><Slot name={`${p.slug}-1`} art={artOf(p)} missing={p.photos === 0} label={false} /><Link href={`/product/${p.slug}/`}>{p.name}</Link></th>)}
                  </tr>
                </thead>
                <tbody>{ROWS.map(([k, get]) => <tr key={k}><th scope="row">{k}</th>{list.map(p => <td key={p.slug}>{get(p)}</td>)}</tr>)}</tbody>
              </table>
            </div>
          </div>
        </section>
      )}
    </>
  );
}

const SEEN = 'decor-seen';
/** The last pieces opened in this browser, without the one on screen. slug: that one, on a product page. */
export function RecentlyViewed({ slug = '' }: { slug?: string }) {
  const [list, setList] = useState<Product[]>([]);
  useEffect(() => {
    try {
      const seen = (JSON.parse(localStorage.getItem(SEEN) || '[]') as string[]).filter(s => s !== slug);
      setList(bySlug(seen).slice(0, 4));
      if (slug) localStorage.setItem(SEEN, JSON.stringify([slug, ...seen].slice(0, 5)));
    } catch { /* storage blocked or corrupt: no strip */ }
  }, [slug]);
  if (!list.length) return null;
  return (
    <section className="section" aria-labelledby="seen">
      <div className="wide hd"><h2 className="d-lg" id="seen">You looked at</h2></div>
      <ul className="wide seen">
        {list.map(p => (
          <li key={p.slug}><Link href={`/product/${p.slug}/`}><Slot name={`${p.slug}-1`} art={artOf(p)} missing={p.photos === 0} label={false} /><span><b>{p.name}</b><small>{categoryOf(p).name}</small></span></Link></li>
        ))}
      </ul>
    </section>
  );
}
