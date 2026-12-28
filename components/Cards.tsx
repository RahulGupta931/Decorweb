import Link from 'next/link';
import Slot from './Slot';
import Hairline from './Hairline';
import ProductCard from './ProductCard';
import Head from './SectionHead';
import RouteMap from './RouteMap';
import { RANGES, SITE, STEPS, catalogHref, countOf, shortType, typeHref, wa, type Art, type Category, type Product } from '@/lib/data';
import { COVERS } from '@/lib/photos';

/* The cards every page shares. All rows are made to come out even: six ranges, six or eight collections, four or eight pieces. */

/** The six ranges as icon cards. */
export function RangeCards({ label = 'Product ranges' }: { label?: string }) {
  return (
    <nav className="rgc" aria-label={label}>
      {RANGES.map(r => (
        <Link key={r.id} href={r.cats.length > 1 ? catalogHref(r.cats) : `/shop/${r.cats[0].slug}/`}>
          <Hairline name={r.art} icon />
          <span><b>{r.name}</b><small>{r.line}</small></span>
        </Link>
      ))}
    </nav>
  );
}

/** Collections as cards: the photo, or its line figure when there is none; types adds a button per kind of piece; ask adds a last card that asks for a design. */
export function CollectionCards({ list, types = false, ask }: { list: Category[]; types?: boolean; ask?: string }) {
  return (
    <ul className="ccs">
      {list.map(c => (
        <li key={c.slug} className="cc">
          <Link className="cc-pic" href={`/shop/${c.slug}/`} tabIndex={-1} aria-hidden="true"><Slot name={COVERS[c.slug].img} art={c.art} missing={!COVERS[c.slug].photo} label={false} /></Link>
          <h3><Link href={`/shop/${c.slug}/`}>{c.name}</Link></h3>
          {types && c.types
            ? <p className="cc-types">{c.types.map(t => <Link key={t} href={typeHref(c, t)}>{shortType(t)}</Link>)}</p>
            : <p>{types ? c.line : countOf(c.slug)}</p>}
        </li>
      ))}
      {ask && (
        <li className="cc cc-ask">
          <a href={wa(ask)} target="_blank" rel="noopener">
            <Hairline name="list" className="cc-fig" />
            <b>Ask for a design</b>
            <span>Send a photo or a size and we reply on WhatsApp.</span>
          </a>
        </li>
      )}
    </ul>
  );
}

/** Icon, title and a line of text. */
export function Points({ items, className = '' }: { items: { title: string; text: string; art: Art }[]; className?: string }) {
  return (
    <ul className={`pts ${className}`}>
      {items.map(i => <li key={i.title}><Hairline name={i.art} icon /><b>{i.title}</b><span>{i.text}</span></li>)}
    </ul>
  );
}

/** The four steps of an order along a line that is drawn as you scroll. */
export function Journey({ row = false }: { row?: boolean }) {
  return (
    <ol className={`jr ${row ? 'jr-row' : ''}`}>
      {STEPS.map(s => <li key={s.title}><Hairline name={s.art} icon /><div><b>{s.title}</b><p>{s.text}</p></div></li>)}
    </ol>
  );
}

/** Export: routes from the workshop, our hours in each market's time and a way to ask for prices. */
export function ExportMap({ id, title, text, children }: { id: string; title: string; text: string; children?: React.ReactNode }) {
  return (
    <section className="export" id={id} aria-labelledby={`${id}-t`}>
      <div className="wide hd">
        <h2 className="d-lg" id={`${id}-t`} data-reveal>{title}</h2>
        <p className="hd-text">{text} Workshop hours are {SITE.hours}, India time.</p>
      </div>
      <div className="wide"><RouteMap />{children}</div>
    </section>
  );
}

/** A row of pieces with a head. */
export function PieceRow({ items, kicker, title, link, soft = false }: { items: Product[]; kicker: string; title: string; link?: { href: string; label: string }; soft?: boolean }) {
  if (items.length < 4) return null; // a part-filled row is worse than none
  return (
    <section className={`section ${soft ? 'section-soft' : ''}`}>
      <Head kicker={kicker} title={title} link={link} />
      <div className="wide"><div className="pgrid pgrid-4">{items.map(p => <ProductCard key={p.slug} p={p} />)}</div></div>
    </section>
  );
}

/** Related collections with a head. */
export function RelatedCollections({ list, kicker, title = 'Related collections', soft = false }: { list: Category[]; kicker: string; title?: string; soft?: boolean }) {
  return (
    <section className={`section ${soft ? 'section-soft' : ''}`}>
      <Head kicker={kicker} title={title} link={{ href: '/catalog/', label: 'Full catalog' }} />
      <div className="wide ccs-6"><CollectionCards list={list} /></div>
    </section>
  );
}
