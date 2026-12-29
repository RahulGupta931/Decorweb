'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import Slot from './Slot';
import Hairline from './Hairline';
import { useBag } from './Bag';
import { CATEGORIES, PRODUCTS, RANGES, SITE, wa, tel, artOf, categoryOf, countOf, optionsOf, productsIn, rangeHref, type Product, type Range } from '@/lib/data';

/* pages about the company, not the products: beside the products menu on desktop, at the end of the menu on phones and tablets */
const PAGES = [{ href: '/showroom/', label: '3D showroom' }, { href: '/trade/', label: 'Bulk & export' }, { href: '/about/', label: 'About' }, { href: '/faq/', label: 'Help' }, { href: '/contact/', label: 'Contact' }];
/* one-tap searches shown before typing; each finds several pieces in the catalogue */
const POPULAR = ['Brass', 'Ceramic', 'Terracotta', 'Shade', 'Planter', 'Marble'];

/* photos: product slugs and nav-<collection> pictures with a real photo (worked out at build time), so the menus show photographed pieces first */
export default function Nav({ photos = [] }: { photos?: string[] }) {
  const [menu, setMenu] = useState(false);
  const [last, setLast] = useState<Range>(RANGES[0]); // the range the panel shows
  const [mobile, setMobile] = useState(false);
  const [search, setSearch] = useState(false);
  const [term, setTerm] = useState('');
  const { items, setOpen } = useBag();
  const router = useRouter();
  const path = usePathname();
  const count = items.reduce((n, i) => n + i.qty, 0);
  // underline where you are: the range of the collection or product shown, or the catalog
  const [, root, leaf] = (path ?? '').split('/');
  const cat = root === 'product' ? PRODUCTS.find(p => p.slug === leaf)?.category : root === 'shop' ? leaf : '';
  const inRange = RANGES.find(r => r.cats.some(c => c.slug === cat))?.id;
  const header = useRef<HTMLElement>(null);
  const [top, setTop] = useState(0);
  // the drawer starts under the header, wherever the announcement bar has scrolled it
  useEffect(() => { if (mobile && header.current) setTop(header.current.getBoundingClientRect().bottom); }, [mobile]);

  // on the home page the bar is clear and lies on the banner, until the page is scrolled or a panel opens
  const [away, setAway] = useState(false);
  useEffect(() => { const at = () => setAway(scrollY > 8); at(); addEventListener('scroll', at, { passive: true }); return () => removeEventListener('scroll', at); }, []);
  const clear = path === '/' && !away && !menu && !search && !mobile;

  useEffect(() => { setMenu(false); setMobile(false); setSearch(false); }, [path]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setMenu(false); setMobile(false); setSearch(false); } };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, []);

  const photosFirst = (list: Product[]) => [...list.filter(p => photos.includes(p.slug)), ...list.filter(p => !photos.includes(p.slug))];
  // opens on the range of the page you are on
  const show = () => { if (!menu) setLast(RANGES.find(r => r.id === inRange) ?? last); setMenu(true); setSearch(false); };

  // search as you type: every word must appear in the piece's name, tagline, material, collection or description
  const words = term.toLowerCase().split(/\s+/).filter(Boolean);
  const hits = words.length ? photosFirst(PRODUCTS.filter(p => words.every(w => `${p.name} ${p.tagline} ${p.material} ${categoryOf(p).name} ${p.type ?? ''} ${p.description} ${Object.values(p.specs).join(' ')}`.toLowerCase().includes(w)))) : [];
  const cats = CATEGORIES.filter(c => words.every(w => c.name.toLowerCase().includes(w)));
  // the catalog reads ?q= only when it loads, so a search from the catalog itself reloads it
  const goSearch = (q: string) => {
    const url = `/catalog/?q=${encodeURIComponent(q)}`;
    setSearch(false);
    if (path?.replace(/\/$/, '') === '/catalog') location.assign(url); else router.push(url);
  };
  /* Type links are plain links: the catalog reads its filters from the URL only when it loads. */
  const options = (r: Range) => optionsOf(r, photos);
  const opts = options(last);
  const openSearch = () => { setSearch(!search); setMenu(false); setMobile(false); setTerm(''); };
  const piece = root === 'product' ? PRODUCTS.find(p => p.slug === leaf) : undefined;
  const tools = (<>
    <button className="icon-btn" aria-label={`Search ${PRODUCTS.length} pieces`} aria-expanded={search} onClick={openSearch}><SearchIcon /></button>
    <button className="icon-btn bag-btn" aria-label={`Enquiry bag, ${count} items`} onClick={() => setOpen(true)}>
      <BagIcon />{count > 0 && <span className="bag-count">{count}</span>}
    </button>
  </>);

  return (
    <>
      <Announce />
      <header ref={header} className={`nav ${menu || search ? 'nav-open' : ''} ${clear ? 'nav-clear' : ''}`} onMouseLeave={() => setMenu(false)}>
        <div className="nav-row">
          <Link href="/" className="nav-logo" aria-label={`${SITE.name} home`}>
            <img src="/brand/arsha-export-llp-logo.png" alt={SITE.name} />
          </Link>
          <nav className="nav-pages" aria-label="Main">
            {/* the mouse opens it by pointing, so a click must not close it again; the keyboard (detail 0) toggles */}
            <button data-current={['catalog', 'shop', 'product'].includes(root) || undefined} aria-expanded={menu} aria-controls="mega" onMouseEnter={show} onClick={e => (e.detail === 0 && menu ? setMenu(false) : show())}>Products<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button>
            {PAGES.map(l => <Link key={l.href} href={l.href} aria-current={path === l.href ? 'page' : undefined} onMouseEnter={() => setMenu(false)}>{l.label}</Link>)}
          </nav>
          <div className="nav-icons">
            <a className="icon-btn nav-call" href={tel(SITE.phone)} aria-label={`Call ${SITE.phone}`}>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" /></svg>
            </a>
            {tools}
            <a className="btn btn-dark nav-cta" href={wa()} target="_blank" rel="noopener">Enquire</a>
            <button className="icon-btn nav-burger" aria-label="Menu" aria-expanded={mobile} onClick={() => { setMobile(!mobile); setSearch(false); }}>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">{mobile ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}</svg>
            </button>
          </div>
        </div>

        {/* desktop: one panel for all products. The six ranges on the left, what the chosen one holds on the right */}
        <div id="mega" className={`mega ${menu ? 'open' : ''}`} inert={!menu}>
          <div className="mega-inner">
            <div className="mega-side">
              <ul className="mega-ranges">
                {RANGES.map(r => (
                  <li key={r.id}><a href={rangeHref(r)} data-on={r === last || undefined} onMouseEnter={() => setLast(r)} onFocus={() => setLast(r)}><b>{r.name}</b><small>{r.cats.length > 1 ? `${r.cats.length} collections` : countOf(r.cats[0].slug)}</small></a></li>
                ))}
              </ul>
              <div className="mega-foot">
                <Link className="btn btn-dark" href="/catalog/">Full catalog, {PRODUCTS.length} pieces</Link>
                <p><a href="/arsha-export-catalogue.pdf" download>Download PDF</a>
                <a href={wa(`Hi, I'd like dealer / export prices for your ${last.name.toLowerCase()} range.`)} target="_blank" rel="noopener">Get trade prices</a></p>
              </div>
            </div>
            {/* up to four pictures stand in one row; more make two rows, and an odd first one takes both */}
            <ul key={last.id} className="mega-grid" data-rows={opts.length > 4 ? 2 : 1} data-lead={(opts.length > 4 && opts.length % 2 === 1) || undefined} style={{ '--n': opts.length > 4 ? Math.ceil(opts.length / 2) : opts.length } as React.CSSProperties}>
              {opts.map(o => (
                <li key={o.key}>
                  <a href={o.href}>{o.img ? <Slot name={o.img} art={o.art} label={false} /> : <Hairline name={o.art} className="mega-fig" />}<b>{o.name}</b></a>
                  {o.types.length > 0 ? <p>{o.types.map(t => <a key={t.t} href={t.href}>{t.t}</a>)}</p> : <span>{o.note}</span>}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className={`mega ${search ? 'open' : ''}`} inert={!search}>
          <form className="mega-inner search-form" role="search" onSubmit={e => { e.preventDefault(); goSearch(term.trim()); }}>
            <div className="search-field">
              <label className="sr-only" htmlFor="site-search">Search products</label>
              <input id="site-search" name="q" placeholder="Search name or material" autoComplete="off" autoFocus={search} key={String(search)} value={term} onChange={e => setTerm(e.target.value)} />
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
                      {photos.includes(p.slug) ? <Slot name={`${p.slug}-1`} label={false} /> : <Hairline name={artOf(p)} />}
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
                      <span className="search-ico" aria-hidden="true">{search && <Hairline name={c.art} />}</span>
                      <span>{c.name}</span>
                    </Link>
                  ))}
                  {!words.length && (
                    <Link href="/catalog/">
                      <span className="search-ico search-all" aria-hidden="true">{PRODUCTS.length}</span>
                      <span>Full catalog</span>
                    </Link>
                  )}
                </div>
              </div>
            )}
          </form>
        </div>
      </header>
      <div className={`scrim ${menu || search || mobile ? 'on' : ''}`} onClick={() => { setMenu(false); setSearch(false); setMobile(false); }} />

      {/* phones and tablets: a row per range that opens to its options */}
      <div className={`mobile-menu ${mobile ? 'open' : ''}`} inert={!mobile} style={top ? { top } : undefined}>
        <ul className="mm-ranges">
          {RANGES.map(r => (
            <li key={r.id}>
              <details name="range">
                <summary>
                  <span className="mm-pic">{mobile && <Hairline name={r.art} icon />}</span>
                  <span className="mm-name"><b>{r.name}</b><small>{r.cats.length > 1 ? `${r.cats.length} collections` : countOf(r.cats[0].slug)}</small></span>
                </summary>
                <ul className="mm-options">
                  <li className="mm-all"><a href={rangeHref(r)}>All {r.name}</a></li>
                  {options(r).map(o => (
                    <li key={o.key} className={o.types.length ? 'has-types' : undefined}>
                      <a href={o.href}>{o.name}</a>
                      {o.types.length > 0 && <p>{o.types.map(t => <a key={t.t} href={t.href}>{t.t}</a>)}</p>}
                    </li>
                  ))}
                </ul>
              </details>
            </li>
          ))}
        </ul>
        <ul className="mm-links">
          <li><Link href="/catalog/">Full catalog</Link></li>
          {[{ href: '/saved/', label: 'Saved pieces' }, ...PAGES].map(l => <li key={l.href}><Link href={l.href} onClick={() => setMobile(false)}>{l.label}</Link></li>)}
        </ul>
        <div className="mobile-contact">
          <a className="btn btn-primary" href={wa()} target="_blank" rel="noopener">Chat on WhatsApp</a>
          <a className="btn btn-secondary" href={tel(SITE.phone)}>Call {SITE.phone}</a>
        </div>
      </div>

      {/* phones: the five things people reach for, under the thumb */}
      <nav className="tabs" aria-label="Quick links">
        <Link href="/" aria-current={!root ? 'page' : undefined}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11 12 4l8 7v9h-6v-6h-4v6H4z" /></svg>Home</Link>
        <Link href="/catalog/" aria-current={root === 'catalog' || root === 'shop' ? 'page' : undefined}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" /></svg>Catalog</Link>
        <button aria-expanded={search} onClick={() => { if (!search) scrollTo({ top: 0 }); openSearch(); }}><SearchIcon />Search</button>
        <button onClick={() => setOpen(true)} aria-label={`Enquiry bag, ${count} items`}><BagIcon />Bag{count > 0 && <span className="bag-count">{count}</span>}</button>
        <a href={wa(piece ? `Hi, I'm interested in the ${piece.name}.` : undefined)} target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.2-4A8 8 0 1 1 8.400 19zM9 9c0 3.500 2.500 6 6 6l1-1.800-2-1-1 .9c-1-.4-1.700-1.100-2.100-2.100l.9-1-1-2z" /></svg>WhatsApp</a>
      </nav>
    </>
  );
}

const SearchIcon = () => <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>;
const BagIcon = () => <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>;

/* Top bar: the announcement rotates every 5 s and holds still on hover or focus. It can be closed for the visit. */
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
  return (
    <div className={`announce t-caption ${closed ? 'is-closed' : ''}`} role="region" aria-label="Announcements"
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
