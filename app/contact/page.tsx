import { QuoteBuilder } from '@/components/HomeClient';
import { SITE, tel, wa } from '@/lib/data';

export const metadata = { title: 'Contact', alternates: { canonical: '/contact/' } };

export default function Contact() {
  return (
    <main>
      <section className="contact-hero wide">
        <div className="contact-hero-copy">
          <span className="eyebrow">Contact Arsha Export</span>
          <h1 className="t-display-xl">Let&apos;s discuss<br />your next order.</h1>
          <p className="t-body-lg">For retail, wholesale and export enquiries, our team will help you find the right collection, finish and quantity.</p>
          <div className="contact-hero-actions">
            <a className="btn btn-primary" href={wa()} target="_blank" rel="noopener">Chat on WhatsApp</a>
            <a className="btn btn-secondary" href={tel(SITE.phone)}>Call our team</a>
          </div>
        </div>
        <aside className="contact-response" aria-label="Support availability">
          <div className="contact-response-top">
            <span className="status-dot" aria-hidden="true" />
            <span>Support available</span>
          </div>
          <h2>Questions, quotes and order support.</h2>
          <p>Reach us during showroom hours or send a WhatsApp enquiry at any time.</p>
          <dl>
            <div><dt>Typical response</dt><dd>Within business hours</dd></div>
            <div><dt>Showroom hours</dt><dd>{SITE.hours}</dd></div>
          </dl>
        </aside>
      </section>

      <section className="contact-channels wide" aria-label="Contact methods">
        <a className="contact-channel" href={tel(SITE.phone)}>
          <span className="contact-channel-icon" aria-hidden="true">☎</span>
          <div><span>Call us</span><strong>{SITE.phone}</strong></div>
          <span className="contact-channel-arrow" aria-hidden="true">→</span>
        </a>
        <a className="contact-channel" href={`mailto:${SITE.email}`}>
          <span className="contact-channel-icon" aria-hidden="true">@</span>
          <div><span>Email us</span><strong>{SITE.email}</strong></div>
          <span className="contact-channel-arrow" aria-hidden="true">→</span>
        </a>
        <a className="contact-channel" href={SITE.mapsUrl} target="_blank" rel="noopener">
          <span className="contact-channel-icon" aria-hidden="true">⌖</span>
          <div><span>Visit us</span><strong>Sector 63, Noida</strong></div>
          <span className="contact-channel-arrow" aria-hidden="true">→</span>
        </a>
      </section>

      <section className="contact-main wide">
        <div className="contact-form-panel">
          <div className="contact-section-heading">
            <span className="eyebrow">Enquiry</span>
            <h2 className="t-display-sm">Tell us what you need</h2>
            <p>Share the basics and we&apos;ll prepare a WhatsApp message for you.</p>
          </div>
          <QuoteBuilder />
        </div>

        <aside className="contact-details">
          <div className="contact-address">
            <span className="eyebrow">Showroom & office</span>
            <h2>Arsha Export LLP</h2>
            <p>{SITE.address}</p>
            <a className="link-chevron" href={SITE.mapsUrl} target="_blank" rel="noopener">Get directions</a>
          </div>
          <div className="contact-map-wrap">
            <iframe className="contact-map" title={`Map: ${SITE.address}`} src={`https://www.google.com/maps?q=${encodeURIComponent(SITE.address)}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
          <div className="contact-detail-grid">
            <div><span>Phone</span><a href={tel(SITE.phone)}>{SITE.phone}</a><a href={tel(SITE.phone2)}>{SITE.phone2}</a></div>
            <div><span>Hours</span><strong>{SITE.hours}</strong></div>
          </div>
        </aside>
      </section>
    </main>
  );
}
