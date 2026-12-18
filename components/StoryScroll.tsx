'use client';
import { useEffect, useRef } from 'react';
import Hairline from './Hairline';

/* Pinned, scroll-scrubbed story: the statement lights up word by word, then the four steps stack in.
   JS only writes --p (0..1) on the section; every motion is CSS reading it, so scrolling never re-renders React. */
const LINE = 'One message starts it. We show you the pieces live, price them for your order, pack them for fragile and ship them to your door.';
const STEPS = [
  { title: 'Tell us what you need', text: 'Products, quantities and your city and country, on WhatsApp or the quote form.', fig: 'jhumar' },
  { title: 'See it live', text: 'Photos or a live video of every piece, switched on.', fig: 'lamp' },
  { title: 'Get your price', text: 'Dealer and bulk rates, with stock and delivery time.', fig: 'ceramics' },
  { title: 'Packed and shipped', text: 'Packed for fragile and sent to your door, with tracking.', fig: 'pots' },
];
const WIDE = '(min-width: 834px) and (prefers-reduced-motion: no-preference)';
// where each card arrives in the scroll (0..1); the first is already in place
const AT = STEPS.map((_, i) => (i === 0 ? -.12 : .04 + i * .18));

export default function StoryScroll() {
  const sec = useRef<HTMLElement>(null);
  const count = useRef<HTMLElement>(null);
  const words = LINE.split(' ');

  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const s = sec.current;
      if (!s) return;
      let p = 1;
      if (matchMedia(WIDE).matches) {
        const r = s.getBoundingClientRect(), run = s.offsetHeight - innerHeight;
        p = run > 0 ? Math.min(1, Math.max(0, -r.top / run)) : 1;
      }
      s.style.setProperty('--p', p.toFixed(4));
      const n = AT.filter(a => p >= a).length;
      if (count.current) count.current.textContent = String(n).padStart(2, '0');
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(read); };
    read();
    addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section className="story" ref={sec} aria-labelledby="story-title">
      <div className="story-pin">
        <div className="wide story-grid">
          <div className="story-copy">
            <p className="kicker">How an order works</p>
            <h2 id="story-title" className="d-lg">From enquiry to doorstep</h2>
            <p className="story-words">
              {words.map((w, i) => <span key={i} style={{ '--w': i / words.length } as React.CSSProperties}>{w} </span>)}
            </p>
            <div className="story-meter" aria-hidden="true">
              <span className="story-count"><b ref={count}>01</b> / {String(STEPS.length).padStart(2, '0')}</span>
              <span className="story-bar"><i /></span>
            </div>
          </div>
          <ol className="story-stack">
            {STEPS.map((s, i) => (
              <li key={s.title} className="story-card" style={{ '--a': AT[i], '--b': AT[i + 1] ?? 2, '--k': i } as React.CSSProperties}>
                <span className="story-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <div className="story-text">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
                <Hairline name={s.fig} className="story-fig" />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
