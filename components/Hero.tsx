import Link from 'next/link';
import PhotoWall from './PhotoWall';
import Clocks from './Clocks';
import { wa } from '@/lib/data';
import { ROOM_SHOTS, wallOf } from '@/lib/photos';

/* Home opening: what we make and for whom, beside our own pieces drifting past. */
export default function Hero() {
  return (
    <section className="ho" aria-labelledby="ho-title">
      <div className="ho-copy">
        <h1 className="hi-title" id="ho-title">Lighting, home and garden décor from India</h1>
        <p className="hi-line">Made in our Noida workshop and sold direct to importers, shops and homes.</p>
        <div className="hi-ctas">
          <a className="btn btn-dark" href={wa('Hi, I am an importer. Please send your export price list.')} target="_blank" rel="noopener">Request export prices</a>
          <Link className="btn btn-secondary" href="/catalog/">Browse the catalog</Link>
        </div>
        <Clocks />
      </div>
      <PhotoWall cols={wallOf(ROOM_SHOTS, 3)} eager />
    </section>
  );
}
