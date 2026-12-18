import Link from 'next/link';
import { CATEGORIES, FESTIVE, MARKETS, isRtl } from '@/lib/data';

type Item = { label: string; href?: string; lang?: string };

/** Every collection, as links. */
export const COLLECTIONS_TICKER: Item[] = [...CATEGORIES, FESTIVE].map(c => ({ label: c.name, href: `/shop/${c.slug}/` }));
/** Export markets in their own language. */
export const MARKETS_TICKER: Item[] = [...MARKETS.map(m => ({ label: m.native, lang: m.lang })), { label: 'Worldwide' }];

/* Endless ticker. The row is drawn twice and the track slides left by one copy, so the loop has no seam.
   Hover pauses it; with reduced motion it stands still and scrolls by hand. Short lists repeat to fill wide screens. */
export default function Marquee({ items, label, reverse = false, className = '' }: { items: Item[]; label: string; reverse?: boolean; className?: string }) {
  const list = items.length < 10 ? [...items, ...items] : items;
  const row = (copy: boolean) => (
    <ul aria-hidden={copy || undefined}>
      {list.map((it, i) => (
        <li key={i}>
          {it.href
            ? <Link href={it.href} tabIndex={copy || i >= items.length ? -1 : undefined}>{it.label}</Link>
            : <span lang={it.lang} dir={it.lang && isRtl(it.lang) ? 'rtl' : undefined}>{it.label}</span>}
        </li>
      ))}
    </ul>
  );
  return (
    <div className={`mq ${reverse ? 'mq-rev' : ''} ${className}`} role="region" aria-label={label}>
      <div className="mq-track">{row(false)}{row(true)}</div>
    </div>
  );
}
