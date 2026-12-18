'use client';
import { useEffect, useRef, useState } from 'react';
import { useBag } from './Bag';
import Link from 'next/link';
import Slot from './Slot';
import Hairline from './Hairline';
import ProductCard from './ProductCard';
import { CATEGORIES, MARKETS, PRODUCTS, ROOMS, categoryOf, hoursIn, isRtl, metric, priceLabel, wa, type Product } from '@/lib/data';

/* Tabs over a 4 × 2 product grid. Every tab has at least 8 pieces, so the grid never has a hole;
   pieces with real photos come first (photos: their slugs, worked out at build time). */
const TABS: { name: string; pick: (p: Product) => boolean }[] = [
  { name: 'Lighting', pick: p => CATEGORIES.find(c => c.slug === p.category)?.group === 'Lighting' },
  { name: 'Bestsellers', pick: p => p.badges.includes('Bestseller') },
  { name: 'New', pick: p => p.badges.includes('New') },
  { name: 'Festive', pick: p => p.badges.includes('Festive') },
  { name: 'Decor', pick: p => CATEGORIES.find(c => c.slug === p.category)?.group === 'Decor' },
  { name: 'Furniture', pick: p => CATEGORIES.find(c => c.slug === p.category)?.group === 'Furniture' },
];

export function ProductTabs({ photos = [] }: { photos?: string[] }) {
  const [tab, setTab] = useState(0);
  const all = PRODUCTS.filter(TABS[tab].pick);
  const list = [...all.filter(p => photos.includes(p.slug)), ...all.filter(p => !photos.includes(p.slug))].slice(0, 8);
  return (
    <>
      <div className="tabs" role="tablist" aria-label="Product groups">
        {TABS.map((t, i) => (
          <button key={t.name} role="tab" className="tab" aria-selected={i === tab} aria-controls="tab-panel" onClick={() => setTab(i)}>{t.name}</button>
        ))}
      </div>
      <div className="pgrid" id="tab-panel" role="tabpanel" key={tab}>
        {list.map(p => <ProductCard key={p.slug} p={p} />)}
      </div>
    </>
  );
}

/* Shop by room: pick a room, tick the pieces you want, then add them to the bag or ask about them on WhatsApp. */
const roomSlug = (r: string) => r.toLowerCase().replace(/\s+/g, '-');
const SET_SIZE = 5;

