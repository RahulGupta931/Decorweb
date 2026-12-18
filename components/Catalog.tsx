'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import ProductCard from './ProductCard';
import ProductView from './ProductView';
import Slot from './Slot';
import Hairline from './Hairline';
import { useBag } from './Bag';
import { CATEGORIES, FESTIVE, FIGURE, PRODUCTS, ROOMS, SITE, allCollections, categoryOf, productsIn, wa, type Product } from '@/lib/data';

/* ============================================================
   Product catalog: search, faceted filters with counts, active chips, sort,
   grid / list view, grouped-by-category view, load more, quick view,
   shareable URLs (?q=&cat=&mat=…) and print / save as PDF.
   `category` locks it to one collection (category pages).
   photos: slugs with real photos (first under "Featured"); covers: picture per collection, both worked out at build time.
   Grids never leave a hole: a collection ends with a "view all" tile and the last page with an "ask us" tile,
   each spanning whatever is left of the row (--s3 in the 3-column grid, --s2 in the 2-column one).
   ============================================================ */

type Group = 'cat' | 'mat' | 'fin' | 'badge' | 'room';
type Filters = Record<Group, string[]>;
const GROUPS: Group[] = ['cat', 'mat', 'fin', 'badge', 'room'];
const TITLES: Record<Group, string> = { cat: 'Category', mat: 'Material', fin: 'Finish', badge: 'Highlights', room: 'Room' };
const SORTS = { featured: 'Featured', new: 'New first', 'name-asc': 'Name A–Z', 'name-desc': 'Name Z–A' } as const;
type Sort = keyof typeof SORTS;
const PAGE = 12;

const valuesOf: Record<Group, (p: Product) => string[]> = {
  cat: p => [p.category],
  mat: p => [p.material],
  fin: p => p.finishes.map(f => f.name),
  badge: p => p.badges,
  room: p => p.rooms,
};
const catName = (slug: string) => CATEGORIES.find(c => c.slug === slug)?.name ?? slug;
const empty = (): Filters => ({ cat: [], mat: [], fin: [], badge: [], room: [] });

function matches(p: Product, f: Filters, q: string[], skip?: Group) {
  if (!q.every(w => `${p.name} ${p.tagline} ${p.material} ${catName(p.category)} ${p.description}`.toLowerCase().includes(w))) return false;
  return GROUPS.every(g => g === skip || !f[g].length || valuesOf[g](p).some(v => f[g].includes(v)));
}

const fill = (n: number) => ({ '--s3': 3 - (n % 3), '--s2': 2 - (n % 2) }) as React.CSSProperties;

