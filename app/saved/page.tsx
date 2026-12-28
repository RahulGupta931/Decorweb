import { SavedList } from '@/components/Saved';
import { PieceRow, RangeCards } from '@/components/Cards';
import { PRODUCTS } from '@/lib/data';

// a visitor's own list: nothing here for a search engine
export const metadata = { title: 'Saved pieces', robots: { index: false }, alternates: { canonical: '/saved/' } };

const PIECES = ['tall-arch-mirror', 'cone-base-round-tray-table', 'jade-melon-teapot', 'coral-teardrop-vase'].map(s => PRODUCTS.find(p => p.slug === s)!);

export default function Saved() {
  return (
    <div className="home">
      <SavedList />
      <PieceRow soft kicker="From the catalog" title="Pieces to start with" items={PIECES} link={{ href: '/catalog/', label: `See all ${PRODUCTS.length} pieces` }} />
      <section className="section" aria-label="Product ranges"><div className="wide"><RangeCards /></div></section>
    </div>
  );
}