export function RoomTour({ photos = [] }: { photos?: string[] }) {
  const [i, setI] = useState(0);
  const [peek, setPeek] = useState<Product | null>(null);
  const [off, setOff] = useState<Record<string, boolean>>({}); // unticked pieces, keyed "room|slug"
  const [added, setAdded] = useState('');
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const { add } = useBag();
  const room = ROOMS[i];
  const all = PRODUCTS.filter(p => p.rooms.includes(room.name));
  // one piece from each category, so the set furnishes the room rather than repeating one kind
  const set = all.filter((p, k) => all.findIndex(x => x.category === p.category) === k).slice(0, SET_SIZE);
  const key = (p: Product) => `${room.name}|${p.slug}`;
  const picked = set.filter(p => !off[key(p)]);
  // until room photos exist, the stage shows a photographed piece from this room (if any)
  const cover = set.find(p => photos.includes(p.slug)) ?? all.find(p => photos.includes(p.slug));

  const pick = (n: number) => { setI(n); setPeek(null); setAdded(''); };
  // tabs pattern: arrow keys move between rooms
  const onKey = (e: React.KeyboardEvent) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (i + d + ROOMS.length) % ROOMS.length;
    pick(n);
    tabs.current[n]?.focus();
  };
  const addPicked = () => {
    picked.forEach(p => add({ slug: p.slug, finish: p.finishes[0]?.name ?? '', size: p.sizes[0] ?? '', qty: 1 }));
    setAdded(room.name);
  };
  const ask = wa(`Hi, I'm doing up my ${room.name.toLowerCase()}.${picked.length ? ` I like: ${picked.map(p => p.name).join(', ')}.` : ''} My room size is: `);
  // a photo is on the stage, so the caption goes white on a scrim; the line drawings keep ink text
  const lit = peek ? photos.includes(peek.slug) : !!cover;

  return (
    <div className="rplan">
      <div className="rplan-tabs" role="tablist" aria-label="Rooms" onKeyDown={onKey}>
        {ROOMS.map((r, n) => (
          <button key={r.name} ref={el => { tabs.current[n] = el; }} role="tab" id={`rtab-${n}`} aria-selected={n === i} aria-controls="rplan-panel" tabIndex={n === i ? 0 : -1} onClick={() => pick(n)}>{r.name}</button>
        ))}
      </div>

      <div className="rplan-body" role="tabpanel" id="rplan-panel" aria-labelledby={`rtab-${i}`}>
        <div className={`rplan-stage ${lit ? 'is-photo' : ''}`}>
          <div className="rplan-media" key={peek ? peek.slug : room.name}>
            {peek
              ? <Slot name={`${peek.slug}-1`} alt={peek.name} art={categoryOf(peek).art} label={false} />
              : cover
                ? <Slot name={`${cover.slug}-1`} alt={`${cover.name} for the ${room.name.toLowerCase()}`} art={categoryOf(cover).art} label={false} />
                : <Slot name={`room-${roomSlug(room.name)}`} alt={`${room.name} styled with our products`} art={room.art} label={false} />}
          </div>
          <div className="rplan-over" key={`over-${room.name}`}>
            <p className="kicker">{nn(i + 1)} / {nn(ROOMS.length)} · {all.length} pieces</p>
            <h3 className="d-lg">{room.name}</h3>
            <p className="rplan-line">{room.line}</p>
          </div>
          <p className="rplan-cap" aria-live="polite">{peek && <><b>{peek.name}</b> {priceLabel(peek)}</>}</p>
        </div>

        <div className="rplan-panel">
          <fieldset className="rplan-set" onMouseLeave={() => setPeek(null)}>
            <legend><b className="d-md">Build your set</b> <span>{picked.length} of {set.length} chosen</span></legend>
            <ul>
              {set.map(p => (
                <li key={p.slug} onMouseEnter={() => setPeek(p)} onFocus={() => setPeek(p)}>
                  <label>
                    <input type="checkbox" checked={!off[key(p)]} onChange={e => { setOff({ ...off, [key(p)]: !e.target.checked }); setAdded(''); }} />
                    <Slot name={`${p.slug}-1`} art={categoryOf(p).art} label={false} />
                    <span className="rplan-name"><b>{p.name}</b><small>{p.tagline}</small></span>
                    <span className="rplan-price">{priceLabel(p)}</span>
                  </label>
                  <Link className="rplan-go" href={`/product/${p.slug}/`} aria-label={`View ${p.name}`}>→</Link>
                </li>
              ))}
            </ul>
          </fieldset>

          <div className="rplan-actions">
            <button className="btn btn-dark" onClick={addPicked} disabled={!picked.length}>
              {added === room.name ? 'Added to bag ✓' : picked.length ? `Add ${picked.length} to bag` : 'Choose a piece'}
            </button>
            <a className="btn btn-secondary" href={ask} target="_blank" rel="noopener">Ask about this room</a>
          </div>
          <Link className="hd-link" href={`/catalog/?room=${encodeURIComponent(room.name)}`}>See all {all.length} pieces for the {room.name.toLowerCase()}</Link>
        </div>
      </div>
    </div>
  );
}

