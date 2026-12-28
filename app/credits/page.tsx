import Link from 'next/link';
import Slot from '@/components/Slot';
import { RangeCards } from '@/components/Cards';
import { CATEGORIES } from '@/lib/data';
import credits from '@/lib/photo-credits.json';

export const metadata = { title: 'Photo credits', alternates: { canonical: '/credits/' }, robots: { index: false } };

/* Stand-in stock photos (Openverse) and who took them; CC BY photos must be credited. */
export default function Credits() {
  return (
    <div className="brand">
      <header className="wide ct-head">
        <h1 className="d-xl">Photo credits</h1>
        <div><p>These openly licensed photos stand in for collections that have no photos of our own yet.</p></div>
      </header>
      <ul className="wide crd">
        {credits.map(c => {
          const img = c.file.replace(/\.\w+$/, ''), cat = CATEGORIES.find(x => `nav-${x.slug}` === img);
          return (
            <li key={c.file}>
              <Slot name={img} label={false} />
              <div>
                {cat && <b><Link href={`/shop/${cat.slug}/`}>{cat.name}</Link></b>}
                <p><a className="link-inline" href={c.source} target="_blank" rel="noopener">{c.title || 'Untitled'}</a>{c.creator && <> by {c.creatorUrl ? <a className="link-inline" href={c.creatorUrl} target="_blank" rel="noopener">{c.creator}</a> : c.creator}</>}</p>
                <small>{c.licenseUrl ? <a className="link-inline" href={c.licenseUrl} target="_blank" rel="noopener">{c.license}</a> : c.license}</small>
              </div>
            </li>
          );
        })}
      </ul>
      <section className="section section-soft"><div className="wide"><RangeCards /></div></section>
    </div>
  );
}
