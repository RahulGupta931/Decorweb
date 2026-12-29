import Link from 'next/link';
import Hero from '@/components/Hero';
import Motion, { MovingBanner } from '@/components/home/Motion';
import PieceStage, { type Chapter } from '@/components/home/PieceStage';
import { ProductRanges, RequestRanges } from '@/components/home/Categories';
import { Journey, Points } from '@/components/Cards';
import { QuoteBuilder } from '@/components/HomeClient';
import { PIECES } from '@/components/showroom/pieces';
import { PRODUCTS, RANGES, countOf, productsIn, rangeHref, spread, type Art } from '@/lib/data';
import { PHOTO_SLUGS } from '@/lib/photos';
import './home.css';

export const metadata = { alternates: { canonical: '/' } };

/* What a buyer gets from buying at the maker (facts already stated across the site). */
const FACTS: { title: string; text: string; art: Art }[] = [
  { title: 'Made by us', text: 'Every piece comes out of our own Noida workshop.', art: 'pin' },
  { title: 'Maker’s prices', text: 'Dealer and bulk rates on every collection.', art: 'tag' },
  { title: 'See it on video', text: 'Any piece shown live on WhatsApp before you order.', art: 'video' },
  { title: 'Packed for fragile', text: 'Glass, ceramic and terracotta are packed to travel safely.', art: 'parcel' },
];

/* The 3D piece that turns in each range's tile. */
const TILES: Record<string, string> = { lighting: 'softlantern', furniture: 'c-table', ceramic: 'teapot', 'home-decor': 'vase', 'furniture-decor': 'ceramicknob', garden: 'metalpot' };

const chapter = (range: string, id: string, tint: string): Chapter => {
  const r = RANGES.find(r => r.id === range)!, slug = r.cats[0].slug, shown = PIECES.find(p => p.id === id)!.p!;
  const more = spread(productsIn(slug).filter(p => PHOTO_SLUGS.includes(p.slug) && p.type !== shown.type)).slice(0, 4);
  return { id, label: r.short, note: countOf(slug), href: rangeHref(r), tint, more: more.map(p => ({ slug: p.slug, name: p.name })) };
};
const CHAPTERS = [chapter('furniture', 'traytable', 'var(--raised)'), chapter('ceramic', 'coffeemug', 'var(--paper)'), chapter('home-decor', 'plate', 'var(--raised)')];

const CUTS = ['pouf', 'coffeemug', 'nesting', 'jar', 'stool', 'beermug', 'coffeetable', 'cakestand', 'traytable', 'plate', 'cupsaucer', 'teacup'].map(id => { const p = PIECES.find(x => x.id === id)!.p!; return { id, name: p.name, slug: p.slug }; });

export default function Home() {
  return (
    <Motion>
      <Hero />

      <section className="hm-ranges" aria-labelledby="ranges">
        <div className="hm-head"><h2 className="d-lg" id="ranges" data-split>Six ranges from one workshop</h2><Link className="hd-link" href="/catalog/">All {PRODUCTS.length} pieces</Link></div>
        <ul data-rise>
          {RANGES.map(r => {
            const id = TILES[r.id];
            return (
              <li key={r.id}>
                <Link href={rangeHref(r)}>
                  <span className="hm-turn" aria-hidden="true"><img src={`/showroom/home/${id}_turn.webp`} alt="" loading="lazy" data-turn /></span>
                  <span className="hm-name"><b>{r.name}</b><small>{r.line}</small><i>{r.cats.length > 1 ? `${r.cats.length} collections` : countOf(r.cats[0].slug)}</i></span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <PieceStage chapters={CHAPTERS} />
      <ProductRanges />

      <section className="hm-why night" aria-labelledby="why">
        <MovingBanner words={['Made in Noida', 'Sold direct', `${PRODUCTS.length} pieces online`, 'Shipped worldwide']} cuts={CUTS} />
        <div className="hm-facts">
          <h2 className="d-lg" id="why" data-split>Why buy from us</h2>
          <Points className="pts-4" items={FACTS} />
        </div>
      </section>

      <RequestRanges />

      <section className="hm-order" id="bulk" aria-labelledby="bulk-t">
        <div>
          <h2 className="d-lg" id="bulk-t" data-split>From your list to your door</h2>
          <p>Send your list and destination. We reply with export pricing, and you deal directly with the people who build your order.</p>
          <Journey />
        </div>
        <QuoteBuilder />
      </section>
    </Motion>
  );
}
