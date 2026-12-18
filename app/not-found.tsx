import Link from 'next/link';
import { CATEGORIES, FESTIVE, wa } from '@/lib/data';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <section className="section not-found">
      <div className="container center">
        <p className="eyebrow">404</p>
        <h1 className="t-display-xl">This page has moved, or never was.</h1>
        <p className="t-body-lg muted">Try a collection below, search the catalog, or ask us on WhatsApp.</p>
        <div className="ctas">
          <Link className="btn btn-primary" href="/catalog/">Browse the catalog</Link>
          <a className="btn btn-secondary" href={wa('Hi, I could not find a page on your website.')} target="_blank" rel="noopener">Ask on WhatsApp</a>
        </div>
        <ul className="not-found-links">
          {[...CATEGORIES, FESTIVE].map(c => <li key={c.slug}><Link href={`/shop/${c.slug}/`}>{c.name}</Link></li>)}
        </ul>
      </div>
    </section>
  );
}
