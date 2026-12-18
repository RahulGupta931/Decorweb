'use client';
import { useEffect, useRef, useState } from 'react';

/* Horizontal snap row with previous / next buttons (Apple store shelf). */
export default function Scroller({ children, label }: { children: React.ReactNode; label: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const update = () => {
    const t = track.current;
    if (t) setEdge({ start: t.scrollLeft < 8, end: t.scrollLeft + t.clientWidth >= t.scrollWidth - 8 });
  };
  useEffect(update, []);
  const go = (dir: number) => track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.8, behavior: 'smooth' });
  return (
    <div className="scroller">
      <div className="scroller-track" ref={track} onScroll={update} role="region" aria-label={label} tabIndex={0}>{children}</div>
      <div className="scroller-nav">
        <button onClick={() => go(-1)} disabled={edge.start} aria-label="Previous">‹</button>
        <button onClick={() => go(1)} disabled={edge.end} aria-label="Next">›</button>
      </div>
    </div>
  );
}
