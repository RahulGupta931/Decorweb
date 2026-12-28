import Link from 'next/link';
import { notFound } from 'next/navigation';
import ProductView from '@/components/ProductView';
import ProductCard from '@/components/ProductCard';
import Scroller from '@/components/Scroller';
import ShareButton from '@/components/ShareButton';
import JsonLd from '@/components/JsonLd';
import SectionHead from '@/components/SectionHead';
import ExportStrip from '@/components/ExportStrip';
import { RecentlyViewed, SaveButton } from '@/components/Saved';
import { PieceRow, RelatedCollections } from '@/components/Cards';
import { HELP, PRODUCTS, SITE, categoryOf, imagesOf, metric, refOf, wa } from '@/lib/data';
import { goesWith, hasPhoto, sameColour, siblings, similarTo } from '@/lib/photos';

/* price, packing, seeing it first, export */
const ASKED = [HELP[0].items[1], HELP[1].items[2], HELP[2].items[0], HELP[1].items[0]];

export const generateStaticParams = () => PRODUCTS.map(p => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = PRODUCTS.find(x => x.slug === slug);
  return { title: p?.name, description: p?.description, alternates: { canonical: `/product/${slug}/` }, openGraph: { title: p?.name, description: p?.description, url: `/product/${slug}/` } };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = PRODUCTS.find(x => x.slug === slug);
  if (!p) notFound();
  const cat = categoryOf(p);
  const related = similarTo(p);
  const colour = sameColour(p), matched = colour.length === 4;
  const specs: Record<string, string> = { ...(p.type && { Type: p.type }), Material: p.material, Finishes: p.finishes.map(f => f.name).join(', '), Sizes: p.sizes.map(metric).join(', '), ...p.specs, 'Product code': p.slug };

  return (
    <div className="brand">
      {/* Apple-style product sub-nav */}
      <div className="subnav">
        <div className="wide subnav-row">
          <b>{p.name}</b>
          <nav aria-label="Product">
            <a href="#overview">Overview</a>
            <a href="#specs">Specs</a>
            <a href="#ordering">Ordering</a>
            {related.length > 0 && <a href="#related">Related</a>}
            <Link href={`/shop/${cat.slug}/`}>All {cat.name}</Link>
            <a className="btn btn-dark btn-sm" href="#overview">Enquire</a>
          </nav>
        </div>
      </div>
      <div className="wide">
        <div className="crumbs-row">
          <nav aria-label="Breadcrumb" className="t-caption muted">
            <Link href="/catalog/">Catalog</Link> › {cat.group} › <Link href={`/shop/${cat.slug}/`}>{cat.name}</Link> › {p.type && <><a href={`/shop/${cat.slug}/?type=${encodeURIComponent(p.type)}`}>{p.type}</a> › </>}{p.name}
          </nav>
          <div className="crumbs-tools"><SaveButton p={p} label /><ShareButton title={p.name} /></div>
        </div>
        <ProductView p={p} />
      </div>
      <section className="section section-soft" id="specs">
        <div className="wide specs-split">
          <div className="specs-side">
            <p className="kicker">Specifications</p>
            <h2 className="d-lg" data-reveal>Tech specs</h2>
            <p className="hd-text">Need a detail that isn’t here? Ask us on WhatsApp and we will send it.</p>
            <a className="hd-link" href={wa(`Hi, I have a question about the ${p.name}.`)} target="_blank" rel="noopener">Ask about this piece</a>
          </div>
          <table className="specs">
            <tbody>{Object.entries(specs).map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody>
          </table>
        </div>
      </section>
      <section className="section" id="ordering" aria-labelledby="ordering-t">
        <div className="wide fq">
          <div>
            <h2 className="d-lg" id="ordering-t">Ordering this piece</h2>
            <p>Prices, packing and export in short.</p>
            <Link className="hd-link" href="/faq/">All questions</Link>
          </div>
          <div className="qa">{ASKED.map(f => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
        </div>
      </section>
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'Product', name: p.name, description: p.description, material: p.material, sku: refOf(p), image: imagesOf(p).filter(hasPhoto).map(n => `${SITE.url}/images/${n}.webp`),
        category: cat.name, url: `${SITE.url}/product/${p.slug}/`, brand: { '@type': 'Brand', name: SITE.name },
        color: p.finishes.map(f => f.name).join(', '),
      }} />
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Catalog', item: `${SITE.url}/catalog/` },
          { '@type': 'ListItem', position: 2, name: cat.name, item: `${SITE.url}/shop/${cat.slug}/` },
          { '@type': 'ListItem', position: 3, name: p.name },
        ],
      }} />
      {related.length > 0 && (
        <section className="section section-soft" id="related">
          <SectionHead kicker={p.type ?? cat.name} title="More like this" link={{ href: `/shop/${cat.slug}/`, label: `All ${cat.name}` }} />
          <Scroller label="Related products">{related.map(r => <ProductCard key={r.slug} p={r} />)}</Scroller>
        </section>
      )}
      <PieceRow kicker={matched ? 'From other collections' : `Goes with ${cat.name.toLowerCase()}`} title={matched ? 'In the same colours' : 'Pairs well with'} items={matched ? colour : goesWith(cat)} link={{ href: '/catalog/', label: 'Full catalog' }} />
      <RelatedCollections kicker={cat.group} list={siblings(cat)} soft />
      <RecentlyViewed slug={p.slug} />
      <ExportStrip about={`the ${p.name}`} />
    </div>
  );
}
