import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import Catalog from '@/components/Catalog';
import PageBanner from '@/components/PageBanner';
import Marquee, { COLLECTIONS_TICKER } from '@/components/Marquee';
import ExportStrip from '@/components/ExportStrip';
import { allCollections, productsIn, wa } from '@/lib/data';
import { COVERS, PHOTO_SLUGS, hasPhoto, photosFirst } from '@/lib/photos';

export const generateStaticParams = () => allCollections.map(c => ({ category: c.slug }));

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const c = allCollections.find(x => x.slug === category);
  return { title: c?.name, description: c?.line, alternates: { canonical: `/shop/${category}/` } };
}

export default async function Category({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const c = allCollections.find(x => x.slug === category);
  if (!c) notFound();
  const items = productsIn(c.slug);
  const shots = photosFirst(items).filter(p => PHOTO_SLUGS.includes(p.slug)).map(p => `${p.slug}-1`);
  const name = c.name.toLowerCase();
  return (
    <div className="brand">
      <PageBanner
        kicker={`${c.group} · ${items.length} pieces`}
        title={c.name}
        line={c.line}
        photo={hasPhoto(`${c.slug}-hero`) ? `${c.slug}-hero` : undefined}
        collage={shots}
        art={c.art}
        ctas={[
          { label: 'Request export prices', href: wa(`Hi, I am an importer. Please send export prices for your ${name}.`) },
          { label: 'Bulk quote', href: '/#bulk' },
        ]}
      />
      <Marquee label="Collections" items={COLLECTIONS_TICKER} />
      <Suspense><Catalog category={c.slug} photos={PHOTO_SLUGS} covers={COVERS} /></Suspense>
      <ExportStrip about={`your ${name}`} />
    </div>
  );
}
