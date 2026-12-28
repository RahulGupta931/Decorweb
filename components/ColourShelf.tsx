'use client';
import { useState } from 'react';
import Link from 'next/link';
import ProductCard from './ProductCard';
import { morph } from '@/lib/morph';
import { PRODUCTS } from '@/lib/data';

type Hue = { name: string; hex: string; n: number; slugs: string[] };

/* Pick a colour and the shelf changes to pieces that come in it. A piece in both glides to its new place. */
export default function ColourShelf({ hues, mixed }: { hues: Hue[]; mixed: string[] }) {
  const [hue, setHue] = useState<Hue | null>(null);
  const slugs = hue?.slugs ?? mixed;
  return (
    <>
      <div className="hues" role="group" aria-label="Colours">
        {hues.map(h => (
          <button key={h.name} aria-pressed={h === hue} onClick={() => morph(() => setHue(h === hue ? null : h))}><i style={{ background: h.hex }} aria-hidden="true" /><b>{h.name}</b><small>{h.n}</small></button>
        ))}
      </div>
      <div className="pgrid pgrid-4" aria-live="polite">
        {slugs.map(s => <div key={s} className="cs-item" style={{ viewTransitionName: `cs-${s}` }}><ProductCard p={PRODUCTS.find(p => p.slug === s)!} /></div>)}
      </div>
      <p className="cs-more"><Link className="btn btn-secondary" href={hue ? `/catalog/?fin=${encodeURIComponent(hue.name)}` : '/catalog/'}>{hue ? `See all ${hue.n} pieces in ${hue.name.toLowerCase()}` : `See all ${PRODUCTS.length} pieces`}</Link></p>
    </>
  );
}
