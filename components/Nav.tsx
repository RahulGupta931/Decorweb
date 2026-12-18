'use client';
import { Fragment, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import Slot from './Slot';
import Hairline from './Hairline';
import { useBag } from './Bag';
import { CATEGORIES, FESTIVE, FIGURE, GROUPS, PRODUCTS, SITE, wa, tel, categoryOf, productsIn, type Group, type Product } from '@/lib/data';

type Menu = Group | null;
/* one-tap searches shown before typing; each finds several pieces in the catalogue */
const POPULAR = ['Brass', 'Ceramic', 'Terracotta', 'Sheesham', 'Planter', 'Marble'];

/* photos: slugs with a real photo (worked out at build time), so the menus show photographed pieces first */
export default function Nav({ photos = [] }: { photos?: string[] }) {
  const [menu, setMenu] = useState<Menu>(null);
  const [peek, setPeek] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [search, setSearch] = useState(false);
  const [term, setTerm] = useState('');
  const { items, setOpen } = useBag();
  const router = useRouter();
  const path = usePathname();
  const count = items.reduce((n, i) => n + i.qty, 0);
  // underline the section you're in: the page's own link, or the group of the collection or product shown
  const [, root, leaf] = (path ?? '').split('/');
  const here = (href: string) => (path === href || path + '/' === href ? 'page' : undefined);
  const inGroup = CATEGORIES.find(c => c.slug === (root === 'product' ? PRODUCTS.find(p => p.slug === leaf)?.category : root === 'shop' ? leaf : ''))?.group;
  const header = useRef<HTMLElement>(null);
  const [top, setTop] = useState(0);
  // the drawer starts under the header, wherever the announcement bar has scrolled it
  useEffect(() => { if (mobile && header.current) setTop(header.current.getBoundingClientRect().bottom); }, [mobile]);

  useEffect(() => { setMenu(null); setMobile(false); setSearch(false); }, [path]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setMenu(null); setMobile(false); setSearch(false); } };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, []);

  const photosFirst = (list: Product[]) => [...list.filter(p => photos.includes(p.slug)), ...list.filter(p => !photos.includes(p.slug))];
  const top3 = (list: Product[]) => photosFirst(list).slice(0, 3);

  // search as you type: every word must appear in the piece's name, tagline, material, collection or description
  const words = term.toLowerCase().split(/\s+/).filter(Boolean);
  const hits = words.length ? photosFirst(PRODUCTS.filter(p => words.every(w => `${p.name} ${p.tagline} ${p.material} ${categoryOf(p).name} ${p.description}`.toLowerCase().includes(w)))) : [];
  const cats = CATEGORIES.filter(c => words.every(w => c.name.toLowerCase().includes(w)));
  // the catalog reads ?q= only when it loads, so a search from the catalog itself reloads it
  const goSearch = (q: string) => {
    const url = `/catalog/?q=${encodeURIComponent(q)}`;
    setSearch(false);
    if (path?.replace(/\/$/, '') === '/catalog') location.assign(url); else router.push(url);
  };
  // photographed pieces when the group has three; otherwise one per collection, so the three drawings differ
  const featuredIn = (group: Group) => {
    const pics = PRODUCTS.filter(p => categoryOf(p).group === group && photos.includes(p.slug));
    return pics.length >= 3 ? pics.slice(0, 3) : CATEGORIES.filter(c => c.group === group).flatMap(c => productsIn(c.slug).slice(0, 1)).slice(0, 3);
  };
  const tile = (p: Product) => (
    <Link key={p.slug} href={`/product/${p.slug}/`} className="mega-tile">
      <Slot name={`${p.slug}-1`} art={categoryOf(p).art} label={false} />
      <span className="mega-tile-cat">{categoryOf(p).name}</span>
      <span className="mega-tile-name">{p.name}</span>
      <span className="mega-tile-line">{p.tagline}</span>
    </Link>
  );

  /* desktop menu: the group's collections (each with its drawing) on the left; pointing at one shows three of its pieces;
     quick links and a trade card on the right, so no column ends in empty space */
  const mega = (group: Group) => {
    const links = [...CATEGORIES.filter(c => c.group === group), ...(group === 'Decor' ? [FESTIVE] : [])];
    const on = links.find(l => l.slug === peek);
    const shown = on ? top3(productsIn(on.slug)) : featuredIn(group);
    const open = menu === group;
    return (
      <div className={`mega ${open ? 'open' : ''}`} id={`mega-${group}`}>
        <div className="mega-inner">
          <div className="mega-col" onMouseLeave={() => setPeek(null)}>
            <p className="t-caption muted">Shop {group}</p>
            <ul className="mega-list">
              {links.map(c => (
                <li key={c.slug}>
                  <Link href={`/shop/${c.slug}/`} onMouseEnter={() => setPeek(c.slug)} onFocus={() => setPeek(c.slug)} aria-current={on?.slug === c.slug || undefined}>
                    <span className="mega-ico" aria-hidden="true">{open && <Hairline name={FIGURE[c.art]} />}</span>
                    <span className="mega-list-text"><b>{c.name}</b><small>{productsIn(c.slug).length} pieces · {c.line}</small></span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link className="hd-link mega-all" href={`/catalog/?cat=${links.filter(l => l.slug !== 'festive').map(l => l.slug).join(',')}`}>Shop all {group.toLowerCase()}</Link>
          </div>
          <div className="mega-col">
            <div className="mega-head">
              <p className="t-caption muted">{on ? on.name : `Featured in ${group.toLowerCase()}`}</p>
              {on && <Link className="hd-link" href={`/shop/${on.slug}/`}>View all {productsIn(on.slug).length}</Link>}
            </div>
            <div className="mega-tiles" key={on?.slug ?? group}>{shown.map(tile)}</div>
          </div>
          <div className="mega-col">
            <p className="t-caption muted">Quick links</p>
            <ul className="mega-small">
              <li><Link href="/catalog/">Full catalog</Link></li>
              <li><Link href="/#bulk">Bulk &amp; dealer orders</Link></li>
              <li><a href="/arsha-export-catalogue.pdf" download>Download catalogue (PDF)</a></li>
              <li><Link href="/contact/">Contact us</Link></li>
              <li><a href={tel(SITE.phone)}>Call {SITE.phone}</a></li>
            </ul>
            <div className="mega-card">
              <b>Buying for a store or export?</b>
              <span>Dealer and export prices on every collection, with a video of any piece on WhatsApp.</span>
              <a className="btn btn-gold btn-sm" href={wa(`Hi, I'd like dealer / export prices for your ${group.toLowerCase()} collection.`)} target="_blank" rel="noopener">Get trade prices</a>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      <Announce />
      <header ref={header} className={`nav ${menu || search ? 'nav-open' : ''}`} onMouseLeave={() => setMenu(null)}>
        <div className="nav-row">
          <Link href="/" className="nav-logo" aria-label={`${SITE.name} home`}>
            <img src="/brand/arsha-export-llp-logo.png" alt={SITE.name} />
          </Link>
          <nav className="nav-links" aria-label="Main">
            <Link href="/catalog/" aria-current={here('/catalog/')} onMouseEnter={() => setMenu(null)}>Catalog</Link>
            {GROUPS.map(g => (
              <button key={g} data-current={g === inGroup || undefined} aria-expanded={menu === g} aria-controls={`mega-${g}`} onMouseEnter={() => setMenu(g)} onClick={() => setMenu(menu === g ? null : g)}>{g}</button>
            ))}
            <Link href="/shop/festive/" aria-current={here('/shop/festive/')} onMouseEnter={() => setMenu(null)}>Festive</Link>
            <Link href="/#bulk" onMouseEnter={() => setMenu(null)}>Bulk Orders</Link>
            <Link href="/about/" aria-current={here('/about/')} onMouseEnter={() => setMenu(null)}>About</Link>
            <Link href="/contact/" aria-current={here('/contact/')} onMouseEnter={() => setMenu(null)}>Contact</Link>
          </nav>
          <div className="nav-icons">
            <a className="icon-btn nav-desk" href={tel(SITE.phone)} aria-label={`Call ${SITE.phone}`}>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" /></svg>
            </a>
            <button className="icon-btn" aria-label="Search" onClick={() => { setSearch(!search); setMenu(null); setTerm(''); }}>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
            </button>
            <button className="icon-btn bag-btn" aria-label={`Enquiry bag, ${count} items`} onClick={() => setOpen(true)}>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>
              {count > 0 && <span className="bag-count">{count}</span>}
            </button>
            <a className="btn btn-dark nav-cta nav-desk" href={wa()} target="_blank" rel="noopener">Enquire</a>
            <button className="icon-btn nav-burger" aria-label="Menu" aria-expanded={mobile} onClick={() => setMobile(!mobile)}>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">{mobile ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 9h16M4 15h16" />}</svg>
            </button>
          </div>
        </div>
        {GROUPS.map(g => <Fragment key={g}>{mega(g)}</Fragment>)}
        <div className={`mega ${search ? 'open' : ''}`}>
          <form className="mega-inner search-form" role="search" onSubmit={e => { e.preventDefault(); goSearch(term.trim()); }}>
            <div className="search-field">
              <label className="sr-only" htmlFor="site-search">Search products</label>
              <input id="site-search" name="q" placeholder="Search jhumars, lamps, diyas…" autoComplete="off" autoFocus={search} key={String(search)} value={term} onChange={e => setTerm(e.target.value)} />
              {term && (
                <button type="button" className="search-clear" aria-label="Clear search" onClick={() => setTerm('')}>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
                </button>
              )}
            </div>
            {!words.length && (
              <div className="search-tags">
                <span className="kicker">Popular</span>
                {POPULAR.map(t => <button key={t} type="button" onClick={() => setTerm(t)}>{t}</button>)}
              </div>
            )}
            {words.length > 0 && (
              <div className="search-pop" aria-live="polite">
                <div className="search-head">
                  <span className="kicker">{hits.length ? `${hits.length} ${hits.length === 1 ? 'piece' : 'pieces'}` : 'No matches'}</span>
                  {hits.length > 0 && <button type="submit" className="hd-link">See all in the catalog</button>}
                </div>
                {hits.length ? <div className="search-strip">{hits.slice(0, 10).map(p => (
                  <Link key={p.slug} href={`/product/${p.slug}/`}>
                    <span className={`search-ico ${photos.includes(p.slug) ? 'is-photo' : ''}`} aria-hidden="true">
                      {photos.includes(p.slug) ? <Slot name={`${p.slug}-1`} label={false} /> : <Hairline name={FIGURE[categoryOf(p).art]} />}
                    </span>
                    <span>{p.name}</span>
                    <small>{categoryOf(p).name}</small>
                  </Link>
                ))}</div> : (
                  <p className="search-none">Nothing online matches “{term.trim()}”. The workshop makes more than we show: <a className="link-inline" href={wa(`Hi, I'm looking for: ${term.trim()}`)} target="_blank" rel="noopener">ask us on WhatsApp</a>.</p>
                )}
              </div>
            )}
            {cats.length > 0 && (
              <div className="search-pop">
                <div className="search-head"><span className="kicker">Collections</span></div>
                {/* each collection with its line drawing; the drawings mount only once search is open */}
                <div className="search-strip">
                  {cats.map(c => (
                    <Link key={c.slug} href={`/shop/${c.slug}/`}>
                      <span className="search-ico" aria-hidden="true">{search && <Hairline name={FIGURE[c.art]} />}</span>
                      <span>{c.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </form>
        </div>
      </header>
      <div className={`scrim ${menu || search ? 'on' : ''}`} onClick={() => { setMenu(null); setSearch(false); }} />
      <div className={`mobile-menu ${mobile ? 'open' : ''}`} inert={!mobile} style={top ? { top } : undefined}>
        <ul>
          <li><Link href="/">Home</Link></li>
          <li><Link href="/catalog/">Full catalog</Link></li>
        </ul>
        {GROUPS.map(g => {
          const links = [...CATEGORIES.filter(c => c.group === g), ...(g === 'Decor' ? [{ slug: 'festive', name: 'Festive Collection' }] : [])];
          // pointing at a collection shows three of its pieces; otherwise the group's featured ones
          const shown = peek && links.some(l => l.slug === peek) ? top3(productsIn(peek)) : featuredIn(g);
          return (
            <div key={g} className="mobile-group" onMouseLeave={() => setPeek(null)}>
              <p className="t-caption">{g}</p>
              <ul className="mobile-sub">
                {links.map(l => <li key={l.slug}><Link href={`/shop/${l.slug}/`} onMouseEnter={() => setPeek(l.slug)} onFocus={() => setPeek(l.slug)}>{l.name}</Link></li>)}
              </ul>
              <div className="mobile-tiles">{shown.map(tile)}</div>
            </div>
          );
        })}
        <ul>
          <li><Link href="/#bulk">Bulk Orders</Link></li>
          <li><Link href="/about/">About</Link></li>
          <li><Link href="/contact/">Contact</Link></li>
        </ul>
        <div className="mobile-contact">
          <a className="btn btn-primary btn-block" href={wa()} target="_blank" rel="noopener">Chat on WhatsApp</a>
          <a className="btn btn-secondary btn-block" href={tel(SITE.phone)}>Call {SITE.phone}</a>
          <a className="link-inline t-caption" href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </div>
      </div>
    </>
  );
}

/* Announcement bar: rotates every 5 s, holds still on hover or focus, and can be closed for the visit. */
function Announce() {
  const list = SITE.announcements;
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  const [closed, setClosed] = useState(false);
  useEffect(() => { setClosed(sessionStorage.getItem('announce-closed') === '1'); }, []);
  useEffect(() => {
    if (hold || closed || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setI(n => (n + 1) % list.length), 5000);
    return () => clearInterval(t);
  }, [hold, closed, list.length]);
  if (closed) return null;
  return (
    <div className="announce t-caption" role="region" aria-label="Announcements"
      onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
      <div className="announce-track">
        {list.map((a, n) => (
          <p key={a.text} className={n === i ? 'on' : n === (i + list.length - 1) % list.length ? 'out' : ''} aria-hidden={n !== i}>
            {a.text} <Link className="link-inline" href={a.href} tabIndex={n === i ? 0 : -1}>{a.cta} ›</Link>
          </p>
        ))}
      </div>
      <div className="announce-dots" aria-hidden="true">{list.map((a, n) => <span key={a.text} className={n === i ? 'on' : ''} />)}</div>
      <button className="announce-close" aria-label="Close announcements" onClick={() => { sessionStorage.setItem('announce-closed', '1'); setClosed(true); }}>
        <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
      </button>
    </div>
  );
}