export default function Catalog({ category, photos = [], covers = {} }: { category?: string; photos?: string[]; covers?: Record<string, { img: string; photo: boolean }> }) {
  const params = useSearchParams();
  const base = category ? productsIn(category) : PRODUCTS;
  const groups = GROUPS.filter(g => !(category && g === 'cat'));

  /* state, seeded from the URL so filtered views can be shared */
  const [q, setQ] = useState(() => params.get('q') ?? '');
  const [f, setF] = useState<Filters>(() => {
    const out = empty();
    GROUPS.forEach(g => { out[g] = params.get(g)?.split(',').filter(Boolean) ?? []; });
    return out;
  });
  const [sort, setSort] = useState<Sort>(() => (params.get('sort') as Sort) in SORTS ? (params.get('sort') as Sort) : 'featured');
  const [view, setView] = useState<'grid' | 'list'>(() => (params.get('view') === 'list' ? 'list' : 'grid'));
  const [shown, setShown] = useState(PAGE);
  const [drawer, setDrawer] = useState(false);
  const [quick, setQuick] = useState<Product | null>(null);
  const [more, setMore] = useState<Group[]>([]);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const u = new URLSearchParams();
    if (q) u.set('q', q);
    GROUPS.forEach(g => f[g].length && u.set(g, f[g].join(',')));
    if (sort !== 'featured') u.set('sort', sort);
    if (view !== 'grid') u.set('view', view);
    history.replaceState(null, '', `${location.pathname}${u.size ? `?${u}` : ''}`);
    setShown(PAGE);
  }, [q, f, sort, view]);

  useEffect(() => {
    if (quick) dialog.current?.showModal(); else dialog.current?.close();
  }, [quick]);
  // The bag drawer opens after "Add to bag"; close quick view so the drawer isn't hidden behind the modal.
  const { open: bagOpen } = useBag();
  useEffect(() => { if (bagOpen) setQuick(null); }, [bagOpen]);

  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const results = useMemo(() => {
    const out = base.filter(p => matches(p, f, words));
    const byName = (a: Product, b: Product) => a.name.localeCompare(b.name);
    if (sort === 'name-asc') out.sort(byName);
    if (sort === 'name-desc') out.sort((a, b) => byName(b, a));
    if (sort === 'new') out.sort((a, b) => +b.badges.includes('New') - +a.badges.includes('New'));
    if (sort === 'featured') out.sort((a, b) => +photos.includes(b.slug) - +photos.includes(a.slug));
    return out;
  }, [base, f, q, sort, photos]); // eslint-disable-line react-hooks/exhaustive-deps

  /* facet options + live counts (count = results if you picked that option, other groups kept) */
  const facets = useMemo(() => groups.map(g => {
    const opts = [...new Set(base.flatMap(valuesOf[g]))];
    if (g === 'cat') opts.sort((a, b) => CATEGORIES.findIndex(c => c.slug === a) - CATEGORIES.findIndex(c => c.slug === b));
    else opts.sort();
    const pool = base.filter(p => matches(p, f, words, g));
    return { g, opts: opts.map(v => ({ v, n: pool.filter(p => valuesOf[g](p).includes(v)).length })) };
  }), [base, f, q]); // eslint-disable-line react-hooks/exhaustive-deps

  const toggle = (g: Group, v: string) => setF(prev => ({ ...prev, [g]: prev[g].includes(v) ? prev[g].filter(x => x !== v) : [...prev[g], v] }));
  const chips = GROUPS.flatMap(g => f[g].map(v => ({ g, v })));
  const clearAll = () => { setF(empty()); setQ(''); };
  const hex = (name: string) => base.flatMap(p => p.finishes).find(x => x.name === name)?.hex;
  const label = (g: Group, v: string) => (g === 'cat' ? catName(v) : v);

  /* grouped view: default browse state on the full catalog */
  const grouped = !category && sort === 'featured' && !f.cat.length;
  const sections = grouped ? CATEGORIES.map(c => ({ c, items: results.filter(p => p.category === c.slug) })).filter(s => s.items.length) : [];

  // highlight the jump link of the section in the middle of the screen
  const [active, setActive] = useState('');
  useEffect(() => {
    if (!grouped) return;
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-40% 0px -55% 0px' });
    document.querySelectorAll('.cat-section').forEach(s => io.observe(s));
    return () => io.disconnect();
  }, [grouped, sections.length]);

  const grid = (items: Product[], end?: React.ReactNode) => (
    <div className={view === 'list' ? 'plist' : 'pgrid catalog-grid'}>
      {items.map(p => <ProductCard key={p.slug} p={p} list={view === 'list'} onQuickView={setQuick} />)}
      {end}
    </div>
  );
  const ask = wa(`Hi, I'm looking for: ${q || chips.map(c => label(c.g, c.v)).join(', ') || 'a product'}`);

  return (
    <div className="catalog wide">
      {/* toolbar */}
      <div className="cat-toolbar">
        <div className="cat-search">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
          <label className="sr-only" htmlFor="cat-q">Search the catalog</label>
          <input id="cat-q" type="search" placeholder="Search by name, material or room" value={q} onChange={e => setQ(e.target.value)} />
        </div>
        <button className="btn btn-sm btn-quiet filters-btn" onClick={() => setDrawer(true)} aria-expanded={drawer} aria-controls="cat-filters">
          Filters{chips.length ? ` (${chips.length})` : ''}
        </button>
        <label className="sr-only" htmlFor="cat-sort">Sort by</label>
        <select id="cat-sort" className="cat-select" value={sort} onChange={e => setSort(e.target.value as Sort)}>
          {Object.entries(SORTS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <div className="seg" role="group" aria-label="View">
          <button aria-pressed={view === 'grid'} onClick={() => setView('grid')} aria-label="Grid view">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><rect x="3" y="3" width="8" height="8" rx="2" /><rect x="13" y="3" width="8" height="8" rx="2" /><rect x="3" y="13" width="8" height="8" rx="2" /><rect x="13" y="13" width="8" height="8" rx="2" /></svg>
          </button>
          <button aria-pressed={view === 'list'} onClick={() => setView('list')} aria-label="List view">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><rect x="3" y="4" width="18" height="4" rx="2" /><rect x="3" y="10" width="18" height="4" rx="2" /><rect x="3" y="16" width="18" height="4" rx="2" /></svg>
          </button>
        </div>
        <button className="btn btn-sm btn-quiet print-btn" onClick={() => print()}>Save as PDF</button>
      </div>

      <div className="cat-layout">
        {/* filters: sidebar on desktop, drawer on mobile */}
        <div className={`scrim filters-scrim ${drawer ? 'on' : ''}`} onClick={() => setDrawer(false)} />
        <aside id="cat-filters" className={`cat-filters ${drawer ? 'open' : ''}`} aria-label="Filters">
          <div className="cat-filters-head">
            <h2 className="t-display-sm">Filters</h2>
            <button className="icon-btn" onClick={() => setDrawer(false)} aria-label="Close filters"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg></button>
          </div>
          {category && (
            <div className="facet">
              <h3>Collections</h3>
              <Link className="facet-link" href="/catalog/">Full catalog</Link>
              {[...CATEGORIES, FESTIVE].map(c => <Link key={c.slug} className="facet-link" href={`/shop/${c.slug}/`} aria-current={c.slug === category ? 'page' : undefined}>{c.name}</Link>)}
            </div>
          )}
          {facets.map(({ g, opts }) => (
            <fieldset className="facet" key={g}>
              <legend>{TITLES[g]}</legend>
              {g === 'fin' ? (
                <div className="facet-swatches">
                  {opts.map(({ v, n }) => (
                    <button key={v} className="facet-swatch" aria-pressed={f.fin.includes(v)} disabled={!n && !f.fin.includes(v)} onClick={() => toggle('fin', v)} title={`${v} (${n})`}>
                      <span style={{ background: hex(v) }} />{v}
                    </button>
                  ))}
                </div>
              ) : (
                <>
                  {/* long lists show 8 + selected; "Show all" expands */}
                  {opts.filter(({ v }, i) => more.includes(g) || i < 8 || f[g].includes(v)).map(({ v, n }) => (
                    <label key={v} className={`facet-opt ${!n && !f[g].includes(v) ? 'is-empty' : ''}`}>
                      <input type="checkbox" checked={f[g].includes(v)} onChange={() => toggle(g, v)} />
                      <span>{label(g, v)}</span><span className="facet-n">{n}</span>
                    </label>
                  ))}
                  {opts.length > 8 && (
                    <button className="link-inline t-body-sm facet-more" onClick={() => setMore(m => (m.includes(g) ? m.filter(x => x !== g) : [...m, g]))}>
                      {more.includes(g) ? 'Show less' : `Show all ${opts.length}`}
                    </button>
                  )}
                </>
              )}
            </fieldset>
          ))}
          <div className="cat-filters-foot">
            <button className="btn btn-sm btn-quiet" onClick={clearAll}>Clear all</button>
            <button className="btn btn-sm btn-primary" onClick={() => setDrawer(false)}>Show {results.length} products</button>
          </div>
        </aside>

        {/* results */}
        <div className="cat-results">
          <div className="cat-status">
            <p className="t-body-sm muted" aria-live="polite">{results.length} {results.length === 1 ? 'product' : 'products'}{q && <> for “{q}”</>}</p>
            {/* phones and tablets: printing to PDF there is awkward or missing (in-app browsers), so they download the ready-made catalogue */}
            <a className="pdf-dl link-inline t-body-sm" href="/arsha-export-catalogue.pdf" download>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14" /></svg>Download catalogue (PDF)
            </a>
            {chips.length > 0 && (
              <div className="chips">
                {chips.map(({ g, v }) => (
                  <button key={g + v} className="chip" onClick={() => toggle(g, v)} aria-label={`Remove filter ${label(g, v)}`}>{label(g, v)} <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg></button>
                ))}
                <button className="link-inline t-body-sm" onClick={clearAll}>Clear all</button>
              </div>
            )}
          </div>

          {results.length === 0 ? (
            <div className="empty">
              <p className="t-body-lg">No products match these filters.</p>
              <p className="t-body-sm muted">Try removing a filter, or ask us: the showroom has far more than we show online.</p>
              <div className="ctas">
                <button className="btn btn-sm btn-secondary" onClick={clearAll}>Clear filters</button>
                <a className="btn btn-sm btn-primary" href={ask} target="_blank" rel="noopener">Ask on WhatsApp</a>
              </div>
            </div>
          ) : grouped ? (
            <>
              <nav className="jump" aria-label="Jump to category">
                {sections.map(s => <a key={s.c.slug} href={`#sec-${s.c.slug}`} aria-current={active === `sec-${s.c.slug}` ? 'true' : undefined}>{s.c.name} <span>{s.items.length}</span></a>)}
              </nav>
              {sections.map(s => {
                const cover = covers[s.c.slug];
                return (
                  <section key={s.c.slug} id={`sec-${s.c.slug}`} className="cat-section" aria-labelledby={`h-${s.c.slug}`}>
                    <div className="cat-section-head">
                      <h2 className="d-md" id={`h-${s.c.slug}`}>{s.c.name}</h2>
                      <span className="t-body-sm muted">{s.items.length} {s.items.length === 1 ? 'piece' : 'pieces'}</span>
                    </div>
                    {grid(s.items, (
                      <Link className={`ctile cat-fill ${cover?.photo ? 'is-photo' : ''}`} href={`/shop/${s.c.slug}/`} style={fill(s.items.length)}>
                        {cover && <Slot name={cover.img} alt="" art={s.c.art} label={false} />}
                        <span className="ctile-text"><b>All {s.c.name}</b><small>{s.c.line}</small></span>
                        <span className="ctile-go" aria-hidden="true">→</span>
                      </Link>
                    ))}
                  </section>
                );
              })}
            </>
          ) : (
            <>
              {grid(results.slice(0, shown), shown >= results.length && (
                <a className="ctile ctile-all cat-fill" href={ask} target="_blank" rel="noopener" style={fill(results.length)}>
                  <span className="ctile-text"><b>Can’t find it?</b><small>The workshop makes more than we show online. Ask us on WhatsApp.</small></span>
                  <span className="ctile-go" aria-hidden="true">→</span>
                </a>
              ))}
              {shown < results.length && (
                <div className="load-more">
                  <p className="t-caption muted">Showing {shown} of {results.length}</p>
                  <div className="progress"><span style={{ width: `${(shown / results.length) * 100}%` }} /></div>
                  <button className="btn btn-secondary" onClick={() => setShown(s => s + PAGE)}>Load more</button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* quick view */}
      <dialog ref={dialog} className="qv" aria-labelledby="qv-title" onClose={() => setQuick(null)} onClick={e => e.target === dialog.current && setQuick(null)}>
        {quick && (
          <>
            <button className="icon-btn qv-close" onClick={() => setQuick(null)} aria-label="Close"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg></button>
            <ProductView p={quick} compact />
          </>
        )}
      </dialog>

      {/* save as PDF: a catalogue sheet of everything listed (no paging), grouped by collection; only on paper */}
      <div className="print-sheet">
        <header className="ps-head">
          <img src="/brand/logo.webp" alt={SITE.name} width={300} height={111} />
          <p className="ps-contact">
            <b>{SITE.name}</b>
            <span>{SITE.tagline}, Noida, India</span>
            <span>WhatsApp {SITE.phone}</span>
            <span>{SITE.email} · {SITE.url.replace(/^https?:\/\//, '')}</span>
          </p>
        </header>
        <div className="ps-intro">
          <h1>{category ? allCollections.find(c => c.slug === category)?.name : 'Product catalogue'}</h1>
          <p>{results.length} pieces{results.length < base.length && ` (filtered from ${base.length})`}, made in our own workshop. Prices on request: send the codes on WhatsApp for prices, stock and export quotes.</p>
        </div>
        {CATEGORIES.map(c => ({ c, items: results.filter(p => p.category === c.slug) })).filter(s => s.items.length).map(s => (
          <section key={s.c.slug} className="ps-sec">
            {s.c.slug !== category && <h2>{s.c.name} <span>{s.items.length} {s.items.length === 1 ? 'piece' : 'pieces'}</span></h2>}
            <div className="ps-grid">
              {s.items.map(p => (
                <article key={p.slug} className="ps-item">
                  {photos.includes(p.slug)
                    // small print copy (npm run catalogue makes them); the full photo if it is missing
                    ? <div className="slot is-loaded"><img src={`/images/print/${p.slug}-1.jpg`} alt="" onError={e => { const i = e.currentTarget; if (i.src.includes('/print/')) i.src = `/images/${p.slug}-1.webp`; }} /></div>
                    : <div className="slot"><Hairline name={FIGURE[categoryOf(p).art]} className="slot-art" /></div>}
                  <div>
                    <h3>{p.name}</h3>
                    <p className="ps-code">Code {p.slug}</p>
                    <p className="ps-desc">{p.description}</p>
                    <dl>
                      <div><dt>Material</dt><dd>{p.material}</dd></div>
                      <div><dt>Sizes</dt><dd>{p.sizes.join(', ')}</dd></div>
                      <div><dt>Finishes</dt><dd>{p.finishes.map(f => <span key={f.name} className="ps-fin"><i style={{ background: f.hex }} />{f.name}</span>)}</dd></div>
                    </dl>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
        <p className="ps-foot">{SITE.address} · {SITE.hours} (India time) · Handmade pieces vary slightly in finish and size.</p>
      </div>
    </div>
  );
}
