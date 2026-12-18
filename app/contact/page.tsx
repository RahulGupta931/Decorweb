import Slot from '@/components/Slot';
import { QuoteBuilder } from '@/components/HomeClient';
import { SITE, tel } from '@/lib/data';

export const metadata = { title: 'Contact', alternates: { canonical: '/contact/' } };

export default function Contact() {
  return (
    <>
      <section className="page-hero wide">
        <h1 className="t-display-xl">Talk to {SITE.short}</h1>
        <p className="t-body-lg">Visit us in Noida, call us, or send a retail, wholesale or export enquiry on WhatsApp.</p>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wide split" style={{ alignItems: 'start' }}>
          <div className="info-list">
            <Slot name="showroom" alt={`${SITE.name} office`} art="jhumar" className="contain contact-photo" />
            <div><h3>Address</h3><p>{SITE.address}</p><a className="link-chevron" href={SITE.mapsUrl} target="_blank" rel="noopener">Get directions</a></div>
            <div><h3>Hours</h3><p>{SITE.hours}</p></div>
            <div><h3>Phone</h3><a className="link-inline" href={tel(SITE.phone)}>{SITE.phone}</a><br /><a className="link-inline" href={tel(SITE.phone2)}>{SITE.phone2}</a></div>
            <div><h3>Email</h3><a className="link-inline" href={`mailto:${SITE.email}`}>{SITE.email}</a></div>
            <iframe className="map" title={`Map: ${SITE.address}`} src={`https://www.google.com/maps?q=${encodeURIComponent(SITE.address)}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
          <div>
            <h2 className="t-display-sm" style={{ marginBottom: 16 }}>Send an enquiry</h2>
            <QuoteBuilder />
          </div>
        </div>
      </section>
    </>
  );
}
