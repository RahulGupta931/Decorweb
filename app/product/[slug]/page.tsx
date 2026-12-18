import Link from 'next/link';
import { notFound } from 'next/navigation';
import ProductView from '@/components/ProductView';
import ProductCard from '@/components/ProductCard';
import Scroller from '@/components/Scroller';
import ShareButton from '@/components/ShareButton';
import JsonLd from '@/components/JsonLd';
import SectionHead from '@/components/SectionHead';
import ExportStrip from '@/components/ExportStrip';
import { PRODUCTS, SITE, categoryOf, metric, wa } from '@/lib/data';
import { photosFirst } from '@/lib/photos';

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
  const related = photosFirst(PRODUCTS.filter(x => x.slug !== p.slug && (x.category === p.category || x.rooms.some(r => p.rooms.includes(r))))).slice(0, 8);
  const specs: Record<string, string> = { Material: p.material, Finishes: p.finishes.map(f => f.name).join(', '), Sizes: p.sizes.map(metric).join(', '), ...p.specs, 'Product code': p.slug };

  return (
    <div className="brand">
      {/* Apple-style product sub-nav */}
      <div className="subnav">
        <div className="wide subnav-row">
          <b>{p.name}</b>
          <nav aria-label="Product">
            <a href="#overview">Overview</a>
            <a href="#specs">Specs</a>
            <Link href={`/shop/${cat.slug}/`}>All {cat.name}</Link>
            <a className="btn btn-dark btn-sm" href="#overview">Enquire</a>
          </nav>
        </div>
      </div>
      <div className="wide">
        <div className="crumbs-row">
          <nav aria-label="Breadcrumb" className="t-caption muted">
            <Link href="/catalog/">Catalog</Link> › <Link href={`/shop/${cat.slug}/`}>{cat.name}</Link> › {p.name}
          </nav>
          <ShareButton title={p.name} />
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
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'Product', name: p.name, description: p.description, material: p.material,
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
        <section className="section">
          <SectionHead kicker="Pieces that go well together" title="You may also like" link={{ href: `/shop/${cat.slug}/`, label: `All ${cat.name}` }} />
          <Scroller label="Related products">{related.map(r => <ProductCard key={r.slug} p={r} />)}</Scroller>
        </section>
      )}
      <ExportStrip about={`the ${p.name}`} />
    </div>
  );
}