/* Bulk quote form (Wise calculator card): live summary, sends on WhatsApp. */
export function QuoteBuilder() {
  const [f, setF] = useState({ what: CATEGORIES[0].name, qty: '25', city: '', date: '', note: '' });
  const [error, setError] = useState('');
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  const qty = Math.floor(Number(f.qty));
  const summary = `${qty > 0 ? qty : '—'} × ${f.what}${f.city ? ` delivered to ${f.city}` : ''}${f.date ? ` by ${new Date(f.date).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })}` : ''}`;
  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (!(qty > 0 && qty <= 100000)) return setError('Enter a quantity between 1 and 100,000.');
    if (!f.city.trim()) return setError('Enter your city and country so we can include delivery.');
    setError('');
    open(wa(`Hi, I'd like a bulk quote:\n${summary}.${f.note ? `\nNotes: ${f.note}` : ''}`), '_blank', 'noopener');
  };
  return (
    <form className="quote-card" onSubmit={send} noValidate>
      <label className="field">What do you need?
        <select value={f.what} onChange={set('what')}>
          {CATEGORIES.map(c => <option key={c.slug}>{c.name}</option>)}
          <option>Mixed order</option>
        </select>
      </label>
      <div className="field-row">
        <label className="field">Quantity<input type="number" inputMode="numeric" min={1} value={f.qty} onChange={set('qty')} /></label>
        <label className="field">City and country<input value={f.city} onChange={set('city')} placeholder="e.g. Dubai, UAE" /></label>
      </div>
      <label className="field">Needed by (optional)<input type="date" value={f.date} onChange={set('date')} /></label>
      <label className="field">Notes (optional)<textarea rows={2} value={f.note} onChange={set('note')} placeholder="Finish, sizes, venue…" /></label>
      <div className="quote-summary" aria-live="polite"><span className="eyebrow">Your request</span><br />{summary}</div>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="btn btn-primary btn-block" type="submit">Get quote on WhatsApp</button>
    </form>
  );
}

