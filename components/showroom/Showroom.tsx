'use client';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { useBag } from '../Bag';
import { SaveButton } from '../Saved';
import Zoom from '../Zoom';
import { CATEGORIES, imagesOf, priceLabel, refOf, typeHref, wa } from '@/lib/data';
import { PIECES, SHELVES, TAG } from './pieces';
import type { Stage, View } from './stage';

const VIEWS: [View, string][] = [['open', 'Angled'], ['front', 'Front'], ['side', 'Side'], ['back', 'Back'], ['above', 'Above'], ['near', 'Close up']];
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

const ORDER = SHELVES.flatMap(s => s.at), after = (i: number, d: number) => ORDER[(ORDER.indexOf(i) + d + ORDER.length) % ORDER.length];

/** A type goes by its own name when it holds several pieces, else by that of its piece. */
const kindName = (k: number[]) => (k.length > 1 ? PIECES[k[0]].item.replace('Design Wall ', '') + 's' : PIECES[k[0]].word).replace(/(Upholstery|Décor)s$/, '$1');

/* One screen, one piece in 3D: every furniture piece, mirror and plate with a photo to work from, and one for each other item of the Products menu. The drawing code (three.js) is fetched only on this page, after the text is there. */
export default function Showroom() {
  const [i, setI] = useState(0), [picks, setPicks] = useState(PIECES.map(x => x.first ?? 0)), [view, setView] = useState<View>('open');
  const [state, setState] = useState<'loading' | 'ready' | 'photo' | 'failed'>('loading'), [up, setUp] = useState(false), [photo, setPhoto] = useState(false);
  const x = PIECES[i], pick = picks[i], look = x.looks[pick], finish = x.p?.finishes[pick].name ?? 'Example design', ready = state === 'ready';
  const { add, open } = useBag();
  const kind = SHELVES.flatMap(s => s.kinds).find(k => k.includes(i))!;
  const box = useRef<HTMLElement>(null), canvas = useRef<HTMLCanvasElement>(null), stage = useRef<Stage | null>(null), dock = useRef<HTMLDivElement>(null), word = useRef<HTMLDivElement>(null), dial = useRef<HTMLInputElement>(null), pickRef = useRef<HTMLDivElement>(null), dir = useRef(1);
  const now = useRef({ i, picks, busy: false }); now.current = { i, picks, busy: open || photo };

  const go = useCallback((n: number, d?: number) => {
    if (n === now.current.i) return;
    dir.current = d ?? Math.sign(ORDER.indexOf(n) - ORDER.indexOf(now.current.i)); setI(n); setView('open'); history.replaceState(history.state, '', '#' + PIECES[n].id);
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
        if (!box.current) return; const W = box.current.clientWidth, H = box.current.clientHeight; s!.size(W, H);
        const top = pickRef.current!.offsetHeight + 8; box.current.style.setProperty('--pick', top + 'px');
        if (W >= 900) { const lo = Math.max(.19, top / H + .03); return s!.place({ cx: .5, cy: (lo + .79) / 2, w: .56, h: .79 - lo }); }
        const foot = H - dock.current!.offsetHeight; s!.place({ cx: .5, cy: (top + foot) / 2 / H + .03, w: .86, h: Math.max(.2, (foot - top) / H * .76) });
      };
      ro = new ResizeObserver(fit); ro.observe(box.current!); ro.observe(dock.current!); ro.observe(pickRef.current!); fit(); setUp(true);
      el.addEventListener('webglcontextlost', lost);
    }).catch(() => !off && setState('failed'));
    return () => { off = true; ro?.disconnect(); el.removeEventListener('webglcontextlost', lost); s?.dispose(); stage.current = null; };
  }, []);
  useEffect(() => {
    const s = stage.current; if (!up || !s) return; let off = false; const of = (n: number) => PIECES[n].looks[now.current.picks[n]];
    s.show(i, of(i), dir.current).then(async ok => {
      if (!ok || off) return; setState('ready');
      for (const k of [1, -1]) { await new Promise(r => setTimeout(r, 1200)); if (off) return; const n = after(i, k); await s.warm(n, of(n)); }
    }).catch(() => !off && setState(v => (v === 'ready' ? v : 'failed')));
    return () => { off = true; };
  }, [i, up]);
  useEffect(() => { stage.current?.look(look); }, [look]);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement, d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || now.current.busy || (!t.contains(box.current) && !box.current?.contains(t)) || t.matches('input')) return;
      e.preventDefault(); go(after(now.current.i, d), d);
    };
    addEventListener('keydown', key); return () => removeEventListener('keydown', key);
  }, [go]);

  // on a phone the rows are wider than the screen: keep the chosen names in sight
  useEffect(() => { pickRef.current?.querySelectorAll<HTMLElement>('[aria-pressed=true]').forEach(b => { const row = b.parentElement!; row.scrollTo({ left: b.offsetLeft - (row.clientWidth - b.offsetWidth) / 2, behavior: calm() ? 'auto' : 'smooth' }); }); }, [i]);

  // mouse: drag turns the piece. Finger: a sideways swipe changes the piece and the dial turns it, so the page can still be scrolled.
  const grab = useRef<{ x: number; y: number; x0: number; swipe: boolean } | null>(null);
  const down = (e: React.PointerEvent) => { if (e.button) return; e.currentTarget.setPointerCapture(e.pointerId); const swipe = e.pointerType === 'touch' && view !== 'near'; grab.current = { x: e.clientX, y: e.clientY, x0: e.clientX, swipe }; if (!swipe) stage.current?.hold(true); };
  const move = (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse') { const r = e.currentTarget.getBoundingClientRect(); stage.current?.point((e.clientX - r.left) / r.width * 2 - 1, (e.clientY - r.top) / r.height * 2 - 1); }
    const g = grab.current; if (!g) return; const dx = e.clientX - g.x, dy = e.clientY - g.y; g.x = e.clientX; g.y = e.clientY; stage.current?.drag(g.swipe ? dx * .35 : dx, g.swipe ? 0 : dy);
  };
  const release = () => { const g = grab.current; grab.current = null; stage.current?.hold(false); return g; };
  const lift = (e: React.PointerEvent) => { const g = release(); if (!g?.swipe) return; const d = e.clientX - g.x0; if (Math.abs(d) > 48) go(after(i, -Math.sign(d)), -Math.sign(d)); else stage.current?.go(view); };

  const photos = x.p ? imagesOf(x.p) : [], c = CATEGORIES.find(k => k.slug === x.slug)!, shelf = SHELVES.find(s => s.at.includes(i))!, p = x.p;
  return (
    <section ref={box} className="room3d" data-view={view} aria-label="3D showroom" style={{ '--tone': look.colour } as React.CSSProperties}>
      <h1 className="sr-only">3D showroom</h1>
      <div className="r3-word" ref={word} aria-hidden="true"><Word n={i} dir={dir} /></div>
      <canvas ref={canvas} role="img" aria-label={`${x.name}, ${finish}`} onPointerDown={down} onPointerMove={move} onPointerUp={lift} onPointerCancel={release} />
      {state === 'photo' && <div className="r3-photo">{p ? <><img src={`/images/${photos[0]}.webp`} alt={x.name} /><p>This browser cannot show 3D, so here is the photo.</p></> : <p>This browser cannot show 3D.</p>}</div>}
      {state === 'loading' && <p className="r3-wait" role="status">Bringing in the {x.word.toLowerCase()}</p>}
      {state === 'failed' && <p className="r3-wait" role="alert">The 3D view did not load. <button className="link-inline" onClick={() => location.reload()}>Try again</button></p>}

      <div className="r3-pick" ref={pickRef}>
        <div className="r3-ranges" role="group" aria-label="Ranges">{SHELVES.map(s => <button key={s.r.id} aria-pressed={s === shelf} onClick={() => s !== shelf && go(s.at[0])}>{s.r.short}</button>)}</div>
        <div className="r3-names" role="group" aria-label={`Types in ${shelf.r.name}`}>{shelf.kinds.map(k => <button key={k[0]} aria-pressed={k === kind} onClick={() => k !== kind && go(k[0])}>{kindName(k)}{k.length > 1 && <small>{k.length}</small>}</button>)}</div>
        {kind.length > 1 && <div className="r3-tags" role="group" aria-label={`Pieces in ${kindName(kind)}`}>{kind.map(n => <button key={n} aria-pressed={n === i} onClick={() => go(n)}>{TAG[PIECES[n].id]}</button>)}</div>}
      </div>
      <button className="r3-step r3-prev" aria-label="Previous piece" onClick={() => go(after(i, -1), -1)}><Arrow /></button>
      <button className="r3-step r3-next" aria-label="Next piece" onClick={() => go(after(i, 1), 1)}><Arrow /></button>

      <div className="r3-dock" ref={dock}>
        <div className="r3-info">
          <h2>{x.name}</h2>
          <p>{p ? `${priceLabel(p)}. Ref. ${refOf(p)}` : `${c.name}. Designs on request`}</p>
          <div className="r3-act">
            {p ? <>
              <button className="btn btn-primary" onClick={() => add({ slug: p.slug, finish, size: p.sizes[0], qty: 1 })}>Add to enquiry bag</button>
              <SaveButton p={p} label />
              <Link className="link-inline" href={`/product/${p.slug}/`}>Full details</Link>
            </> : <>
              <a className="btn btn-primary" href={wa(`Hi, please send designs and prices for: ${x.item || c.name}.`)} target="_blank" rel="noopener">Ask for designs</a>
              <Link className="link-inline" href={x.item ? typeHref(c, x.item) : `/shop/${c.slug}/`}>See the collection</Link>
            </>}
          </div>
        </div>
        <div className="r3-look">
          <label><span className="sr-only">Turn the piece, in degrees</span><input ref={dial} type="range" min={0} max={360} step={5} defaultValue={28} disabled={!ready} onInput={e => stage.current?.turnTo(-e.currentTarget.value)} /></label>
          <div className="r3-views">
            {VIEWS.map(([v, label]) => <button key={v} disabled={!ready} aria-pressed={view === v} onClick={() => { setView(v); stage.current?.go(v); }}>{label}</button>)}
            {p && <button onClick={() => setPhoto(true)}>{photos.length > 1 ? 'Real photos' : 'Real photo'}</button>}
          </div>
        </div>
        <div className="r3-finish">
          <p><b>{finish}</b> {!p ? '' : x.looks.length > 1 ? `${x.looks.length} finishes` : 'One finish'}</p>
          {p && x.looks.length > 1 && <div role="group" aria-label="Finish">{p.finishes.map((f, n) => <button key={f.name} aria-label={f.name} aria-pressed={n === pick} style={{ backgroundColor: x.looks[n].colour, backgroundImage: /velvet|linen/.test(x.looks[n].cloth ?? '') ? `url(/showroom/${x.looks[n].cloth}_swatch.webp)` : undefined }} onClick={() => setPicks(picks.map((v, k) => (k === i ? n : v)))} />)}</div>}
          <small>{p ? '3D model made from our photos. The real piece can differ slightly.' : 'This shows the type of piece, not a product in stock. Tell us what you need and we send photos, sizes and prices.'}</small>
        </div>
      </div>
      {photo && p && <Zoom imgs={photos} name={x.name} at={0} onClose={() => setPhoto(false)} />}
    </section>
  );
}

