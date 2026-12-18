import { Suspense } from 'react';
import Catalog from '@/components/Catalog';
import PageBanner from '@/components/PageBanner';
import Marquee, { COLLECTIONS_TICKER } from '@/components/Marquee';
import ExportStrip from '@/components/ExportStrip';
import { PRODUCTS, CATEGORIES, wa } from '@/lib/data';
import { COVERS, PHOTO_SLUGS } from '@/lib/photos';

export const metadata = { title: 'Catalog', alternates: { canonical: '/catalog/' }, description: 'The full catalog: jhumars, lamps, side lamps, jhalar lights, table pots, clay and ceramic décor, tables, chairs and accent furniture.' };

export default function CatalogPage() {
  return (
    <div className="brand">
      <PageBanner
        kicker={`${PRODUCTS.length} products · ${CATEGORIES.length} collections`}
        title="The catalog"
        line="Browse everything, filter by finish, material or room, and send your list for a quote."
        collage={PHOTO_SLUGS.slice(0, 6).map(s => `${s}-1`)}
        ctas={[
          { label: 'Get the full catalogue', href: wa('Hi, please send me your latest catalogue.') },
          { label: 'Request export prices', href: wa('Hi, I am an importer. Please send your export price list.') },
        ]}
      />
      <Marquee label="Collections" items={COLLECTIONS_TICKER} />
      <Suspense><Catalog photos={PHOTO_SLUGS} covers={COVERS} /></Suspense>
      <ExportStrip />
    </div>
  );
}
