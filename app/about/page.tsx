import Link from 'next/link';
import PhotoWall from '@/components/PhotoWall';
import Hairline from '@/components/Hairline';
import { ExportMap, Journey, PieceRow, Points } from '@/components/Cards';
import Head from '@/components/SectionHead';
import { OpenNow } from '@/components/FooterMotion';
import { PRODUCTS, RANGES, SHOW_STATS, SITE, STATS, countOf, shortType, tel, typeHref, wa, type Art } from '@/lib/data';
import { ROOM_SHOTS, wallOf } from '@/lib/photos';

export const metadata = { title: 'About', alternates: { canonical: '/about/' }, description: `${SITE.name} makes lighting, small modern furniture, ceramic, home décor, furniture knobs and handles, and garden décor in its own Noida workshop, and sells direct to homes, trade buyers and importers.` };

/* Only facts the site already states elsewhere. */
const FACTS: { title: string; text: string; art: Art }[] = [
  { title: 'Made by us', text: 'Every piece comes out of our own Noida workshop.', art: 'pin' },
  { title: 'Maker’s prices', text: 'Dealer and bulk rates on every collection.', art: 'tag' },
  { title: 'See it on video', text: 'Any piece shown switched on, live on WhatsApp.', art: 'video' },
  { title: 'Packed for fragile', text: 'Glass, ceramic and terracotta are packed to travel safely.', art: 'parcel' },
];

const PIECES = ['cone-base-round-tray-table', 'boho-sun-and-rainbow-plates', 'jade-melon-teapot', 'royal-blue-fluted-vase'].map(s => PRODUCTS.find(p => p.slug === s)!);

export default function About() {
  return (
    <div className="home">
      {/* Opening: the statement across the page, our pieces drifting past under it */}
      <section className="ab-top" aria-labelledby="about-title">
        <div className="wide">
          <h1 className="d-xl" id="about-title">We make what we sell</h1>
          <div>
            <p className="hi-line">{SITE.name} is a workshop in Noida, India. We supply homes, retailers, decorators, wedding planners and importers, and you talk directly to the people who build your order.</p>
            <div className="hi-ctas">
              <a className="btn btn-dark" href={wa('Hi, I would like to know more about Arsha Export.')} target="_blank" rel="noopener">Talk to us on WhatsApp</a>
              <Link className="btn btn-secondary" href="/catalog/">Browse the catalog</Link>
            </div>
          </div>
        </div>
        <PhotoWall row cols={wallOf(ROOM_SHOTS, 1)} eager />
      </section>
      <section className="section ab-why" aria-label="Why buy from the maker"><div className="wide"><Points className="pts-4" items={FACTS} /></div></section>

      {/* What we make: a row per range, with everything in it */}
      <section className="section section-soft" aria-labelledby="make">
        <Head id="make" title="Six ranges, one workshop" text="Everything is made in the same place, so one order can mix home and garden décor." />
        <ul className="wide rgs">
          {RANGES.map(r => (
            <li key={r.id}>
              <Hairline name={r.art} className="rgs-fig" />
              <h3 className="d-md"><Link href={`/catalog/#${r.id}`}>{r.name}</Link></h3>
              <p>{r.cats.length > 1 ? `${r.cats.length} collections` : countOf(r.cats[0].slug)}</p>
              <ul className="cc-types">
                {r.cats.length > 1
                  ? r.cats.map(c => <li key={c.slug}><Link href={`/shop/${c.slug}/`}>{c.name.replace('Lighting in ', '')}</Link></li>)
                  : r.cats[0].types!.map(t => <li key={t}><Link href={typeHref(r.cats[0], t)}>{shortType(t)}</Link></li>)}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      {/* How an order works */}
      <section className="section" aria-labelledby="order">
        <Head id="order" title="From your list to your door" link={{ href: '/trade/#quote', label: 'Start a bulk quote' }} />
        <div className="wide"><Journey row /></div>
      </section>

      <ExportMap id="ab-export" title="From Noida to your market" text="Send your list and destination, and we reply with export pricing." />

      {/* Visit the workshop */}
      <section className="section section-soft" aria-labelledby="visit">
        <Head id="visit" title="Come and see it switched on" text="Walk in, or ask for a live video call and we show you any piece from the workshop floor." />
        <div className="wide ab-visit">
          <div>
            <h3>Address</h3>
            <p>{SITE.address}</p>
            <a className="hd-link" href={SITE.mapsUrl} target="_blank" rel="noopener">Get directions</a>
          </div>
          <div>
            <h3>Hours <OpenNow /></h3>
            <p>{SITE.hours}, India time. Video calls on WhatsApp in the same hours.</p>
            <a className="hd-link" href={wa('Hi, I would like to visit the workshop.')} target="_blank" rel="noopener">Arrange a visit on WhatsApp</a>
          </div>
          <div>
            <h3>Phone and email</h3>
            <p><a href={tel(SITE.phone)}>{SITE.phone}</a>{SITE.phone2 && <><br /><a href={tel(SITE.phone2)}>{SITE.phone2}</a></>}<br /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
            <Link className="hd-link" href="/contact/">Contact page</Link>
          </div>
        </div>
      </section>

      <PieceRow kicker="From the workshop" title="A few of our pieces" items={PIECES} link={{ href: '/catalog/', label: 'Browse the catalog' }} />

      {/* hidden until the figures are confirmed, like on the home page */}
      {SHOW_STATS && (
        <section className="section">
          <div className="wide stats">
            {STATS.map(s => <div key={s.label}><b>{s.value}</b><span className="t-body-sm muted">{s.label}</span></div>)}
          </div>
        </section>
      )}
    </div>
  );
}
