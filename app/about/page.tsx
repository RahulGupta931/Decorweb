import Link from 'next/link';
import Slot from '@/components/Slot';
import PageBanner from '@/components/PageBanner';
import Marquee, { MARKETS_TICKER } from '@/components/Marquee';
import Head from '@/components/SectionHead';
import CatRail from '@/components/CatRail';
import StoryScroll from '@/components/StoryScroll';
import { Markets } from '@/components/HomeClient';
import { OpenNow } from '@/components/FooterMotion';
import { SHOW_STATS, SITE, STATS, tel, wa } from '@/lib/data';
import { PHOTO_SLUGS } from '@/lib/photos';

export const metadata = { title: 'About', alternates: { canonical: '/about/' } };

/* Only facts the site already states elsewhere. */
const FACTS = [
  { title: 'Made by us', text: 'Every piece comes out of our own Noida workshop.' },
  { title: 'Maker’s prices', text: 'Dealer and bulk rates on every collection.' },
  { title: 'See it on video', text: 'Any piece shown switched on, live on WhatsApp.' },
  { title: 'Packed for fragile', text: 'Crystal, glass and clay are packed to travel safely.' },
];

export default function About() {
  return (
    <>
      <PageBanner
        kicker={`About ${SITE.name}`}
        title="Made in Noida. Lighting homes worldwide"
        line="A workshop making jhumars, lamps, clay and ceramic décor and solid-wood furniture, sold direct to homes, trade buyers and importers."
        ctas={[{ label: 'Talk to us on WhatsApp', href: wa('Hi, I would like to know more about Arsha Export.') }, { label: 'Browse the catalog', href: '/catalog/' }]}
        collage={PHOTO_SLUGS.slice(0, 6).map(s => `${s}-1`)}
      />
      <Marquee label="Export enquiries welcome from" reverse className="mq-gold" items={MARKETS_TICKER} />

      {/* Story: photo beside the copy, four facts under it */}
      <section className="section">
        <div className="wide ab-story">
          <Slot name={PHOTO_SLUGS[0] ? `${PHOTO_SLUGS[0]}-1` : 'about-founder'} alt="A chandelier from our workshop" art="lamp" />
          <div className="ab-copy">
            <p className="kicker">Our story</p>
            <h2 className="d-lg" data-reveal>We make what we sell</h2>
            <p className="t-body-lg">Jhumars, lamps, jhalar lights, clay and ceramic décor and solid-wood furniture, made in our workshop in Noida. Buying from the maker means maker&apos;s prices, and you talk directly to the people who built your piece.</p>
            <p className="t-body-lg muted">We supply homes, retailers, decorators, wedding planners and importers. Any piece can be shown switched on over a live video call before you order, and everything fragile is packed to travel, across India and abroad.</p>
            <ul className="ab-facts">
              {FACTS.map((f, i) => (
                <li key={f.title} data-reveal>
                  <span className="ab-num">{String(i + 1).padStart(2, '0')}</span>
                  <b>{f.title}</b>
                  <span>{f.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* What we make */}
      <section className="section section-soft">
        <Head kicker="What we make" title="Every craft under one roof" text="Lighting, clay, ceramic and wood, all made in the same workshop, so one order can mix them all." link={{ href: '/catalog/', label: 'See the full catalog' }} />
        <div className="wide"><CatRail /></div>
      </section>

      {/* How an order works */}
      <StoryScroll />

      {/* Export markets */}
      <section className="export" aria-labelledby="ab-export">
        <div className="wide ab-export">
          <div>
            <p className="kicker">Where we ship</p>
            <h2 className="d-lg" id="ab-export" data-reveal>From Noida to your market</h2>
          </div>
          <p className="export-note">Workshop open {SITE.hours}, India time. Pick your market to ask in one tap.</p>
        </div>
        <div className="wide"><Markets /></div>
      </section>

      {/* Visit the workshop */}
      <section className="section">
        <Head kicker="Visit the workshop" title="Come and see it switched on" text="Walk in, or ask for a live video call and we show you any piece from the workshop floor." />
        <div className="wide ab-visit">
          <div className="ab-card">
            <p className="kicker">Address</p>
            <p className="t-body-lg">{SITE.address}</p>
            <a className="link-inline" href={SITE.mapsUrl} target="_blank" rel="noopener">Get directions →</a>
          </div>
          <div className="ab-card">
            <p className="kicker">Hours <OpenNow /></p>
            <p className="t-body-lg">{SITE.hours}</p>
            <span className="t-body-sm muted">India time (IST). Video calls on WhatsApp in the same hours.</span>
          </div>
          <div className="ab-card ab-card-dark">
            <p className="kicker">Talk to us</p>
            <p className="t-body-lg"><a href={tel(SITE.phone)}>{SITE.phone}</a>{SITE.phone2 && <><br /><a href={tel(SITE.phone2)}>{SITE.phone2}</a></>}</p>
            <a className="link-inline" href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <div className="ab-card-ctas">
              <a className="btn btn-gold" href={wa('Hi, I would like to visit the workshop.')} target="_blank" rel="noopener">WhatsApp us</a>
              <Link className="btn btn-outline-light" href="/contact/">Contact page</Link>
            </div>
          </div>
        </div>
      </section>

      {/* hidden until the figures are confirmed, like on the home page */}
      {SHOW_STATS && (
        <section className="section section-white">
          <div className="wide stats">
            {STATS.map(s => <div key={s.label}><b>{s.value}</b><span className="t-body-sm muted">{s.label}</span></div>)}
          </div>
        </section>
      )}
    </>
  );
}
