'use client';
import { useState } from 'react';
import Link from 'next/link';
import Slot from './Slot';

export type Shot = { slug: string; name: string; img: string };

/* Our pieces drifting past: columns that move up and down in turn, rows on phones (row: a row everywhere). Each column holds its photos twice and moves by one copy, so the loop has no seam.
   Pointing at it or focusing a photo holds it, the button stops it, and with reduced motion it stands still. */
export default function PhotoWall({ cols, row = false, eager = false }: { cols: Shot[][]; row?: boolean; eager?: boolean }) {
  const [still, setStill] = useState(false);
  const list = (shots: Shot[], copy: boolean) => (
    <ul inert={copy}>
      {shots.map((s, i) => (
        <li key={s.img}><Link href={`/product/${s.slug}/`} aria-label={s.name}><Slot name={s.img} label={false} eager={eager && !copy && i < 3} /><span aria-hidden="true">{s.name}</span></Link></li>
      ))}
    </ul>
  );
  return (
    <div className={`wall ${row ? 'is-row' : ''} ${still ? 'is-still' : ''}`}>
      {cols.map((c, i) => <div className="wall-col" key={i}><div className="wall-track" style={{ '--t': `${c.length * 9 + i * 7}s` } as React.CSSProperties}>{list(c, false)}{list(c, true)}</div></div>)}
      <button className="wall-pause" aria-label={still ? 'Play the moving photos' : 'Pause the moving photos'} onClick={() => setStill(!still)}>
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d={still ? 'M8 5v14l11-7z' : 'M7 5h3v14H7zM14 5h3v14h-3z'} /></svg>
      </button>
    </div>
  );
}
