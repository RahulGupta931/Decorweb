import { QuoteBuilder } from '@/components/HomeClient';
import Hairline from '@/components/Hairline';
import PageBanner from '@/components/PageBanner';
import Clocks from '@/components/Clocks';
import { RangeCards } from '@/components/Cards';
import { FAQ, SITE, tel, wa } from '@/lib/data';

export const metadata = { title: 'Contact', description: `WhatsApp, email, phone and address of ${SITE.name} in Noida, India, with our hours in your time.`, alternates: { canonical: '/contact/' } };

export default function Contact() {
  return (
    <div className="home">
      <PageBanner title="Talk to the workshop" line="Write at any hour. We reply when the workshop is open." tint="#e9efe4"
        ctas={[{ label: 'Chat on WhatsApp', href: wa() }, { label: 'Send an email', href: `mailto:${SITE.email}` }]}>
        <div className="ct-clocks"><Clocks /><p>Workshop hours: {SITE.hours}, India time.</p></div>
      </PageBanner>

      <ul className="contact-channels wide" aria-label="Contact methods">
        {([['video', 'Call us', SITE.phone, tel(SITE.phone)], ['letter', 'Email us', SITE.email, `mailto:${SITE.email}`], ['pin', 'Visit us', 'Sector 63, Noida, India', SITE.mapsUrl]] as const).map(([art, label, value, href]) => (
          <li key={label}><a className="contact-channel" href={href} {...(href.startsWith('http') && { target: '_blank', rel: 'noopener' })}><Hairline name={art} icon /><div><span>{label}</span><strong>{value}</strong></div></a></li>
        ))}
      </ul>

      <section className="contact-main wide">
        <div className="contact-form-panel">
          <div className="contact-section-heading">
            <h2>Tell us what you need</h2>
            <p>Fill in the basics. It opens as a message in WhatsApp or your email, ready to send.</p>
          </div>
          <QuoteBuilder />
        </div>
        <aside className="contact-details">
          <div className="contact-address">
            <h2>Arsha Export LLP</h2>
            <p>{SITE.address}</p>
            <a className="hd-link" href={SITE.mapsUrl} target="_blank" rel="noopener">Get directions</a>
          </div>
          <div className="contact-map-wrap">
            <iframe className="contact-map" title={`Map: ${SITE.address}`} src={`https://www.google.com/maps?q=${encodeURIComponent(SITE.address)}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
          <div className="contact-detail-grid">
            <div><span>Phone</span><a href={tel(SITE.phone)}>{SITE.phone}</a><a href={tel(SITE.phone2)}>{SITE.phone2}</a></div>
            <div><span>Hours, India time</span><strong>{SITE.hours}</strong></div>
          </div>
        </aside>
      </section>

      <section className="section section-soft" aria-labelledby="ct-faq">
        <div className="wide hd"><h2 className="d-lg" id="ct-faq">Asked before ordering</h2></div>
        <div className="wide qa">{FAQ.slice(0, 4).map(f => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
      </section>
      <section className="section" aria-labelledby="ct-ranges">
        <div className="wide hd"><h2 className="d-lg" id="ct-ranges">What would you like to ask about?</h2></div>
        <div className="wide"><RangeCards /></div>
      </section>
    </div>
  );
}
