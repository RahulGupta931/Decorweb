'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

const MOVES = '(prefers-reduced-motion: no-preference)';

/* The scroll motion of the home page, set by attributes so the sections stay plain markup:
   data-split — a heading whose words rise line by line; data-turn — a strip of 20 pictures of a piece, stepped through so it turns; data-zoom — a photo that settles into its frame; data-rise — children that come up one after another.
   Without scripts, or with reduced motion, everything simply stands in its place. */
export default function Motion({ children }: { children: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    const mm = gsap.matchMedia(), all = (q: string) => gsap.utils.toArray<HTMLElement>(q, box.current!);
    mm.add(MOVES, () => {
      // started by what is really on screen: positions measured at the start go stale when pictures and the 3D stage settle, and a heading must never stay hidden
      const plays = new Map<Element, gsap.core.Tween>(), seen = new Set<Element>();
      const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; io.unobserve(e.target); seen.add(e.target); plays.get(e.target)?.play(); }), { rootMargin: '0px 0px -10% 0px' });
      const show = (el: HTMLElement, t: gsap.core.Tween) => { plays.set(el, t); if (seen.has(el)) t.play(); else io.observe(el); return t; };
      const splits = all('[data-split]').map(h => SplitText.create(h, { type: 'lines,words', mask: 'lines', linesClass: 'hm-l', autoSplit: true,
        onSplit: s => show(h, gsap.from(s.words, { yPercent: 115, rotate: 5, transformOrigin: '0% 100%', duration: .9, ease: 'power4.out', stagger: .07, paused: true })) }));
      all('[data-turn]').forEach(p => gsap.fromTo(p, { x: 0, xPercent: 0 }, { xPercent: -95, ease: 'steps(19)', scrollTrigger: { trigger: p.parentElement, start: 'top bottom', end: 'bottom top', scrub: .4 } }));
      all('[data-zoom]').forEach(p => gsap.fromTo(p, { scale: 1.16 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: p.parentElement, start: 'top bottom', end: 'bottom 55%', scrub: .4 } }));
      all('[data-rise]').forEach(l => show(l, gsap.from(l.children, { y: 48, autoAlpha: 0, duration: .8, ease: 'power3.out', stagger: .08, clearProps: 'all', paused: true })));
      return () => { io.disconnect(); splits.forEach(s => s.revert()); };
    });
    return () => mm.revert();
  }, []);
  return <div className="home hm" ref={box}>{children}</div>;
}

type Cut = { id: string; name: string; slug: string };

/* The moving banner: words one way, our pieces in 3D the other way. Scrolling speeds it up and sets the direction; it rests while a piece is pointed at, out of sight or paused. */
export function MovingBanner({ words, cuts }: { words: string[]; cuts: Cut[] }) {
  const box = useRef<HTMLDivElement>(null), [still, setStill] = useState(false), stop = useRef(false);
  stop.current = still;
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(), el = box.current!;
    mm.add(MOVES, () => {
      const [a, b] = gsap.utils.toArray<HTMLElement>('.mb-track', el), over = { on: false }, enter = (e: PointerEvent) => { over.on = e.pointerType === 'mouse'; }, leave = () => { over.on = false; };
      // the place is worked out here on every frame: endless GSAP loops run backwards push its shared clock and break every other animation on the page
      const cuts = b.parentElement!, rate = { v: 1 }; let dir = 1, seen = false, pace = 0, at = 0;
      const st = ScrollTrigger.create({ trigger: el, start: 'top bottom', end: 'bottom top', onToggle: s => { seen = s.isActive; }, onUpdate: s => { const v = s.getVelocity(); if (Math.abs(v) < 40) return; dir = Math.sign(v); rate.v = dir * Math.min(7, 1 + Math.abs(v) / 350); } });
      seen = st.isActive;
      const tick = (_: number, dt: number) => {
        rate.v += (dir - rate.v) * .05;
        const f = document.activeElement, rest = !seen || stop.current || over.on || (!!f?.matches(':focus-visible') && cuts.contains(f));
        pace += ((rest ? 0 : rate.v) - pace) * .15; if (Math.abs(pace) < .001) return;
        at += pace * Math.min(dt, 60) / 1000; const w = gsap.utils.wrap(0, 50);
        gsap.set(a, { xPercent: -w(at * 1.09) }); gsap.set(b, { xPercent: w(at * .83) - 50 });
      };
      gsap.ticker.add(tick); cuts.addEventListener('pointerenter', enter); cuts.addEventListener('pointerleave', leave);
      return () => { gsap.ticker.remove(tick); cuts.removeEventListener('pointerenter', enter); cuts.removeEventListener('pointerleave', leave); };
    });
    return () => mm.revert();
  }, []);
  const row = (copy: boolean) => <ul inert={copy}>{cuts.map(c => <li key={c.id}><Link href={`/product/${c.slug}/`} aria-label={c.name}><img src={`/showroom/home/${c.id}.webp`} alt="" height={340} loading="lazy" /></Link></li>)}</ul>;
  const line = () => <p>{[...words, ...words].map((w, i) => <span key={i}>{w}</span>)}</p>;
  return (
    <div className="mb" ref={box} role="region" aria-label="Some of our pieces">
      <div className="mb-words" aria-hidden="true"><div className="mb-track">{line()}{line()}</div></div>
      <div className="mb-cuts"><div className="mb-track">{row(false)}{row(true)}</div></div>
      <button className="wall-pause" aria-label={still ? 'Play the moving banner' : 'Pause the moving banner'} onClick={() => setStill(!still)}>
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d={still ? 'M8 5v14l11-7z' : 'M7 5h3v14H7zM14 5h3v14h-3z'} /></svg>
      </button>
    </div>
  );
}
