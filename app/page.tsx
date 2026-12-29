import Link from 'next/link';
import Slot from '@/components/Slot';
import Hero from '@/components/Hero';
import Head from '@/components/SectionHead';
import RangeExplorer from '@/components/RangeExplorer';
import Lamps from '@/components/Lamps';
import Sets from '@/components/Sets';
import ColourShelf from '@/components/ColourShelf';
import { QuoteBuilder, SizeGuide } from '@/components/HomeClient';
import { ExportMap, Journey, Points } from '@/components/Cards';
import { RecentlyViewed } from '@/components/Saved';
import { CATEGORIES, FAQ, LIGHTING, PRODUCTS, RANGES, REVIEWS, SHOW_STATS, STATS, catalogHref, countOf, optionsOf, rangeHref, spread, type Art } from '@/lib/data';
import { COLOURS, HAVE, PHOTO_SLUGS } from '@/lib/photos';

export const metadata = { alternates: { canonical: '/' } };

/* What an importer gets from buying at the maker (facts already stated across the site). */
const EXPORT_FACTS: { title: string; text: string; art: Art }[] = [
  { title: 'Packed for fragile', text: 'Glass, ceramic and terracotta are packed to travel safely.', art: 'parcel' },
  { title: 'Maker’s prices', text: 'Dealer and bulk rates on every collection.', art: 'tag' },
  { title: 'See it on video', text: 'Any piece shown switched on, live on WhatsApp.', art: 'video' },
  { title: 'Mixed orders', text: 'Home and garden décor in one order.', art: 'list' },
];

const EXPLORE = RANGES.map(r => ({ id: r.id, name: r.name, short: r.short, line: r.line, art: r.art, img: r.img, href: rangeHref(r), note: r.cats.length > 1 ? `${r.cats.length} collections` : countOf(r.cats[0].slug), opts: optionsOf(r, HAVE) }));

const LAMPS = ['alabaster-lamps', 'metal-lighting', 'wood-lighting', 'soft-lighting'].map(s => CATEGORIES.find(c => c.slug === s)!).map(c => ({ slug: c.slug, name: c.name.replace('Lighting in ', ''), img: `nav-${c.slug}`, note: countOf(c.slug) }));

/* Photographed pieces, one of each type first; a colour keeps full rows of four. */
const SHOWN = PRODUCTS.filter(p => PHOTO_SLUGS.includes(p.slug));
const eight = (list: typeof SHOWN) => { const l = spread(list).slice(0, 8); return l.slice(0, l.length - l.length % 4).map(p => p.slug); };
const HUES = COLOURS.map(c => ({ ...c, slugs: eight(SHOWN.filter(p => p.finishes.some(f => f.name === c.name))) })).filter(h => h.slugs.length);

export default function Home() {
  const reviews = REVIEWS.filter(r => !r.quote.startsWith('Add a real'));
  return (
    <div className="home">
      <Hero />

      <section className="section" aria-labelledby="ranges">
        <Head id="ranges" title="Six ranges, one workshop" link={{ href: '/catalog/', label: `All ${PRODUCTS.length} pieces` }} />
        <div className="wide"><RangeExplorer ranges={EXPLORE} /></div>
      </section>

      {/* Related: pieces from different collections that belong in one place */}
      <section className="section" aria-labelledby="sets">
        <Head id="sets" title="Made to sit together" text="Pieces from different ranges can go in one order." />
        <Sets />
      </section>

      <section className="section section-soft" aria-labelledby="colours">
        <Head id="colours" title="Start from a colour" />
        <div className="wide"><ColourShelf hues={HUES} mixed={eight(SHOWN)} /></div>
      </section>

      <ExportMap id="export" title="Made in India, ready for your market" text="Send your list and destination, and we reply with export pricing. You deal directly with the people who build your order.">
        <Points className="pts-4" items={EXPORT_FACTS} />
      </ExportMap>

      <section className="section section-soft" id="bulk" aria-labelledby="bulk-t">
        <div className="wide quote">
          <div className="quote-copy">
            <h2 className="d-lg" id="bulk-t" data-reveal>From your list to your door</h2>
            <Journey />
          </div>
          <QuoteBuilder />
        </div>
      </section>

      <section className="section night" aria-labelledby="lighting">
        <Head id="lighting" title="See them lit" text="Alabaster, metal, wood and soft shades. Ask for any of them switched on, live on WhatsApp." link={{ href: catalogHref(LIGHTING), label: 'All lighting' }} />
        <div className="wide"><Lamps list={LAMPS} /></div>
      </section>

      {/* Size guide: three chandeliers drawn to scale, pick one to read its room and ceiling */}
      <section className="section" id="sizes" aria-labelledby="sizes-t">
        <Head id="sizes-t" title="Which chandelier fits the room?" text="Pick a size to see the room and ceiling it suits. Send us your measurements for an exact suggestion." />
        <div className="wide"><SizeGuide /></div>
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
        <Head title="From our customers" />
        <div className="wide reviews">
          {reviews.map((r, i) => (
            <figure className="review" key={i}>
              <blockquote>“{r.quote}”</blockquote>
              <figcaption><Slot name={r.image} alt="" art="lamp" label={false} /><span><b className="t-body-sm strong">{r.name}</b><br /><span className="t-caption muted">{r.place}</span></span></figcaption>
            </figure>
          ))}
        </div>
      </section>}

      <RecentlyViewed />

      <section className="section section-soft" id="faq" aria-labelledby="faq-title">
        <div className="wide hd">
          <h2 className="d-lg" id="faq-title" data-reveal>Before you order</h2>
          <Link className="hd-link" href="/faq/">All questions</Link>
        </div>
        <div className="wide qa">
          {FAQ.map(f => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
        </div>
      </section>
    </div>
  );
}
