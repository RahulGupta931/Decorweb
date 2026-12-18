import Link from 'next/link';
import Slot from '@/components/Slot';
import Hero from '@/components/Hero';
import Marquee, { COLLECTIONS_TICKER, MARKETS_TICKER } from '@/components/Marquee';
import Head from '@/components/SectionHead';
import CatRail from '@/components/CatRail';
import StoryScroll from '@/components/StoryScroll';
import DraggableShowcase from '@/components/DraggableShowcase';
import { ProductTabs, RoomTour, QuoteBuilder, Spotlight, Markets } from '@/components/HomeClient';
import { CATEGORIES, FAQ, PRODUCTS, REVIEWS, SHOW_STATS, SITE, STATS, wa } from '@/lib/data';
import { PHOTO_SLUGS, photosFirst } from '@/lib/photos';

export const metadata = { alternates: { canonical: '/' } };

/* Two big feature tiles under the product grid (each one a link). */
const FEATURES = [
  { img: 'mughal-glass-jhumar-1', alt: 'Glass chandelier lit in a red-walled room', kicker: 'Festive collection', title: 'Lit for celebrations', line: 'Chandeliers, jhalar lights and brass for weddings and festivals.', cta: 'Shop festive', href: '/shop/festive/' },
  { img: 'ceramic-gourd-lamp-3', alt: 'Striped lamp glowing warm', kicker: 'Lamps', title: 'Shape the light', line: 'Table and floor lamps in ceramic, linen, rattan and brass.', cta: 'Shop lamps', href: '/shop/lamps/' },
];

