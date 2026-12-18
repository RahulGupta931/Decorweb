import Link from 'next/link';
import { CATEGORIES, SITE, tel, wa } from '@/lib/data';
import { OpenNow, ToTop } from './FooterMotion';

const COLS = [
  { h: 'Lighting', links: CATEGORIES.filter(c => c.group === 'Lighting').map(c => ({ href: `/shop/${c.slug}/`, label: c.name })) },
  { h: 'Décor', links: [...CATEGORIES.filter(c => c.group === 'Decor').map(c => ({ href: `/shop/${c.slug}/`, label: c.name })), { href: '/shop/festive/', label: 'Festive Collection' }] },
  { h: 'Furniture', links: CATEGORIES.filter(c => c.group === 'Furniture').map(c => ({ href: `/shop/${c.slug}/`, label: c.name })) },
  {
    h: 'For business', links: [
      { href: '/#bulk', label: 'Bulk & dealer orders' },
      { href: '/#bulk', label: 'Weddings & events' },
      { href: wa('Hi, I have an export enquiry.'), label: 'Export enquiries' },
      { href: wa('Hi, please send me your latest catalogue.'), label: 'Request catalogue' },
    ],
  },
  { h: 'Help', links: [{ href: '/#faq', label: 'FAQ' }, { href: '/about/', label: 'About us' }, { href: '/contact/', label: 'Contact us' }, { href: wa(), label: 'WhatsApp' }] },
];

const A = ({ href, children }: { href: string; children: React.ReactNode }) =>
  href.startsWith('http') ? <a href={href} target="_blank" rel="noopener">{children}</a> : <Link href={href}>{children}</Link>;

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wide footer-cta">
        <h2 className="d-lg">Let's light up your space</h2>
        <div className="footer-cta-side">
          <p>Visit us in Noida or send us a message. We reply fast.</p>
          <div className="ctas">
            <a className="btn btn-gold" href={wa()} target="_blank" rel="noopener">Chat on WhatsApp</a>
            <a className="btn btn-outline-light" href={wa('Hi, please send me your latest catalogue.')} target="_blank" rel="noopener">Get the catalogue</a>
          </div>
        </div>
      </div>

      <div className="wide footer-main">
        <div className="footer-brand">
          <span className="footer-logo"><img src="/brand/logo.webp" alt={`${SITE.name}, ${SITE.tagline}`} width={300} height={111} /></span>
          <p>Manufacturer and exporter of lighting, home décor and furniture, from Noida, India. Supplying homes, retailers and importers.</p>
          <ul className="footer-contact">
            <li><span>{SITE.hours}</span> <OpenNow /></li>
            <li><a href={SITE.mapsUrl} target="_blank" rel="noopener">{SITE.address}</a></li>
            <li><a href={tel(SITE.phone)}>{SITE.phone}</a> · <a href={tel(SITE.phone2)}>{SITE.phone2}</a></li>
            <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
          </ul>
        </div>
        <nav className="footer-cols" aria-label="Footer">
          {COLS.map((c, i) => (
            <div key={c.h} style={{ '--i': i } as React.CSSProperties}>
              <h3>{c.h}</h3>
              <ul>{c.links.map(l => <li key={l.label}><A href={l.href}>{l.label}</A></li>)}</ul>
            </div>
          ))}
        </nav>
      </div>

      <p className="footer-mark" aria-hidden="true">
        {[...SITE.short].map((ch, i) => <span key={i} style={{ '--i': i } as React.CSSProperties}>{ch === ' ' ? ' ' : ch}</span>)}
      </p>

      <div className="wide footer-legal">
        {/* back to top sits left: the WhatsApp button covers the bottom-right corner */}
        <span className="footer-social">
          <ToTop />
          <span>© {new Date().getFullYear()} {SITE.name}. All rights reserved.{SITE.gst && ` ${SITE.gst}`}</span>
        </span>
        <span className="footer-note">Prices on request; they depend on finish, size and quantity. Handmade pieces vary slightly.</span>
        <span className="footer-social">
          <Link className="footer-loc" href="/#export">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" /></svg>
            India · Export markets
          </Link>
          {SITE.social.instagram && <a href={SITE.social.instagram} target="_blank" rel="noopener">Instagram</a>}
          {SITE.social.linkedin && <a href={SITE.social.linkedin} target="_blank" rel="noopener">LinkedIn</a>}
          <Link href="/credits/">Photo credits</Link>
        </span>
      </div>
    </footer>
  );
}
