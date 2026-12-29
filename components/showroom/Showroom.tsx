'use client';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { useBag } from '../Bag';
import { SaveButton } from '../Saved';
import Zoom from '../Zoom';
import { imagesOf, priceLabel, refOf } from '@/lib/data';
import { PIECES } from './pieces';
import type { Stage, View } from './stage';

const VIEWS: [View, string][] = [['open', 'Angled'], ['front', 'Front'], ['side', 'Side'], ['back', 'Back'], ['above', 'Above'], ['near', 'Close up']];
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/* One screen, five pieces in 3D. The drawing code (three.js) is fetched only on this page, after the text is there. */
export default function Showroom() {
  const [i, setI] = useState(0), [picks, setPicks] = useState(PIECES.map(x => x.first ?? 0)), [view, setView] = useState<View>('open');
  const [state, setState] = useState<'loading' | 'ready' | 'photo' | 'failed'>('loading'), [up, setUp] = useState(false), [photo, setPhoto] = useState(false);
  const x = PIECES[i], pick = picks[i], look = x.looks[pick], finish = x.p.finishes[pick], ready = state === 'ready';
  const { add, open } = useBag();
  const box = useRef<HTMLElement>(null), canvas = useRef<HTMLCanvasElement>(null), stage = useRef<Stage | null>(null), dock = useRef<HTMLDivElement>(null), word = useRef<HTMLDivElement>(null), dial = useRef<HTMLInputElement>(null), dir = useRef(1);
  const now = useRef({ i, picks, busy: false }); now.current = { i, picks, busy: open || photo };

  const go = useCallback((n: number, d?: number) => {
    const to = (n + PIECES.length) % PIECES.length; if (to === now.current.i) return;
    dir.current = d ?? Math.sign(n - now.current.i); setI(to); setView('open'); history.replaceState(history.state, '', '#' + PIECES[to].id);
  }, []);
  // the stage ends at the bottom of the window, whatever stands above it
  useLayoutEffect(() => {
    const el = box.current!, bar = document.querySelector('.announce'), fit = () => el.style.setProperty('--above', el.getBoundingClientRect().top + scrollY + 'px');
    fit(); const ro = new ResizeObserver(fit); if (bar) ro.observe(bar); addEventListener('resize', fit); return () => { ro.disconnect(); removeEventListener('resize', fit); };
  }, []);
  useEffect(() => { const n = PIECES.findIndex(p => p.id === location.hash.slice(1)); if (n > 0) setI(n); }, []);

  useEffect(() => {
    let off = false, s: Stage | undefined, ro: ResizeObserver | undefined;
    const lost = () => setState('photo'), el = canvas.current!;
    import('./stage').then(({ Stage }) => {
      if (off) return;
      try { s = stage.current = new Stage(el); } catch { return setState('photo'); } // no WebGL: the product photo stands in
      s.onTurn = d => { const e = dial.current; if (e && document.activeElement !== e) e.value = String(Math.round(d)); };
      s.onDrift = (a, b) => { word.current?.style.setProperty('translate', `${a * -14}px ${b * -8}px`); };
      const fit = () => {
        const W = box.current!.clientWidth, H = box.current!.clientHeight; s!.size(W, H);
        if (W >= 900) return s!.place({ cx: .5, cy: .47, w: .6, h: .66 });
        const top = 64, foot = H - dock.current!.offsetHeight; s!.place({ cx: .5, cy: (top + foot) / 2 / H + .03, w: .86, h: Math.max(.2, (foot - top) / H * .76) });
      };
      ro = new ResizeObserver(fit); ro.observe(box.current!); ro.observe(dock.current!); fit(); setUp(true);
      el.addEventListener('webglcontextlost', lost);
    }).catch(() => !off && setState('failed'));
    return () => { off = true; ro?.disconnect(); el.removeEventListener('webglcontextlost', lost); s?.dispose(); stage.current = null; };
  }, []);
  useEffect(() => {
    const s = stage.current; if (!up || !s) return; let off = false; const of = (n: number) => PIECES[n].looks[now.current.picks[n]];
    s.show(i, of(i), dir.current).then(async ok => {
      if (!ok || off) return; setState('ready');
      for (const k of [1, PIECES.length - 1]) { await new Promise(r => setTimeout(r, 1200)); if (off) return; const n = (i + k) % PIECES.length; await s.warm(n, of(n)); }
    }).catch(() => !off && setState(v => (v === 'ready' ? v : 'failed')));
    return () => { off = true; };
  }, [i, up]);
  useEffect(() => { stage.current?.look(look); }, [look]);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement, d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || now.current.busy || (!t.contains(box.current) && !box.current?.contains(t)) || t.matches('input')) return;
      e.preventDefault(); go(now.current.i + d, d);
    };
    addEventListener('keydown', key); return () => removeEventListener('keydown', key);
  }, [go]);

  // mouse: drag turns the piece. Finger: a sideways swipe changes the piece and the dial turns it, so the page can still be scrolled.
  const grab = useRef<{ x: number; y: number; x0: number; swipe: boolean } | null>(null);
  const down = (e: React.PointerEvent) => { if (e.button) return; e.currentTarget.setPointerCapture(e.pointerId); const swipe = e.pointerType === 'touch' && view !== 'near'; grab.current = { x: e.clientX, y: e.clientY, x0: e.clientX, swipe }; if (!swipe) stage.current?.hold(true); };
  const move = (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse') { const r = e.currentTarget.getBoundingClientRect(); stage.current?.point((e.clientX - r.left) / r.width * 2 - 1, (e.clientY - r.top) / r.height * 2 - 1); }
    const g = grab.current; if (!g) return; const dx = e.clientX - g.x, dy = e.clientY - g.y; g.x = e.clientX; g.y = e.clientY; stage.current?.drag(g.swipe ? dx * .35 : dx, g.swipe ? 0 : dy);
  };
  const release = () => { const g = grab.current; grab.current = null; stage.current?.hold(false); return g; };
  const lift = (e: React.PointerEvent) => { const g = release(); if (!g?.swipe) return; const d = e.clientX - g.x0; if (Math.abs(d) > 48) go(i - Math.sign(d), -Math.sign(d)); else stage.current?.go(view); };

  const photos = imagesOf(x.p);
  return (
    <section ref={box} className="room3d" data-view={view} aria-label="3D showroom" style={{ '--tone': look.colour } as React.CSSProperties}>
      <h1 className="sr-only">3D showroom</h1>
      <div className="r3-word" ref={word} aria-hidden="true"><Word n={i} dir={dir} /></div>
      <canvas ref={canvas} role="img" aria-label={`${x.p.name}, ${finish.name}`} onPointerDown={down} onPointerMove={move} onPointerUp={lift} onPointerCancel={release} />
      {state === 'photo' && <div className="r3-photo"><img src={`/images/${photos[0]}.webp`} alt={x.p.name} /><p>This browser cannot show 3D, so here is the photo.</p></div>}
      {state === 'loading' && <p className="r3-wait" role="status">Bringing in the {x.word.toLowerCase()}</p>}
      {state === 'failed' && <p className="r3-wait" role="alert">The 3D view did not load. <button className="link-inline" onClick={() => location.reload()}>Try again</button></p>}

      <div className="r3-names" role="group" aria-label="Pieces">{PIECES.map((p, n) => <button key={p.id} aria-pressed={n === i} onClick={() => go(n)}>{p.word}</button>)}</div>
      <button className="r3-step r3-prev" aria-label="Previous piece" onClick={() => go(i - 1, -1)}><Arrow /></button>
      <button className="r3-step r3-next" aria-label="Next piece" onClick={() => go(i + 1, 1)}><Arrow /></button>

      <div className="r3-dock" ref={dock}>
        <div className="r3-info">
          <h2>{x.p.name}</h2>
          <p>{priceLabel(x.p)}. Ref. {refOf(x.p)}</p>
          <div className="r3-act">
            <button className="btn btn-primary" onClick={() => add({ slug: x.p.slug, finish: finish.name, size: x.p.sizes[0], qty: 1 })}>Add to enquiry bag</button>
            <SaveButton p={x.p} label />
            <Link className="link-inline" href={`/product/${x.p.slug}/`}>Full details</Link>
          </div>
        </div>
        <div className="r3-look">
          <label><span className="sr-only">Turn the piece, in degrees</span><input ref={dial} type="range" min={0} max={360} step={5} defaultValue={28} disabled={!ready} onInput={e => stage.current?.turnTo(-e.currentTarget.value)} /></label>
          <div className="r3-views">
            {VIEWS.map(([v, label]) => <button key={v} disabled={!ready} aria-pressed={view === v} onClick={() => { setView(v); stage.current?.go(v); }}>{label}</button>)}
            <button onClick={() => setPhoto(true)}>{photos.length > 1 ? 'Real photos' : 'Real photo'}</button>
          </div>
        </div>
        <div className="r3-finish">
          <p><b>{finish.name}</b> {x.looks.length > 1 ? `${x.looks.length} finishes` : 'One finish'}</p>
          {x.looks.length > 1 && <div role="group" aria-label="Finish">{x.p.finishes.map((f, n) => <button key={f.name} aria-label={f.name} aria-pressed={n === pick} style={{ backgroundColor: x.looks[n].colour, backgroundImage: x.looks[n].cloth === 'paint' ? undefined : `url(/showroom/${x.looks[n].cloth}_swatch.webp)` }} onClick={() => setPicks(picks.map((v, k) => (k === i ? n : v)))} />)}</div>}
          <small>3D model made from our photos. The real piece can differ slightly.</small>
        </div>
      </div>
      {photo && <Zoom imgs={photos} name={x.p.name} at={0} onClose={() => setPhoto(false)} />}
    </section>
  );
}