/* One product, up close: an uneven gallery of its three photos beside the options and the two ways to ask. */
export function Spotlight({ p }: { p: Product }) {
  const [size, setSize] = useState(p.sizes[0]);
  const [finish, setFinish] = useState(p.finishes[0].name);
  const [added, setAdded] = useState(false);
  const { add } = useBag();
  const cat = categoryOf(p);
  return (
    <div className="wide spot">
      <Link className="spot-img spot-a" href={`/product/${p.slug}/`} aria-label={`View ${p.name}`}>
        <Slot name={`${p.slug}-1`} alt={`${p.name}, ${p.material}`} art={cat.art} label={false} />
      </Link>
      <div className="spot-img spot-b"><Slot name={`${p.slug}-2`} alt={`${p.name}, second view`} art={cat.art} label={false} /></div>
      <div className="spot-img spot-c"><Slot name={`${p.slug}-3`} alt={`${p.name}, detail`} art={cat.art} label={false} /></div>
      <div className="spot-info" data-reveal>
        <p className="kicker">Product in focus · {cat.name}</p>
        <h2 className="d-lg">{p.name}</h2>
        <p className="spot-tag">{p.tagline} {p.description}</p>
        <div className="spot-opt">
          <h3>Size</h3>
          <div className="spot-sizes">
            {p.sizes.map(s => <button key={s} aria-pressed={s === size} onClick={() => { setSize(s); setAdded(false); }}>{metric(s)}</button>)}
          </div>
        </div>
        <div className="spot-opt">
          <h3>Finish <span>{finish}</span></h3>
          <div className="finishes">
            {p.finishes.map(f => <button key={f.name} aria-pressed={f.name === finish} aria-label={f.name} title={f.name} style={{ background: f.hex }} onClick={() => { setFinish(f.name); setAdded(false); }} />)}
          </div>
        </div>
        <dl className="spot-specs">
          <div><dt>Material</dt><dd>{p.material}</dd></div>
          {Object.entries(p.specs).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
        <div className="spot-ctas">
          <button className="btn btn-dark" onClick={() => { add({ slug: p.slug, finish, size, qty: 1 }); setAdded(true); }}>{added ? 'Added to enquiry bag' : 'Add to enquiry bag'}</button>
          <a className="btn btn-secondary" href={wa(`Hi, please send the export price for the ${p.name} (${size}, ${finish}).`)} target="_blank" rel="noopener">Ask for export price</a>
        </div>
        <Link className="link-chevron t-body-sm" href={`/product/${p.slug}/`}>Full details and specs</Link>
      </div>
    </div>
  );
}

/* Export markets: one card per country with a greeting in its language and our workshop hours in its local time,
   so a buyer knows when we reply. The last card shows the visitor's own time. Times fill in after load (time zones are the browser's). */
export function Markets() {
  const [times, setTimes] = useState<string[] | null>(null);
  useEffect(() => setTimes([...MARKETS.map(m => hoursIn(m.tz)), hoursIn()]), []);
  const ask = (country?: string) => wa(`Hi, I am an importer${country ? ` in ${country}` : ''}. Please send your export price list and catalogue.`);
  return (
    <ul className="mkts">
      {MARKETS.map((m, i) => (
        <li key={m.code} data-reveal>
          <a href={ask(m.name)} target="_blank" rel="noopener">
            <span className="mkt-top"><kbd>{m.code}</kbd><span lang={m.lang} dir={isRtl(m.lang) ? 'rtl' : undefined}>{m.hello}</span></span>
            <b className="mkt-name">{m.name}</b>
            <span className="mkt-time">Our hours in your time <em>{times?.[i] ?? '—'}</em></span>
            <span className="mkt-go">Request price list <span aria-hidden="true">→</span></span>
          </a>
        </li>
      ))}
      <li data-reveal>
        <a href={ask()} target="_blank" rel="noopener" className="mkt-any">
          <span className="mkt-top"><kbd>+</kbd><span>Hi</span></span>
          <b className="mkt-name">Anywhere else</b>
          <span className="mkt-time">Our hours in your time <em>{times?.[MARKETS.length] ?? '—'}</em></span>
          <span className="mkt-go">Send an enquiry <span aria-hidden="true">→</span></span>
        </a>
      </li>
    </ul>
  );
}

/* Chandelier size guide, imperial and metric. k scales each drawing against the 30 in piece (18/30 ≈ .62, 24/30 = .8). */
const SIZES = [
  { size: '18 in', cm: '46 cm', room: 'Up to 10 × 10 ft', roomM: '3 × 3 m', ceiling: '8–9 ft', ceilingM: '2.4–2.7 m', fits: 'Bedrooms, passages, prayer rooms', k: .62 },
  { size: '24 in', cm: '61 cm', room: '10 × 12 to 14 × 14 ft', roomM: '3 × 3.7 to 4.3 × 4.3 m', ceiling: '9–10 ft', ceilingM: '2.7–3 m', fits: 'Living and dining rooms', k: .8 },
  { size: '30 in +', cm: '76 cm +', room: '14 × 16 ft and larger', roomM: '4.3 × 4.9 m and larger', ceiling: '10 ft +', ceilingM: '3 m +', fits: 'Double-height halls, lobbies, venues', k: 1 },
];

const nn = (n: number) => String(n).padStart(2, '0');

export function SizeGuide() {
  const [i, setI] = useState(1);
  const s = SIZES[i];
  return (
    <div className="sz">
      <div className="sz-stage">
        <p className="sz-note">Shown to scale, hanging from one ceiling</p>
        <div className="sz-figs">
          {SIZES.map((x, n) => (
            <button key={x.size} className="sz-fig" aria-pressed={n === i} aria-label={`${x.size} chandelier, ${x.cm}`} onClick={() => setI(n)} style={{ '--k': x.k } as React.CSSProperties}>
              <Hairline name="jhumar" className="sz-art" />
              <span className="sz-label" aria-hidden="true"><b>{x.size}</b>{x.cm}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="sz-panel">
        <div aria-live="polite">
          <div className="sz-body" key={s.size}>
            <p className="kicker">{nn(i + 1)} / {nn(SIZES.length)} · Chandelier size</p>
            <p className="sz-size">{s.size}<small>{s.cm}</small></p>
            <dl className="sz-specs">
              <div><dt>Room size</dt><dd>{s.room}<span>{s.roomM}</span></dd></div>
              <div><dt>Ceiling height</dt><dd>{s.ceiling}<span>{s.ceilingM}</span></dd></div>
              <div><dt>Best for</dt><dd>{s.fits}</dd></div>
            </dl>
          </div>
        </div>
        <div className="sz-actions">
          <a className="btn btn-dark" href={wa(`Hi, I'm interested in the ${s.size} (${s.cm}) chandelier size. My room size and ceiling height are: `)} target="_blank" rel="noopener">Send your room size</a>
          <Link className="btn btn-secondary" href="/shop/jhumars/">Shop chandeliers</Link>
        </div>
      </div>
    </div>
  );
}
