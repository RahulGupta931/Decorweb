'use client';
import { useRef } from 'react';
import Link from 'next/link';
import Slot from './Slot';
import { DraggableCardBody, DraggableCardContainer } from './DraggableCard';
import { categoryOf, type Product } from '@/lib/data';

/* Scattered product cards to pick up and toss around (Aceternity draggable-card demo, with our pieces).
   The page passes the pieces: ones with real photos, so no card shows an empty frame. */
export default function DraggableShowcase({ pieces }: { pieces: Product[] }) {
  // a drag that ends on a card title must not count as a click on its link
  const down = useRef({ x: 0, y: 0 });
  return (
    <section
      className="section dplay-sec"
      aria-labelledby="dplay-line"
      onPointerDownCapture={e => { down.current = { x: e.clientX, y: e.clientY }; }}
      onClickCapture={e => { if (Math.hypot(e.clientX - down.current.x, e.clientY - down.current.y) > 6) e.preventDefault(); }}
    >
      <div className="wide hd">
        <div>
          <p className="kicker">Pick one up</p>
          <h2 className="d-lg" id="dplay-line" data-reveal>Made by hand in Noida</h2>
        </div>
        <p className="hd-text">Drag the cards to look through a few pieces. Tap a name to see the details.</p>
      </div>
      <DraggableCardContainer className="dplay">
        {pieces.slice(0, 7).map(p => (
          <DraggableCardBody key={p.slug}>
            <Slot name={`${p.slug}-1`} alt={`${p.name}, ${p.material}`} art={categoryOf(p).art} label={false} />
            <h3 className="dplay-title"><Link href={`/product/${p.slug}/`}>{p.name}</Link></h3>
          </DraggableCardBody>
        ))}
      </DraggableCardContainer>
    </section>
  );
}
