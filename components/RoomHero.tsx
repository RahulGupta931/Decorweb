'use client';
import { useEffect, useRef, useState } from 'react';
import { PIECES as ALL } from './showroom/pieces';
import type { Room } from './showroom/room';

const PIECES = ALL.slice(0, 5); // the banner keeps its own five
const START = PIECES.map(x => ({ pouf: 1, stool: 2, 'c-table': 1 } as Record<string, number>)[x.id] ?? 0); // piece 0 in this finish is the still picture
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** The banner's room, one piece at a time. A still picture shows first; the live 3D room, drawn from the same camera, takes its place once the page has loaded. */
export default function RoomHero({ children }: { children: React.ReactNode }) {
  const [on, setOn] = useState(0), [live, setLive] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null), room = useRef<Room | null>(null), held = useRef<number | null>(null), touched = useRef(false);
  const x = PIECES[on], lookOf = (n: number) => PIECES[n].looks[START[n]];

  useEffect(() => {
    let off = false, r: Room | undefined, ro: ResizeObserver | undefined, io: IntersectionObserver | undefined; const el = canvas.current!, lost = () => setLive(false);
    if ((navigator as { connection?: { saveData?: boolean } }).connection?.saveData) return;
    const start = () => import('./showroom/room').then(async ({ Room }) => {
      if (off) return; const small = matchMedia('(max-width: 900px)');
      r = new Room(el); el.addEventListener('webglcontextlost', lost);
      const fit = () => { r!.size(el.clientWidth, el.clientHeight); r!.frameOf(small.matches ? 'tall' : 'wide'); };
      ro = new ResizeObserver(fit); ro.observe(el); fit();
      await r.open(0, PIECES[0].looks[START[0]], small.matches, getComputedStyle(document.documentElement).getPropertyValue('--font-cond') || getComputedStyle(document.body).getPropertyValue('--font-cond')); if (off) return;
      room.current = r; setLive(true); if (!calm()) setTimeout(() => !off && !touched.current && r!.whirl(), 900);
    }).catch(() => { /* no 3D here: the still picture stays */ });
    const idle = () => { io = new IntersectionObserver(e => { if (e.some(v => v.isIntersecting)) { io!.disconnect(); void start(); } }); io.observe(el); };
    if (document.readyState === 'complete') idle(); else addEventListener('load', idle, { once: true });
    return () => { off = true; removeEventListener('load', idle); io?.disconnect(); ro?.disconnect(); el.removeEventListener('webglcontextlost', lost); r?.dispose(); room.current = null; };
  }, []);

  // the pieces change by themselves, until the visitor takes over; they wait while the pointer or the keyboard is on the banner, or it is out of sight
  const wait = useRef(false), seen = useRef(true);
  useEffect(() => {
    if (!live || calm()) return; const el = canvas.current!, n = (on + 1) % PIECES.length; let t = 0;
    const io = new IntersectionObserver(e => { seen.current = e[e.length - 1].isIntersecting; }, { threshold: .4 }); io.observe(el);
    const r = room.current!, ready = r.ready(n, lookOf(n)).then(() => true, () => false);
    const step = async () => { if (touched.current) return; if (wait.current || !seen.current || document.hidden || !(await ready)) { t = window.setTimeout(step, 1000); return; } if (room.current === r && !touched.current) { setOn(n); void r.bring(n, lookOf(n), 1).catch(() => {}); } };
    t = window.setTimeout(step, 4500); return () => { clearTimeout(t); io.disconnect(); };
  }, [live, on]);

  const go = (n: number, dir = Math.sign(n - on)) => { n = (n + PIECES.length) % PIECES.length; if (n === on) return; touched.current = true; setOn(n); void room.current?.bring(n, lookOf(n), dir).catch(() => {}); };
  const warm = (n: number) => { n = (n + PIECES.length) % PIECES.length; void room.current?.ready(n, lookOf(n)).catch(() => {}); };
  const soon = (n: number) => ({ onPointerEnter: () => warm(n), onFocus: () => warm(n) });
  const down = (e: React.PointerEvent<HTMLCanvasElement>) => { if (!room.current || e.button) return; touched.current = true; held.current = e.clientX; room.current.grab(); e.currentTarget.setPointerCapture(e.pointerId); };
  const move = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const r = room.current; if (!r) return;
    if (held.current !== null) { r.spinBy(e.clientX - held.current); held.current = e.clientX; }
    else if (e.pointerType === 'mouse') { const b = e.currentTarget.getBoundingClientRect(); r.point((e.clientX - b.left) / b.width * 2 - 1, (e.clientY - b.top) / b.height * 2 - 1); }
  };
  const up = () => { if (held.current !== null) room.current?.letGo(); held.current = null; };

  return (
    <section className="rh" aria-labelledby="ho-title" data-live={live} onPointerEnter={e => { wait.current = e.pointerType === 'mouse'; }} onPointerLeave={() => { wait.current = false; }}
      onFocus={e => { wait.current = e.target.matches(':focus-visible'); }} onBlur={() => { wait.current = false; }}>
      <div className="rh-room">
        <picture><source media="(max-width: 900px)" srcSet="/showroom/hero-tall.webp" /><img src="/showroom/hero-wide.webp" alt="Our drum pouf with ring handle in a sunlit room" fetchPriority="high" /></picture>
        <canvas ref={canvas} aria-hidden="true" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} />
        {live && <>
          <p className="sr-only" data-now={x.id}>In 3D: {x.name}</p>
          <button className="rh-step rh-prev" aria-label="Previous piece" onClick={() => go(on - 1, -1)} {...soon(on - 1)}><Arrow /></button>
          <button className="rh-step" aria-label="Next piece" onClick={() => go(on + 1, 1)} {...soon(on + 1)}><Arrow /></button>
        </>}
      </div>
      <div className="rh-copy">{children}</div>
    </section>
  );
}
const Arrow = () => <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6" /></svg>;
