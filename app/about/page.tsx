import Link from 'next/link';
import Slot from '@/components/Slot';
import { SHOW_STATS, SITE, STATS } from '@/lib/data';

export const metadata = { title: 'About', alternates: { canonical: '/about/' } };

export default function About() {
  return (
    <>
      <section className="page-hero wide">
        <p className="eyebrow">About {SITE.name}</p>
        <h1 className="t-display-xl">Made in Noida. Lighting homes worldwide</h1>
      </section>
      <section className="section">
        {/* REPLACE with your own story: when it started, who runs it, what you make by hand. Only facts the site already states are used here. */}
        <div className="wide split">
          <Slot name="about-founder" alt="The owner in the showroom" art="lamp" />
          <div className="prose">
            <h2 className="t-display-md">We make what we sell</h2>
            <p className="t-body-lg">Jhumars, lamps, jhalar lights, clay and ceramic décor and solid-wood furniture, made in our workshop in Noida. Buying from the maker means maker&apos;s prices, and you talk directly to the people who built your piece.</p>
            <p className="t-body-lg">We supply homes, retailers, decorators, wedding planners and importers. Any piece can be shown switched on over a live video call before you order, and everything fragile is packed to travel, across India and abroad.</p>
            <div className="ctas" style={{ justifyContent: 'flex-start' }}><Link className="btn btn-primary" href="/contact/">Contact us</Link></div>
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
