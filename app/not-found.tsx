import Link from 'next/link';
import Hairline from '@/components/Hairline';
import { PieceRow, RangeCards } from '@/components/Cards';
import { PRODUCTS, wa } from '@/lib/data';

export const metadata = { title: 'Page not found' };

const PIECES = ['x-frame-upholstered-stool', 'tall-arch-mirror', 'cream-and-blue-scroll-teapot', 'royal-blue-fluted-vase'].map(s => PRODUCTS.find(p => p.slug === s)!);

export default function NotFound() {
  return (
    <div className="home">
      <section className="wide nf">
        <div>
          <h1 className="d-xl">This page is not on the shelf</h1>
          <p>It has moved, or never was. Try a range below, or ask us on WhatsApp.</p>
          <div className="hi-ctas">
            <Link className="btn btn-dark" href="/catalog/">Browse the catalog</Link>
            <a className="btn btn-secondary" href={wa('Hi, I could not find a page on your website.')} target="_blank" rel="noopener">Ask on WhatsApp</a>
          </div>
        </div>
        <Hairline name="parcel" className="nf-fig" />
      </section>
      <div className="wide"><RangeCards /></div>
      <PieceRow kicker="From the catalog" title="While you are here" items={PIECES} link={{ href: '/catalog/', label: `See all ${PRODUCTS.length} pieces` }} />
    </div>
  );
}
