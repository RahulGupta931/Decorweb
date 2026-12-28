'use client';
import { createContext, useContext, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Slot from './Slot';
import { PRODUCTS, SITE, artOf, refOf, wa } from '@/lib/data';

/* Enquiry bag: customers collect products, then send the whole list on WhatsApp. Saved in the browser. */
export type BagItem = { slug: string; finish: string; size: string; qty: number };
type Bag = { items: BagItem[]; add: (i: BagItem) => void; setQty: (i: number, q: number) => void; remove: (i: number) => void; clear: () => void; open: boolean; setOpen: (o: boolean) => void; saved: string[]; toggleSave: (slug: string) => void; clearSaved: () => void; ready: boolean };

const Ctx = createContext<Bag | null>(null);
export const useBag = () => useContext(Ctx)!;
const KEY = 'decor-bag', SAVED = 'decor-saved';

export function BagProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<BagItem[]>([]);
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState<string[]>([]);
  const [ready, setReady] = useState(false); // storage read: until then the Saved page must not say it is empty
  useEffect(() => {
    try { setSaved((JSON.parse(localStorage.getItem(SAVED) || '[]') as string[]).filter(s => PRODUCTS.some(p => p.slug === s))); } catch { /* corrupt storage: start empty */ }
    setReady(true);
    try { setItems((JSON.parse(localStorage.getItem(KEY) || '[]') as BagItem[]).filter(i => PRODUCTS.some(p => p.slug === i.slug))); } catch { /* corrupt storage: start empty */ }
  }, []);
  const save = (next: BagItem[]) => { setItems(next); localStorage.setItem(KEY, JSON.stringify(next)); };
  const keep = (next: string[]) => { setSaved(next); localStorage.setItem(SAVED, JSON.stringify(next)); };
  const bag: Bag = {
    items, open, setOpen,
    // functional update: several adds in one click (a room set) must each see the last one
    add: item => {
      setItems(prev => {
        const i = prev.findIndex(x => x.slug === item.slug && x.finish === item.finish && x.size === item.size);
        const next = i < 0 ? [...prev, item] : prev.map((x, j) => (j === i ? { ...x, qty: x.qty + item.qty } : x));
        localStorage.setItem(KEY, JSON.stringify(next));
        return next;
      });
      setOpen(true);
    },
    setQty: (i, q) => save(items.map((x, j) => (j === i ? { ...x, qty: Math.max(1, Math.min(9999, q || 1)) } : x))),
    remove: i => save(items.filter((_, j) => j !== i)),
    clear: () => save([]),
    saved, ready,
    toggleSave: slug => keep(saved.includes(slug) ? saved.filter(s => s !== slug) : [slug, ...saved]),
    clearSaved: () => keep([]),
  };
  return <Ctx.Provider value={bag}>{children}<BagDrawer /></Ctx.Provider>;
}

function BagDrawer() {
  const { items, open, setOpen, setQty, remove, clear } = useBag();
  const closeBtn = useRef<HTMLButtonElement>(null);
  // move focus into the drawer when it opens, and back to where it was when it closes
  useEffect(() => {
    if (!open) return;
    const back = document.activeElement as HTMLElement | null;
    const t = setTimeout(() => closeBtn.current?.focus(), 50);
    return () => { clearTimeout(t); back?.focus?.(); };
  }, [open]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [setOpen]);
  const pieces = items.reduce((n, i) => n + i.qty, 0);
  const message = 'Hi, I would like a quote for:\n' + items.map((it, n) => {
    const p = PRODUCTS.find(x => x.slug === it.slug)!;
    return `${n + 1}. ${p.name}, ref. ${refOf(p)} (${it.finish}, ${it.size}) × ${it.qty}`;
  }).join('\n');
  return (
    <>
      <div className={`scrim bag-scrim ${open ? "on" : ""}`} onClick={() => setOpen(false)} />
      <aside className={`bag ${open ? 'open' : ''}`} aria-label="Enquiry bag" aria-hidden={!open} inert={!open}>
        <div className="bag-head">
          <h2 className="t-display-sm">Enquiry bag</h2>
          <button ref={closeBtn} className="icon-btn" onClick={() => setOpen(false)} aria-label="Close bag"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg></button>
        </div>
        {items.length === 0 ? (
          <div className="bag-empty">
            <p className="t-body-lg">Your bag is empty</p>
            <Link className="link-chevron" href="/catalog/" onClick={() => setOpen(false)}>Browse products</Link>
          </div>
        ) : (
          <>
            <ul className="bag-list">
              {items.map((it, i) => {
                const p = PRODUCTS.find(x => x.slug === it.slug)!;
                return (
                  <li key={`${it.slug}-${it.finish}-${it.size}`}>
                    <Slot name={`${p.slug}-1`} art={artOf(p)} missing={p.photos === 0} label={false} className="bag-thumb" />
                    <div className="bag-info">
                      <Link href={`/product/${p.slug}/`} onClick={() => setOpen(false)} className="bag-name">{p.name}</Link>
                      <span className="t-caption muted">{it.finish} · {it.size}</span>
                      <div className="bag-qty">
                        <label className="sr-only" htmlFor={`q${i}`}>Quantity</label>
                        <button onClick={() => setQty(i, it.qty - 1)} aria-label="Decrease">−</button>
                        <input id={`q${i}`} type="number" min={1} value={it.qty} onChange={e => setQty(i, +e.target.value)} />
                        <button onClick={() => setQty(i, it.qty + 1)} aria-label="Increase">+</button>
                        <button className="link-inline t-caption" onClick={() => remove(i)}>Remove</button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="bag-foot">
              <p className="t-caption muted">{items.length} {items.length === 1 ? 'product' : 'products'} · {pieces} {pieces === 1 ? 'piece' : 'pieces'}. We reply with prices, stock and delivery to your city and country.</p>
              <a className="btn btn-primary btn-block" href={wa(message)} target="_blank" rel="noopener">Send list on WhatsApp</a>
              <a className="btn btn-secondary btn-block" href={`mailto:${SITE.email}?subject=${encodeURIComponent('Quote request')}&body=${encodeURIComponent(message)}`}>Email the list</a>
              <button className="link-inline t-caption bag-clear" onClick={() => { if (confirm('Remove all items from the bag?')) clear(); }}>Clear bag</button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
