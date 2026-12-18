import Link from 'next/link';
import Slot from './Slot';
import Hairline from './Hairline';
import { FIGURE, type Art } from '@/lib/data';

type Cta = { label: string; href: string };
const isExternal = (href: string) => href.startsWith('http');

/* Top of a listing page, in the home page's banner style. Three looks, picked by what pictures exist:
   photo   — one wide photo behind the text (e.g. <slug>-hero),
   collage — dark ground with product photos beside the text,
   art     — light ground with the collection's line figure. */
export default function PageBanner({ kicker, title, line, ctas, photo, collage = [], art }:
  { kicker: string; title: string; line?: string; ctas: Cta[]; photo?: string; collage?: string[]; art?: Art }) {
  const mode = photo ? 'photo' : collage.length >= 2 ? 'collage' : 'art';
  const dark = mode !== 'art';
  const pics = collage.slice(0, collage.length >= 6 ? 6 : collage.length >= 4 ? 4 : 3);
  return (
    <section className={`pb pb-${mode}`}>
      {photo && <Slot name={photo} alt="" label={false} eager />}
      <div className="wide pb-inner">
        <div className="pb-copy">
          <p className="kicker">{kicker}</p>
          <h1 className="d-xl">{title}</h1>
          {line && <p className="pb-line">{line}</p>}
          <div className="pb-ctas">
            {ctas.map((c, i) => {
              const cls = `btn ${i === 0 ? (dark ? 'btn-light' : 'btn-dark') : dark ? 'btn-outline-light' : 'btn-secondary'}`;
              return isExternal(c.href)
                ? <a key={c.label} className={cls} href={c.href} target="_blank" rel="noopener">{c.label}</a>
                : <Link key={c.label} className={cls} href={c.href}>{c.label}</Link>;
            })}
          </div>
        </div>
        {mode === 'collage' && (
          <div className={`pb-pics n${pics.length}`} aria-hidden="true">
            {pics.map(n => <Slot key={n} name={n} label={false} eager />)}
          </div>
        )}
        {mode === 'art' && art && <div className="pb-fig" aria-hidden="true"><Hairline name={FIGURE[art]} /></div>}
      </div>
    </section>
  );
}