/** The giant name behind the piece. Letters leave and arrive behind a mask; the size is fitted to the stage. */
function Word({ n, dir }: { n: number; dir: { current: number } }) {
  const [shown, setShown] = useState(n), h = useRef<HTMLParagraphElement>(null), text = PIECES[shown].word;
  useEffect(() => { if (shown === n) return; const t = gsap.to(h.current!.querySelectorAll('i'), { yPercent: -112, duration: calm() ? .001 : .5, ease: 'power3.in', stagger: { each: calm() ? 0 : .025, from: dir.current > 0 ? 'start' : 'end' }, onComplete: () => setShown(n) }); return () => { t.kill(); }; }, [n, shown, dir]);
  useLayoutEffect(() => {
    const el = h.current!, room = el.closest('section')!;
    const fit = () => { el.style.fontSize = '100px'; const W = room.clientWidth, w = el.getBoundingClientRect().width / 100; el.style.fontSize = Math.min(W * .92 / w, W >= 900 ? room.clientHeight * .78 - parseFloat(room.style.getPropertyValue('--pick') || '100') : room.clientHeight * .42) + 'px'; };
    fit(); void document.fonts.ready.then(fit); const ro = new ResizeObserver(fit); ro.observe(room); ro.observe(room.querySelector('.r3-pick')!);
    const t = gsap.fromTo(el.querySelectorAll('i'), { yPercent: 112 }, { yPercent: 0, duration: calm() ? .001 : 1, ease: 'power4.out', stagger: calm() ? 0 : { each: .05, from: dir.current > 0 ? 'start' : 'end' } });
    return () => { ro.disconnect(); t.kill(); };
  }, [shown, dir]);
  return <p ref={h}>{[...text].map((c, k) => <span key={shown + '-' + k}><i>{c === ' ' ? '\u00a0' : c}</i></span>)}</p>;
}
const Arrow = () => <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6" /></svg>;
