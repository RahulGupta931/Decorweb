import Hairline from '@/components/Hairline';
import PageBanner from '@/components/PageBanner';
import Head from '@/components/SectionHead';
import { ExportMap, Journey, RelatedCollections } from '@/components/Cards';
import { QuoteBuilder } from '@/components/HomeClient';
import { CATEGORIES, HELP, SITE, wa, type Art } from '@/lib/data';
import { ROOM_SHOTS, wallOf } from '@/lib/photos';

export const metadata = { title: 'Bulk and export orders', description: `Bulk, dealer and export orders from ${SITE.name}, Noida, India: how it works, our hours in your time zone, and a quote form.`, alternates: { canonical: '/trade/' } };

const BUYERS: { title: string; text: string; art: Art; ask: string }[] = [
  { title: 'Importers', text: 'Send your list and destination country for export pricing.', art: 'globe', ask: 'Hi, I am an importer. Please send your export price list and catalogue.' },
  { title: 'Shops and dealers', text: 'Dealer pricing for your quantities, on every collection.', art: 'tag', ask: 'Hi, I run a shop. Please send dealer prices for: ' },
  { title: 'Decorators', text: 'Mix home and garden décor in one order.', art: 'lamp', ask: 'Hi, I am a decorator and need pieces for a project: ' },
  { title: 'Weddings and events', text: 'Tell us the venue size and date and we suggest quantities.', art: 'jhalar', ask: 'Hi, I need lights and décor for an event. Venue size and date: ' },
];
const PICKS = ['small-furniture', 'ceramics', 'home-accents', 'metal-lighting', 'alabaster-lamps', 'terracotta-planters'].map(s => CATEGORIES.find(c => c.slug === s)!);

export default function Trade() {
  return (
    <div className="home">
      <PageBanner title="Bulk and export orders" line="You deal directly with the workshop in Noida that builds your order." tint="#f3e6db" cols={wallOf(ROOM_SHOTS.slice(3), 3)}
        ctas={[{ label: 'Get a bulk quote', href: '#quote' }, { label: 'Request export price list', href: wa(BUYERS[0].ask) }]} />

      <section className="section" aria-labelledby="who">
        <Head id="who" title="Tell us how you buy" />
        <ul className="wide tr-who">
          {BUYERS.map(b => <li key={b.title}><a href={wa(b.ask)} target="_blank" rel="noopener"><Hairline name={b.art} icon /><b>{b.title}</b><span>{b.text}</span><u>Ask on WhatsApp</u></a></li>)}
        </ul>
      </section>

      <section className="section section-soft" id="quote" aria-labelledby="quote-t">
        <div className="wide quote">
          <div className="quote-copy">
            <h2 className="d-lg" id="quote-t">From your list to your door</h2>
            <Journey />
          </div>
          <QuoteBuilder />
        </div>
      </section>

      <ExportMap id="markets" title="When we are open, in your time" text="Pick your market to see our hours on your clock and ask for a price list." />

      <section className="section" aria-labelledby="tr-faq">
        <Head id="tr-faq" title="Asked by trade buyers" link={{ href: '/faq/', label: 'All questions' }} />
        <div className="wide qa">{[HELP[0].items[2], ...HELP[1].items.slice(0, 3)].map(f => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
      </section>
      <RelatedCollections soft kicker="What you can order" title="Start with a collection" list={PICKS} />
    </div>
  );
}
