import Link from 'next/link';
import Slot from './Slot';
import Hairline from './Hairline';
import PhotoWall, { type Shot } from './PhotoWall';
import { type Art } from '@/lib/data';

type Cta = { label: string; href: string };
const isExternal = (href: string) => /^(http|mailto)|\.pdf$/.test(href);

/* Top of a page: the words on the range's own tint, and beside them what pictures there are:
   wall — six pieces or more drift past, photo — one photo that opens up, or the line figure when there is none. children take the place of the picture. */
export default function PageBanner({ note, title, line, ctas = [], cols, photo, art, tint, children }:
  { note?: string; title: string; line?: string; ctas?: Cta[]; cols?: Shot[][]; photo?: string; art?: Art; tint?: string; children?: React.ReactNode }) {
  return (
    <section className="pb" style={tint ? { background: tint } : undefined}>
      <div className="pb-copy">
        {note && <p className="pb-kick">{art && <Hairline name={art} icon />}<span>{note}</span></p>}
        <h1 className="d-xl">{title}</h1>
        {line && <p className="pb-line">{line}</p>}
        {ctas.length > 0 && (
          <div className="pb-ctas">
            {ctas.map((c, i) => {
              const cls = `btn ${i ? 'btn-secondary' : 'btn-dark'}`;
              return isExternal(c.href)
                ? <a key={c.label} className={cls} href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noopener">{c.label}</a>
                : <Link key={c.label} className={cls} href={c.href}>{c.label}</Link>;
            })}
          </div>
        )}
      </div>
      <div className="pb-side">
        {children ?? (cols ? <PhotoWall cols={cols} eager /> : photo ? <Slot name={photo} className="pb-one" label={false} eager /> : art && <Hairline name={art} className="pb-fig" />)}
      </div>
    </section>
  );
}
