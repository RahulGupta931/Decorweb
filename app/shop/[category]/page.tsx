import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import Catalog from '@/components/Catalog';
import PageBanner from '@/components/PageBanner';
import Hairline from '@/components/Hairline';
import { PieceRow, RelatedCollections } from '@/components/Cards';
import ExportStrip from '@/components/ExportStrip';
import { PIECES } from '@/components/showroom/pieces';
import { CATEGORIES, RANGES, countOf, productsIn, spread, STEPS, typeArt, wa } from '@/lib/data';
import { COVERS, PHOTO_SLUGS, goesWith, hasPhoto, photosFirst, siblings, wallOf } from '@/lib/photos';

export const generateStaticParams = () => CATEGORIES.map(c => ({ category: c.slug }));

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const c = CATEGORIES.find(x => x.slug === category);
  return { title: c?.name, description: c?.line, alternates: { canonical: `/shop/${category}/` } };
}

export default async function Category({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const c = CATEGORIES.find(x => x.slug === category);
  if (!c) notFound();
  const items = productsIn(c.slug);
  const shots = spread(photosFirst(items)).filter(p => PHOTO_SLUGS.includes(p.slug)).map(p => p.slug).slice(0, 15);
  const shown = PIECES.find(x => x.slug === c.slug);
  const name = c.name.toLowerCase(), hero = hasPhoto(`${c.slug}-hero`); // a banner photo of its own wins over the moving pieces
  return (
    <div className="brand">
      <PageBanner
        note={countOf(c.slug)}
        title={c.name}
        line={c.line}
        cols={!hero && shots.length >= 6 ? wallOf(shots, 3) : undefined}
        photo={hero ? `${c.slug}-hero` : COVERS[c.slug].photo ? COVERS[c.slug].img : undefined}
        art={c.art}
        tint={RANGES.find(r => r.cats.includes(c))?.tint}
        ctas={[
          { label: 'Request export prices', href: wa(`Hi, I am an importer. Please send export prices for your ${name}.`) },
          { label: 'Bulk quote', href: `/trade/?for=${c.slug}#quote` },
        ]}
      />
      {items.length
        ? <Suspense><Catalog category={c.slug} photos={PHOTO_SLUGS} /></Suspense>
        : (
          <section className="section">
            <div className="wide soon">
              <div>
                <h2 className="d-lg">{c.types ? 'What we make' : 'How to order'}</h2>
                <p>Designs in this collection are not online yet. Tell us what you need and we send photos, sizes and prices on WhatsApp.</p>
                <a className="btn btn-secondary" href={wa(`Hi, please send designs and prices for your ${name}.`)} target="_blank" rel="noopener">Ask for {name}</a>
                {shown && <p><a className="link-inline" href={`/showroom/#${shown.id}`}>See an example in 3D</a></p>}
              </div>
              {c.types
                ? <ul>{c.types.map(t => <li key={t}><a href={wa(`Hi, please send designs and prices for: ${t} (${c.name}).`)} target="_blank" rel="noopener"><Hairline name={typeArt(c, t)} icon /><b>{t}</b><small>Ask for designs</small></a></li>)}</ul>
                : <ul>{STEPS.map(s => <li key={s.title}><div><Hairline name={s.art} icon /><b>{s.title}</b><small>{s.text}</small></div></li>)}</ul>}
            </div>
          </section>
        )}
      <PieceRow kicker={`Goes with ${name}`} title="Pairs well with" items={goesWith(c)} link={{ href: '/catalog/', label: 'Full catalog' }} />
      <RelatedCollections kicker={c.section ?? c.group} list={siblings(c)} soft />
      <ExportStrip about={`your ${name}`} />
    </div>
  );
}
