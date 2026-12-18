'use client';
import { useEffect, useRef, useState } from 'react';
import { openNow } from '@/lib/data';

/* Footer motion: plays the reveal when the footer comes into view, lets a light follow the pointer,
   and fills the back-to-top ring with how far down the page you are. */
export function ToTop() {
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const b = btn.current, foot = b?.closest('footer');
    if (!b || !foot) return;
    foot.classList.add('arm'); // hide the parts that rise in, only now that JS will reveal them
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (foot.classList.add('in'), io.disconnect()), { threshold: .12 });
    io.observe(foot);
    let raf = 0;
    const scroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const max = document.documentElement.scrollHeight - innerHeight;
        b.style.setProperty('--sp', String(max > 0 ? scrollY / max : 0));
      });
    };
    scroll();
    addEventListener('scroll', scroll, { passive: true });
    return () => { io.disconnect(); removeEventListener('scroll', scroll); cancelAnimationFrame(raf); };
  }, []);
  const up = () => scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  return (
    <button ref={btn} className="to-top" onClick={up} aria-label="Back to top">
      <svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" pathLength="1" /><circle className="to-top-fill" cx="20" cy="20" r="18" pathLength="1" /></svg>
      <span aria-hidden="true">↑</span>
    </button>
  );
}

/** "Open now" / "Closed now", read from the visitor's clock after load (the page itself is static). */
export function OpenNow() {
  const [open, setOpen] = useState<boolean | null>(null);
  useEffect(() => setOpen(openNow()), []);
  if (open === null) return null;
  return <span className={`open-now ${open ? 'is-open' : ''}`}>{open ? 'Open now' : 'Closed now'}</span>;
}