/* What an importer gets from buying at the maker (facts already stated across the site). */
const EXPORT_FACTS = [
  { title: 'Packed for fragile', text: 'Crystal, glass and clay are packed to travel safely.', icon: <path d="M3 7l9-4 9 4-9 4-9-4Zm0 0v10l9 4 9-4V7M12 11v10" /> },
  { title: 'Maker’s prices', text: 'Dealer and bulk rates on every collection.', icon: <path d="M4 12l8-8h8v8l-8 8-8-8Zm11-4h.01" /> },
  { title: 'See it on video', text: 'Any piece shown switched on, live on WhatsApp.', icon: <path d="M3 7h12v10H3zM15 10l6-3v10l-6-3" /> },
  { title: 'Mixed orders', text: 'Lighting, décor and furniture in one order.', icon: <path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" /> },
];

/* Who we make for: importers first, since most visitors come from abroad. */
const BUYERS = [
  { title: 'Importers', text: 'Export enquiries welcome from importers worldwide, for every collection.', cta: 'Send an export enquiry', href: wa('Hi, I have an export enquiry.') },
  { title: 'Retailers & decorators', text: 'Dealer rates, mixed orders and repeat stock for your store or projects.', cta: 'Get dealer pricing', href: '/#bulk' },
  { title: 'Weddings & events', text: 'Chandeliers and jhalar lights in event quantities, ready by your date.', cta: 'Plan an event order', href: '/#bulk' },
  { title: 'Homes', text: 'Single pieces and full rooms, with help choosing sizes and finishes.', cta: 'Browse the catalog', href: '/catalog/' },
];

/* Chandelier size guide, imperial and metric. */
const SIZES = [
  { size: '18 in', cm: '46 cm', room: 'Up to 10 × 10 ft', roomM: '3 × 3 m', ceiling: '8–9 ft', ceilingM: '2.4–2.7 m', fits: 'Bedrooms, passages, prayer rooms', k: .62 },
  { size: '24 in', cm: '61 cm', room: '10 × 12 to 14 × 14 ft', roomM: '3 × 3.7 to 4.3 × 4.3 m', ceiling: '9–10 ft', ceilingM: '2.7–3 m', fits: 'Living and dining rooms', k: .8 },
  { size: '30 in +', cm: '76 cm +', room: '14 × 16 ft and larger', roomM: '4.3 × 4.9 m and larger', ceiling: '10 ft +', ceilingM: '3 m +', fits: 'Double-height halls, lobbies, venues', k: 1 },
];

const isExternal = (href: string) => href.startsWith('http');

export default function Home() {
  const reviews = REVIEWS.filter(r => !r.quote.startsWith('Add a real'));
  const spot = PRODUCTS.find(p => p.slug === 'crystal-tier-jhumar')!;
  const photographed = photosFirst(PRODUCTS).filter(p => PHOTO_SLUGS.includes(p.slug));
  return (
    <div className="home">
      {/* Full-bleed banner slider */}
      <Hero />

      {/* Every collection, ticking past */}
      <Marquee label="Collections" items={COLLECTIONS_TICKER} />

      {/* The range: tabbed 4 × 2 grid, photographed pieces first */}
      <section className="section">
        <Head kicker="Shop the range" title="Trending now" link={{ href: '/catalog/', label: `Shop all ${PRODUCTS.length}` }} />
        <div className="wide"><ProductTabs photos={PHOTO_SLUGS} /></div>
      </section>

      {/* Two feature tiles */}
      <section className="section-flush" aria-label="Featured collections">
        <div className="wide feat">
          {FEATURES.map(f => (
            <Link key={f.img} className="feat-tile" href={f.href}>
              <Slot name={f.img} alt={f.alt} label={false} />
              <span className="feat-copy">
                <span className="kicker">{f.kicker}</span>
                <span className="d-md">{f.title}</span>
                <span className="feat-line">{f.line}</span>
                <span className="btn btn-light btn-sm">{f.cta}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Shop by category: uneven grid, no gaps */}
      <section className="section">
        <Head kicker={`${CATEGORIES.length + 1} collections, one workshop`} title="Shop by category" link={{ href: '/catalog/', label: 'Full catalog' }} />
        <CatRail />
      </section>

      {/* One product up close */}
      <section className="section section-soft" aria-label="Product in focus">
        <Spotlight p={spot} />
      </section>

      {/* For importers: markets ticker, facts and one card per market */}
      <section className="export" id="export" aria-labelledby="export-title">
        <Marquee label="Export enquiries welcome from" reverse className="mq-gold" items={MARKETS_TICKER} />
        <div className="wide export-top">
          <div className="export-copy">
            <p className="kicker">For importers and trade buyers</p>
            <h2 className="d-lg" id="export-title" data-reveal>Made in India. Ready for your market</h2>
            <p>We make every piece in our own Noida workshop and sell direct, so you get maker’s prices and talk to the people who built your order. Send your list and destination, and we reply with export pricing.</p>
            <div className="export-ctas">
              <a className="btn btn-gold" href={wa('Hi, I am an importer. Please send your export price list and catalogue.')} target="_blank" rel="noopener">Request export price list</a>
              <a className="btn btn-outline-light" href={`mailto:${SITE.email}?subject=${encodeURIComponent('Export enquiry')}`}>Email {SITE.email}</a>
            </div>
          </div>
          <ul className="export-facts">
            {EXPORT_FACTS.map(f => (
              <li key={f.title} data-reveal>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">{f.icon}</svg>
                <b>{f.title}</b>
                <span>{f.text}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="wide">
          <p className="export-note">Workshop open {SITE.hours}, India time. Pick your market to ask in one tap.</p>
          <Markets />
        </div>
      </section>

      {/* Product cards to drag around */}
      <DraggableShowcase pieces={photographed} />

      {/* Shop by room planner */}
      <section className="section section-soft">
        <Head kicker="Shop by room" title="Room by room, ready to style" text="Pick a room, choose the pieces you like and send us the list. We reply with prices and sizes for your space." />
        <div className="wide"><RoomTour photos={PHOTO_SLUGS} /></div>
      </section>

      {/* Size guide: the drawing grows with the size */}
      <section className="section" id="sizes">
        <Head kicker="Size guide" title="Which chandelier fits your room?" text="A quick guide in feet and metres. Send us your room size for an exact suggestion." link={{ href: '/shop/jhumars/', label: 'Compare all chandeliers' }} />
        <div className="wide compare">
          {SIZES.map(s => (
            <div className="compare-col" key={s.size} data-reveal style={{ '--k': s.k } as React.CSSProperties}>
              <Slot name={`size-${s.size.replace(/\D+/g, '')}`} alt="" art="jhumar" label={false} />
              <h3 className="compare-size">{s.size} <small>{s.cm}</small></h3>
              <dl>
                <div><dt>Room size</dt><dd>{s.room} <span>{s.roomM}</span></dd></div>
                <div><dt>Ceiling height</dt><dd>{s.ceiling} <span>{s.ceilingM}</span></dd></div>
                <div><dt>Best for</dt><dd>{s.fits}</dd></div>
              </dl>
            </div>
          ))}
        </div>
      </section>

      {/* Who we make for */}
      <section className="section section-soft">
        <Head kicker="Who we make for" title="One workshop, every kind of buyer" />
        <div className="wide">
          <ul className="buyers">
            {BUYERS.map((b, i) => (
              <li key={b.title} data-reveal>
                <span className="buyers-num">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="d-md">{b.title}</h3>
                <p className="t-body-sm muted">{b.text}</p>
                {isExternal(b.href)
                  ? <a className="buyers-go" href={b.href} target="_blank" rel="noopener">{b.cta} <span aria-hidden="true">→</span></a>
                  : <Link className="buyers-go" href={b.href}>{b.cta} <span aria-hidden="true">→</span></Link>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How an order works: pinned and scrubbed by the scroll */}
      <StoryScroll />

      {/* Bulk quote */}
      <section className="section quote-band" id="bulk">
        <div className="wide quote">
          <div className="quote-copy">
            <p className="kicker">For importers, shops, decorators and events</p>
            <h2 className="d-lg" data-reveal>Buying in bulk? Get a quote in minutes</h2>
            <p className="t-body-lg">Tell us what you need and where. We reply on WhatsApp with dealer pricing, stock and delivery.</p>
            <ul className="t-body-md">
              <li>Wholesale rates on every collection</li>
              <li>Mixed orders across lighting, décor and furniture</li>
              <li>Event quantities of chandeliers and jhalar lights</li>
            </ul>
          </div>
          <QuoteBuilder />
        </div>
      </section>

      {/* Stats: hidden until the figures are confirmed */}
      {SHOW_STATS && (
        <section className="section">
          <div className="container stats">
            {STATS.map(s => <div key={s.label} data-reveal><b>{s.value}</b><span className="t-body-sm muted">{s.label}</span></div>)}
          </div>
        </section>
      )}

      {/* Reviews wall: shows once real reviews are in lib/data.ts */}
      {reviews.length > 0 && <section className="section">
        <Head kicker="Reviews" title="Lit up by our customers" />
        <div className="wide reviews">
          {reviews.map((r, i) => (
            <figure className="review" key={i}>
              <blockquote>“{r.quote}”</blockquote>
              <figcaption><Slot name={r.image} alt="" art="lamp" label={false} /><span><b className="t-body-sm strong">{r.name}</b><br /><span className="t-caption muted">{r.place}</span></span></figcaption>
            </figure>
          ))}
        </div>
      </section>}

      {/* FAQ: heading sticks on the left, answers on the right */}
      <section className="section" id="faq">
        <div className="wide faq-split">
          <div className="faq-side">
            <p className="kicker">FAQ</p>
            <h2 className="d-lg" data-reveal>Questions, answered</h2>
            <div className="faq-ask">
              <p className="t-body-sm">Can't find what you're looking for?</p>
              <a className="btn btn-primary btn-sm" href={wa('Hi, I have a question.')} target="_blank" rel="noopener">Ask us on WhatsApp</a>
            </div>
          </div>
          <div className="faq">
            {FAQ.map(f => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
          </div>
        </div>
      </section>
    </div>
  );
}
