'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Slot from './Slot';

/* Lamps that come on one after another as you reach them, with a switch. Without scripts they are simply on. */
export default function Lamps({ list }: { list: { slug: string; name: string; img: string; note: string }[] }) {
  const [on, setOn] = useState(true);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let first = true;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setOn(true); io.disconnect(); }
      else if (first) setOn(false); // still below the screen: dark until reached
      first = false;
    }, { threshold: .35 });
    io.observe(box.current!);
    return () => io.disconnect();
  }, []);
  return (
    <div className={`lamps ${on ? 'on' : ''}`} ref={box}>
      <ul>
        {list.map((l, i) => (
          <li key={l.slug} style={{ '--i': i } as React.CSSProperties}><Link href={`/shop/${l.slug}/`}><Slot name={l.img} label={false} /><b>{l.name}</b><small>{l.note}</small></Link></li>
        ))}
      </ul>
      <button className="lamps-switch" role="switch" aria-checked={on} onClick={() => setOn(!on)}><i aria-hidden="true" /><span>Lights {on ? 'on' : 'off'}</span></button>
    </div>
  );
}
