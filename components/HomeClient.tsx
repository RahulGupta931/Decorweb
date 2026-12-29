'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Hairline from './Hairline';
import { CATEGORIES, GARDEN, LIGHTING, PRODUCTS, SITE, refOf, wa } from '@/lib/data';

/* What the buyer wants the price to cover. We confirm which of them applies in the quote. */
const BASES = ['Ex works, Noida (EXW)', 'On board, Indian port (FOB)', 'To my port, insured (CIF)', 'To my door'];

const GROUPS = [
  { label: 'Lighting', list: LIGHTING },
  { label: 'For the home', list: CATEGORIES.filter(c => !LIGHTING.includes(c) && !GARDEN.includes(c)) },
  { label: 'Garden', list: GARDEN },
];

/* Bulk quote form: live summary, sends on WhatsApp or by email. */
export function QuoteBuilder() {
  const [f, setF] = useState({ what: 'Mixed order', qty: '', city: '', date: '', basis: '', note: '' });
  const [error, setError] = useState<{ on: 'qty' | 'city'; text: string } | null>(null);
  const form = useRef<HTMLFormElement>(null);
  const fail = (on: 'qty' | 'city', text: string) => { setError({ on, text }); (form.current!.elements.namedItem(on) as HTMLElement).focus(); };
  const [piece, setPiece] = useState(''); // one product, when the form was opened from its page
  // ?for=<collection or product address> picks what the quote is for
  useEffect(() => {
    const slug = new URLSearchParams(location.search).get('for'), p = PRODUCTS.find(x => x.slug === slug);
    const what = p ? `${p.name} (ref. ${refOf(p)})` : CATEGORIES.find(c => c.slug === slug)?.name;
    if (p) setPiece(what!);
    if (what) setF(x => ({ ...x, what }));
  }, []);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => { setF({ ...f, [k]: e.target.value }); if (error?.on === k) setError(null); };
  const qty = Math.floor(Number(f.qty));
  const summary = `${qty > 0 ? `${qty} × ` : ''}${f.what}${f.city ? ` delivered to ${f.city}` : ''}${f.date ? ` by ${new Date(f.date).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })}` : ''}`;
  const send = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const mail = (e.nativeEvent as SubmitEvent).submitter?.getAttribute('value') === 'email';
    if (!(qty > 0 && qty <= 100000)) return fail('qty', 'Enter a quantity from 1 to 100,000.');
    if (!f.city.trim()) return fail('city', 'Enter your city and country so we can include delivery.');
    setError(null);
    const text = `Hi, I'd like a bulk quote:\n${summary}.${f.basis ? `\nPrice basis: ${f.basis}` : ''}${f.note ? `\nNotes: ${f.note}` : ''}`;
    if (mail) location.href = `mailto:${SITE.email}?subject=${encodeURIComponent('Bulk quote')}&body=${encodeURIComponent(text)}`;
    else open(wa(text), '_blank', 'noopener');
  };
  return (
    <form className="quote-card" ref={form} onSubmit={send} noValidate>
      <label className="field">What do you need?
        <select value={f.what} onChange={set('what')}>
          {piece && <option>{piece}</option>}
          <option>Mixed order</option>
          {GROUPS.map(g => <optgroup key={g.label} label={g.label}>{g.list.map(c => <option key={c.slug}>{c.name}</option>)}</optgroup>)}
        </select>
      </label>
      <div className="field-row">
        <label className="field">Quantity<input type="number" inputMode="numeric" min={1} name="qty" placeholder="e.g. 25" aria-invalid={error?.on === 'qty'} aria-describedby={error ? 'quote-error' : undefined} value={f.qty} onChange={set('qty')} /></label>
        <label className="field">City and country<input name="city" autoComplete="off" aria-invalid={error?.on === 'city'} aria-describedby={error ? 'quote-error' : undefined} value={f.city} onChange={set('city')} placeholder="Dubai, UAE" /></label>
      </div>
      {error && <p className="form-error" id="quote-error" role="alert">{error.text}</p>}
      <details className="quote-more">
        <summary>Add a date, price terms or notes</summary>
        <div className="field-row">
          <label className="field">Needed by<input type="date" value={f.date} onChange={set('date')} /></label>
          <label className="field">What the price should cover
            <select value={f.basis} onChange={set('basis')}><option value="">Not sure yet</option>{BASES.map(b => <option key={b}>{b}</option>)}</select>
          </label>
        </div>
        <label className="field">Notes<textarea rows={2} value={f.note} onChange={set('note')} placeholder="Finish, sizes, venue…" /></label>
      </details>
      <div className="quote-summary" aria-live="polite"><b>Your request</b><br />{summary}</div>
      <button className="btn btn-primary btn-block" type="submit">Continue on WhatsApp</button>
      <button className="btn btn-secondary btn-block" type="submit" value="email">Continue by email</button>
      <p className="quote-hint">This opens a message with your request filled in. Check it, then send it.</p>
    </form>
  );
}

/* Chandelier size guide, imperial and metric. k scales each drawing against the 30 in piece (18/30 ≈ .62, 24/30 = .8). */
const SIZES = [
  { size: '18 in', cm: '46 cm', room: 'Up to 10 × 10 ft', roomM: '3 × 3 m', ceiling: '8–9 ft', ceilingM: '2.4–2.7 m', fits: 'Bedrooms, passages, prayer rooms', k: .62 },
  { size: '24 in', cm: '61 cm', room: '10 × 12 to 14 × 14 ft', roomM: '3 × 3.7 to 4.3 × 4.3 m', ceiling: '9–10 ft', ceilingM: '2.7–3 m', fits: 'Living and dining rooms', k: .8 },
  { size: '30 in +', cm: '76 cm +', room: '14 × 16 ft and larger', roomM: '4.3 × 4.9 m and larger', ceiling: '10 ft +', ceilingM: '3 m +', fits: 'Double-height halls, lobbies, venues', k: 1 },
];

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
            <p className="kicker">Chandelier size</p>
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
          <Link className="btn btn-secondary" href="/shop/metal-lighting/?type=Pendant%20%2F%20Chandelier">Shop chandeliers</Link>
        </div>
      </div>
    </div>
  );
}
