import Link from 'next/link';
import RoomHero from './RoomHero';
import { wa } from '@/lib/data';

/* Home opening: what we make and for whom, in a real sunlit room where our own pieces stand in 3D, one at a time. */
export default function Hero() {
  return (
    <RoomHero>
      <h1 className="hi-title" id="ho-title">Lighting, home and garden décor from India</h1>
      <p className="hi-line">Made in our Noida workshop and sold direct to importers, shops and homes.</p>
      <div className="hi-ctas">
        <a className="btn btn-dark" href={wa('Hi, I am an importer. Please send your export price list.')} target="_blank" rel="noopener">Request export prices</a>
        <Link className="btn btn-secondary" href="/catalog/">Browse the catalog</Link>
      </div>
    </RoomHero>
  );
}
