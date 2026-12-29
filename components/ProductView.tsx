'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Slot from './Slot';
import { useBag } from './Bag';
import Hairline from './Hairline';
import Zoom from './Zoom';
import { SaveButton } from './Saved';
import { pieceOf } from './showroom/pieces';
import { type Art, type Product, artOf, categoryOf, imagesOf, metric, SITE, priceLabel, refOf, wa } from '@/lib/data';

const PERKS: { title: string; text: string; art: Art }[] = [
  { title: 'See it first', text: 'Ask for a live video on WhatsApp.', art: 'video' },
  { title: 'Packed for fragile', text: 'Glass, ceramic and terracotta travel safely.', art: 'parcel' },
  { title: 'Export enquiries welcome', text: 'From importers worldwide, for every collection.', art: 'globe' },
  { title: 'One enquiry, many pieces', text: 'Collect products in your bag and send them together.', art: 'list' },
];

/* What buyers ask before a price. Each opens WhatsApp with the question and the piece written out. */
const ASKS = ['Sizes', 'Minimum order', 'Export price', 'Live video'];

/* Gallery + options + add to enquiry bag. The full page lays all photos out in an uneven grid (one large, two below)
   beside a sticky buy column; the compact quick view keeps one image with thumbnails. */
export default function ProductView({ p, compact = false }: { p: Product; compact?: boolean }) {
  const Title = compact ? 'h2' : 'h1';
  const imgs = imagesOf(p);
  const cat = categoryOf(p);
  const art = artOf(p);
  const [img, setImg] = useState(0);
  const [finish, setFinish] = useState(p.finishes[0].name);
  const [size, setSize] = useState(p.sizes[0]);
  const [qty, setQty] = useState(1);
  const [zoom, setZoom] = useState<number | null>(null);
  const [away, setAway] = useState(false);
  const { add } = useBag();
  const buy = useRef<HTMLDivElement>(null);
  // phones: the add button follows at the bottom while the real one is off screen
  useEffect(() => {
    if (compact) return;
    const seen = new IntersectionObserver(([e]) => setAway(!e.isIntersecting));
    seen.observe(buy.current!);
    return () => seen.disconnect();
  }, [compact]);
  const ref = refOf(p);
  const addIt = () => add({ slug: p.slug, finish, size, qty });
  const clampQty = (n: number) => setQty(Math.max(1, Math.min(9999, Math.floor(n) || 1)));

  return (
    <div className={`pdp ${compact ? 'pdp-compact' : ''}`} id={compact ? undefined : 'overview'}>
      {compact ? (
        <div className="gallery">
          <Slot key={imgs[img]} name={imgs[img]} alt={`${p.name}, view ${img + 1}`} art={art} missing={p.photos === 0} className="gallery-main contain" eager />
          {imgs.length > 1 && <div className="thumbs">
            {imgs.map((s, i) => (
              <button key={s} aria-label={`View ${i + 1}`} aria-current={i === img} onClick={() => setImg(i)}>
                <Slot name={s} art={art} label={false} />
              </button>
            ))}
          </div>}
        </div>
      ) : (
        <div className="gallery-grid">
          {imgs.map((s, i) => <Slot key={s} name={s} alt={`${p.name}, view ${i + 1}`} art={art} missing={p.photos === 0} label={false} eager={i === 0} className="gallery-cell">
            {p.photos !== 0 && <button className="zoom-in" aria-label={`Enlarge view ${i + 1}`} onClick={() => setZoom(i)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5" /></svg></button>}
          </Slot>)}
          {zoom !== null && <Zoom imgs={imgs} name={p.name} at={zoom} onClose={() => setZoom(null)} />}
        </div>
      )}

      <div className="buy">
        <div className="buy-head">
          <p className="kicker">{[p.badges[0], cat.name].filter(Boolean).join(' · ')}</p>
          <Title className="d-lg" id={compact ? 'qv-title' : undefined}>{p.name}</Title>
          <p className="buy-tag">{p.tagline}</p>
          <p className="buy-price">{priceLabel(p)}<span>Ref. {ref}</span></p>
        </div>
        <p className="t-body-md">{p.description}</p>
        {pieceOf(p.slug) && <a className="link-inline" href={`/showroom/#${pieceOf(p.slug)!.id}`}>Turn it around in 3D</a>}

        <div className="opt">
          <h3>Finish <span>{finish}</span></h3>
          <div className="finishes" role="group" aria-label="Finish">
            {p.finishes.map(f => (
              <button key={f.name} aria-label={f.name} aria-pressed={finish === f.name} style={{ background: f.hex }} onClick={() => setFinish(f.name)} />
            ))}
          </div>
        </div>

        <div className="opt">
          <h3>Size <span>{metric(size).replace('Size on', 'On')}</span></h3>
          {/* one size is a fact, not a choice */}
          {p.sizes.length > 1 && <div className="selector" role="group" aria-label="Size">
            {p.sizes.map(s => <button key={s} aria-pressed={size === s} onClick={() => setSize(s)}>{metric(s)}</button>)}
          </div>}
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

        <div className="buy-actions" ref={buy}>
          <button className="btn btn-dark btn-block" onClick={addIt}>Add to enquiry bag</button>
          <a className="btn btn-secondary btn-block" href={wa(`Hi, I'm interested in the ${p.name}, ref. ${ref} (${finish}, ${size}) × ${qty}. Please share price and availability.`)} target="_blank" rel="noopener">Ask on WhatsApp</a>
        </div>
        <div className="pdp-selection" aria-live="polite">
          <span>Your selection</span>
          <strong>{finish} · {size} · Qty {qty}</strong>
          <small>Price and availability confirmed by our team</small>
        </div>
        {!compact && (
          <div className="buy-ask">
            <p>Ask about this piece</p>
            <div>{ASKS.map(a => <a key={a} href={wa(`Hi, a question about the ${p.name}, ref. ${ref}: ${a.toLowerCase()}?`)} target="_blank" rel="noopener">{a}</a>)}</div>
            <p className="buy-links">
              <Link className="hd-link" href={`/trade/?for=${p.slug}#quote`}>Get a bulk quote</Link>
              <a className="hd-link" href={`mailto:${SITE.email}?subject=${encodeURIComponent(`${p.name}, ref. ${ref}`)}&body=${encodeURIComponent(`Hi, please send price, minimum order and delivery time for the ${p.name}, ref. ${ref} (${finish}, ${size}), quantity ${qty}.`)}`}>Ask by email</a>
            </p>
          </div>
        )}
        {compact && <SaveButton p={p} label />}
        {compact && <Link className="link-chevron qv-more" href={`/product/${p.slug}/`}>Full details and specs</Link>}
      </div>
      {!compact && (
        <ul className="buy-note">
          {PERKS.map(k => (
            <li key={k.title}>
              <Hairline name={k.art} icon />
              <span><b>{k.title}</b>{k.text}</span>
            </li>
          ))}
        </ul>
      )}
      {!compact && (
        <div className={`buy-bar ${away ? 'on' : ''}`} inert={!away}>
          <span><b>{p.name}</b><small>{finish} · {priceLabel(p)}</small></span>
          <button className="btn btn-dark" onClick={addIt}>Add to bag</button>
        </div>
      )}
    </div>
  );
}
