import { Suspense } from 'react';
import Catalog from '@/components/Catalog';
import ExportStrip from '@/components/ExportStrip';
import PageBanner from '@/components/PageBanner';
import { Journey } from '@/components/Cards';
import { PRODUCTS, wa } from '@/lib/data';
import { COVERS, PHOTO_SLUGS, ROOM_SHOTS, wallOf } from '@/lib/photos';

export const metadata = { title: 'Catalog', alternates: { canonical: '/catalog/' }, description: 'The full catalog of home décor (lighting in metal, terracotta, ceramic, alabaster and wood, lamp shades, small modern furniture, ceramic, mirrors, vases, wall décor, furniture knobs and handles) and garden décor (rain chains, bird baths and feeders, hooks, wall switch plates and planters).' };

export default function CatalogPage() {
  return (
    <div className="brand">
      <PageBanner title="The catalog" line={`${PRODUCTS.length} pieces in six ranges. Add what you like to your bag, or ask for designs that are not online yet, and we reply with prices.`} tint="#efe9df" cols={wallOf([...ROOM_SHOTS].reverse(), 3)}
        ctas={[{ label: 'Request export prices', href: wa('Hi, I am an importer. Please send your export price list.') }, { label: 'Download catalogue (PDF)', href: '/arsha-export-catalogue.pdf' }]} />
      <Suspense><Catalog photos={PHOTO_SLUGS} covers={COVERS} /></Suspense>
      <section className="section" aria-label="How an order works"><div className="wide"><Journey row /></div></section>
      <ExportStrip />
    </div>
  );
}
