import Link from 'next/link';
import { CATEGORIES, RANGES, countOf, optionsOf, productsIn, rangeHref, typeHref, wa } from '@/lib/data';
import { HAVE, PHOTO_SLUGS } from '@/lib/photos';

/* One section per range on the home page. Ranges with products show our photos of each type; the others show our own 3D example designs, because nothing is online yet. */
const range = (id: string) => RANGES.find(r => r.id === id)!;

/* The photo of a type, where another one suits its place better than the type's first. */
const SHOT: Record<string, string> = {
  'Bedside Table': 'round-nesting-side-tables-white-marble-look', 'Coffee Table': 'round-nesting-coffee-tables-dark-brown-marble-look', Upholstery: 'x-frame-upholstered-stool', 'Wall Décor': 'boho-sun-and-rainbow-plates',
  'Flower Vase': 'royal-blue-fluted-vase', 'Coffee Mug': 'blue-and-white-stripe-mug', 'Tea Cup': 'maroon-and-caramel-cup', 'Cup & Saucer': 'amber-reactive-cup-and-saucer', 'Cake Stand': 'white-ribbed-cake-stand', 'Storage Container': 'green-stripe-jar-with-pink-lid', 'Beer Mug': 'blue-ringed-beer-mug',
};
/* The 3D example for a collection, or a type of knob or handle, that has no products online. */
const CUT: Record<string, string> = {
  'metal-lighting': 'cagelamp', 'terracotta-lighting': 'clayshade', 'ceramic-lamps': 'ceramiclamp', 'alabaster-lamps': 'alabaster', 'wood-lighting': 'woodlamp', 'soft-lighting': 'softlantern', 'lamp-shades': 'rafiashade',
  'Ceramic Knob': 'ceramicknob', 'Resin Knob': 'resinknob', 'Metal Knob': 'metalknob', 'Metal Handle': 'metalhandle', 'Leather Handle': 'leatherhandle',
  'rain-chains': 'rainchain', 'bird-baths': 'birdbath', 'bird-feeders': 'birdfeeder', hooks: 'gardenhook', 'switch-plates': 'switchplate', 'terracotta-planters': 'claypot', 'ceramic-planters': 'glazedpot', 'metal-planters': 'metalpot',
};

/** example: a ribbon says these are not products you can order from stock. */
function Head({ id, text, link, example = false }: { id: string; text: string; link: string; example?: boolean }) {
  const r = range(id);
  return <div className="kd-head"><h2 className="d-lg" id={`kd-${id}`} data-split>{r.name}</h2>{example && <span className="ribbon">Example designs</span>}<p>{text}</p><Link className="hd-link" href={rangeHref(r)}>{link}</Link></div>;
}

/** The types of a range, each with a photo. */
function Types({ id, text }: { id: string; text: string }) {
  const r = range(id);
  return (
    <section className={`kd kd-${id}`} aria-labelledby={`kd-${id}`}>
      <Head id={id} text={text} link={`See all ${countOf(r.cats[0].slug)}`} />
      <ul className="kd-row" data-rise>
        {optionsOf(r, HAVE).map(o => (
          <li key={o.key}><Link href={o.href}><span className="kd-pic"><img src={`/images/${SHOT[o.key] ? `${SHOT[o.key]}-1` : o.img}.webp`} alt="" loading="lazy" data-zoom /></span><span className="kd-cap"><b>{o.name}</b><small>{o.note}</small></span></Link></li>
        ))}
      </ul>
    </section>
  );
}

/** Mirrors, vases and wall décor: a large photo of each, with four more pieces beside it. */
function Decor() {
  const c = range('home-decor').cats[0];
  return (
    <section className="kd kd-home-decor" aria-labelledby="kd-home-decor">
      <Head id="home-decor" text={c.line} link={`See all ${countOf(c.slug)}`} />
      <ul className="kd-row" data-rise>
        {optionsOf(range('home-decor'), HAVE).map(o => {
          const main = SHOT[o.key] ?? o.img.replace(/-1$/, ''), more = productsIn(c.slug).filter(p => p.type === o.key && p.slug !== main && PHOTO_SLUGS.includes(p.slug)).slice(0, 4);
          return (
            <li key={o.key}>
              <Link href={typeHref(c, o.key)}><span className="kd-pic"><img src={`/images/${main}-1.webp`} alt="" loading="lazy" data-zoom /></span><span className="kd-cap"><b>{o.name}</b><small>{o.note}</small></span></Link>
              <div className="kd-more">{more.map(p => <Link key={p.slug} href={`/product/${p.slug}/`} aria-label={p.name}><img src={`/images/${p.slug}-1.webp`} alt="" loading="lazy" /></Link>)}</div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** A range on request: its collections or types as 3D examples. ask: a last tile that opens WhatsApp. */
function Examples({ id, text, link, ask = false }: { id: string; text: string; link: string; ask?: boolean }) {
  const r = range(id);
  return (
    <section className={`kd kd-ex kd-${id}`} aria-labelledby={`kd-${id}`}>
      <Head id={id} text={text} link={link} example />
      <ul className="kd-row" data-rise>
        {optionsOf(r, HAVE).map(o => <li key={o.key}><Link href={o.href}><span className="kd-pic"><img src={`/showroom/home/${CUT[o.key]}.webp`} alt="" loading="lazy" /></span><span className="kd-cap"><b>{o.name.replace('Lighting in ', '')}</b></span></Link></li>)}
        {ask && <li className="kd-ask"><a href={wa(`Hi, please send designs and prices for: ${r.name}.`)} target="_blank" rel="noopener"><b>Ask for designs</b><small>Photos and prices on WhatsApp</small></a></li>}
      </ul>
    </section>
  );
}

export const ProductRanges = () => <>
  <Types id="furniture" text={CATEGORIES.find(c => c.slug === 'small-furniture')!.line} />
  <Types id="ceramic" text={CATEGORIES.find(c => c.slug === 'ceramics')!.line} />
  <Decor />
</>;
export const RequestRanges = () => <>
  <Examples id="lighting" text="Seven materials and styles. Tell us what you need and we send photos, sizes and prices." link="See the lighting" ask />
  <div className="kd-two">
    <Examples id="furniture-decor" text="Ask for photos and prices." link="See knobs and handles" ask />
    <Examples id="garden" text="For gardens, patios and walls. Ask for photos and prices." link="See the garden range" />
  </div>
</>;