/** The giant name behind the piece. Letters leave and arrive behind a mask; the size is fitted to the stage. */
function Word({ n, dir }: { n: number; dir: { current: number } }) {
  const [shown, setShown] = useState(n), h = useRef<HTMLParagraphElement>(null), text = PIECES[shown].word;
  useEffect(() => { if (shown === n) return; const t = gsap.to(h.current!.querySelectorAll('i'), { yPercent: -112, duration: calm() ? .001 : .5, ease: 'power3.in', stagger: { each: calm() ? 0 : .025, from: dir.current > 0 ? 'start' : 'end' }, onComplete: () => setShown(n) }); return () => { t.kill(); }; }, [n, shown, dir]);
  useLayoutEffect(() => {
    const el = h.current!, room = el.closest('section')!;
    const fit = () => { el.style.fontSize = '100px'; const W = room.clientWidth, w = el.getBoundingClientRect().width / 100; el.style.fontSize = Math.min(W * .92 / w, room.clientHeight * (W >= 900 ? .66 : .42)) + 'px'; };
    fit(); void document.fonts.ready.then(fit); const ro = new ResizeObserver(fit); ro.observe(room);
    const t = gsap.fromTo(el.querySelectorAll('i'), { yPercent: 112 }, { yPercent: 0, duration: calm() ? .001 : 1, ease: 'power4.out', stagger: calm() ? 0 : { each: .05, from: dir.current > 0 ? 'start' : 'end' } });
    return () => { ro.disconnect(); t.kill(); };
  }, [shown, dir]);
  return <p ref={h}>{[...text].map((c, k) => <span key={shown + '-' + k}><i>{c}</i></span>)}</p>;
}
const Arrow = () => <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6" /></svg>;
