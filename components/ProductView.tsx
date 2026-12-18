'use client';
import { useState } from 'react';
import Link from 'next/link';
import Slot from './Slot';
import { useBag } from './Bag';
import { type Product, categoryOf, imagesOf, metric, priceLabel, wa } from '@/lib/data';

const PERKS = [
  { title: 'See it lit first', text: 'Ask for a live video on WhatsApp.', icon: <path d="M3 7h12v10H3zM15 10l6-3v10l-6-3" /> },
  { title: 'Packed for fragile', text: 'Crystal, glass and clay travel safely.', icon: <path d="M3 7l9-4 9 4-9 4-9-4Zm0 0v10l9 4 9-4V7M12 11v10" /> },
  { title: 'Export enquiries welcome', text: 'From importers worldwide, for every collection.', icon: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></> },
  { title: 'One enquiry, many pieces', text: 'Collect products in your bag and send them together.', icon: <path d="M5 8h14l-1 12H6L5 8ZM9 8V6a3 3 0 0 1 6 0v2" /> },
];

/* Gallery + options + add to enquiry bag. The full page lays all photos out in an uneven grid (one large, two below)
   beside a sticky buy column; the compact quick view keeps one image with thumbnails. */
export default function ProductView({ p, compact = false }: { p: Product; compact?: boolean }) {
  const Title = compact ? 'h2' : 'h1';
  const imgs = imagesOf(p);
  const cat = categoryOf(p);
  const art = cat.art;
  const [img, setImg] = useState(0);
  const [finish, setFinish] = useState(p.finishes[0].name);
  const [size, setSize] = useState(p.sizes[0]);
  const [qty, setQty] = useState(1);
  const { add } = useBag();
  const clampQty = (n: number) => setQty(Math.max(1, Math.min(9999, Math.floor(n) || 1)));

  return (
    <div className={`pdp ${compact ? 'pdp-compact' : ''}`} id={compact ? undefined : 'overview'}>
      {compact ? (
        <div className="gallery">
          <Slot key={imgs[img]} name={imgs[img]} alt={`${p.name}, view ${img + 1}`} art={art} className="gallery-main contain" eager />
          <div className="thumbs">
            {imgs.map((s, i) => (
              <button key={s} aria-label={`View ${i + 1}`} aria-current={i === img} onClick={() => setImg(i)}>
                <Slot name={s} art={art} label={false} />
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="gallery-grid">
          {imgs.map((s, i) => <Slot key={s} name={s} alt={`${p.name}, view ${i + 1}`} art={art} label={false} eager={i === 0} className="gallery-cell" />)}
        </div>
      )}

      <div className="buy">
        <div className="buy-head">
          <p className="kicker">{[p.badges[0], cat.name].filter(Boolean).join(' · ')}</p>
          <Title className="d-lg" id={compact ? 'qv-title' : undefined}>{p.name}</Title>
          <p className="buy-tag">{p.tagline}</p>
          <p className="buy-price">{priceLabel(p)}</p>
        </div>
        <p className="t-body-md">{p.description}</p>

        <div className="opt">
          <h3>Finish <span>{finish}</span></h3>
          <div className="finishes" role="group" aria-label="Finish">
            {p.finishes.map(f => (
              <button key={f.name} aria-label={f.name} aria-pressed={finish === f.name} style={{ background: f.hex }} onClick={() => setFinish(f.name)} />
            ))}
          </div>
        </div>

        <div className="opt">
          <h3>Size <span>Which one is right for you?</span></h3>
          <div className="selector" role="group" aria-label="Size">
            {p.sizes.map(s => <button key={s} aria-pressed={size === s} onClick={() => setSize(s)}>{metric(s)}</button>)}
          </div>
        </div>

        <div className="opt">
          <h3>Quantity</h3>
          <div className="qty">
            <button onClick={() => clampQty(qty - 1)} aria-label="Decrease quantity">−</button>
            <label className="sr-only" htmlFor="qty">Quantity</label>
            <input id="qty" type="number" min={1} value={qty} onChange={e => clampQty(+e.target.value)} />
            <button onClick={() => clampQty(qty + 1)} aria-label="Increase quantity">+</button>
          </div>
        </div>

        <div className="buy-actions">
          <button className="btn btn-dark btn-block" onClick={() => add({ slug: p.slug, finish, size, qty })}>Add to enquiry bag</button>
          <a className="btn btn-secondary btn-block" href={wa(`Hi, I'm interested in the ${p.name} (${finish}, ${size}) × ${qty}. Please share price and availability.`)} target="_blank" rel="noopener">Ask on WhatsApp</a>
        </div>
        <div className="pdp-selection" aria-live="polite">
          <span>Your selection</span>
          <strong>{finish} · {metric(size)} · Qty {qty}</strong>
          <small>Price and availability confirmed by our team</small>
        </div>
        {compact && <Link className="link-chevron qv-more" href={`/product/${p.slug}/`}>Full details and specs</Link>}
        <ul className="buy-note">
          {PERKS.map(k => (
            <li key={k.title}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">{k.icon}</svg>
              <span><b>{k.title}</b>{k.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
