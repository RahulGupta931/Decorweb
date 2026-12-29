'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useBag } from '../Bag';
import { PIECES } from '../showroom/pieces';
import type { Stage } from '../showroom/stage';

export type Chapter = { id: string; label: string; note: string; href: string; tint: string; more: { slug: string; name: string }[] };
const FROM = .3, SPAN = 2.4; // where in the first piece the scroll starts, and how far it goes (three pieces = 3)

/* Three of our products in 3D, one per range. The stage stays on screen while the page scrolls: the scroll turns the piece and brings the next one. The tabs go straight to a range.
   A picture of the same model stands in until the 3D is there, and stays where 3D is not possible. With reduced motion nothing is pinned and the tabs do the work. */
export default function PieceStage({ chapters }: { chapters: Chapter[] }) {
  const [n, setN] = useState(0), [live, setLive] = useState(false);
  const at = chapters.map(c => PIECES.findIndex(p => p.id === c.id)), x = PIECES[at[n]], c = chapters[n], p = x.p!;
  const [picks, setPicks] = useState(at.map(i => PIECES[i].first ?? 0)), pick = picks[n], { add } = useBag();
  const box = useRef<HTMLElement>(null), view = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null), hole = useRef<HTMLDivElement>(null), word = useRef<HTMLParagraphElement>(null), stage = useRef<Stage | null>(null), st = useRef<ScrollTrigger | null>(null), now = useRef(0), spot = useRef<[number, number]>([.5, 0]);

  // the scroll: which piece, how far it has turned, where the big word stands
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger); const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const pos = { v: FROM }, el = box.current!;
      const apply = () => {
        const k = Math.min(2, Math.floor(pos.v)), u = pos.v - k - .5; // u: -.5 to .5 inside one piece; it turns slowest at 0, where it faces you
        spot.current = [pos.v, 360 * (k + .35 * u + 2.6 * u ** 3)]; stage.current?.slide(...spot.current); word.current?.style.setProperty('translate', `${u * -16}vw`); view.current?.style.setProperty('--at', String(Math.min(1, Math.max(0, (pos.v - k - (k ? 0 : FROM)) / (k === 1 ? 1 : .7)))));
        if (k !== now.current) { now.current = k; setN(k); }
      };
      const tw = gsap.to(pos, { v: FROM + SPAN, ease: 'none', onUpdate: apply, scrollTrigger: { trigger: el, start: () => `top ${el.offsetHeight ? parseFloat(getComputedStyle(view.current!).top) : 0}px`, end: () => `+=${el.offsetHeight - view.current!.offsetHeight}`, scrub: .4, invalidateOnRefresh: true } });
      st.current = tw.scrollTrigger!; apply(); return () => { st.current = null; };
    });
    return () => mm.revert();
  }, []);
  const go = (k: number) => {
    const s = st.current; if (!s) { now.current = k; spot.current = [k + .5, 0]; stage.current?.slide(...spot.current); return setN(k); }
    scrollTo({ top: s.start + (s.end - s.start) * (k + .5 - FROM) / SPAN, behavior: 'smooth' });
  };

  // the 3D itself is fetched when the section is near
  useEffect(() => {
    let off = false, s: Stage | undefined, ro: ResizeObserver | undefined; const el = canvas.current!, lost = () => setLive(false);
    const io = new IntersectionObserver(e => {
      if (!e.some(v => v.isIntersecting)) return; io.disconnect();
      import('../showroom/stage').then(({ Stage }) => {
        if (off) return; s = stage.current = new Stage(el); el.addEventListener('webglcontextlost', lost);
        const fit = () => { const V = view.current, H = hole.current; if (!V || !H) return; const W = V.clientWidth, h = V.clientHeight, a = V.getBoundingClientRect(), b = H.getBoundingClientRect(); s!.size(W, h); s!.place({ cx: (b.left - a.left + b.width / 2) / W, cy: (b.top - a.top + b.height * .52) / h, w: b.width / W * .82, h: b.height / h * .78 }); };
        ro = new ResizeObserver(fit); ro.observe(view.current!); ro.observe(hole.current!); fit(); s.slide(...spot.current);
        return s.reel(at, at.map(i => PIECES[i].looks[PIECES[i].first ?? 0])).then(() => !off && setLive(true));
      }).catch(() => { /* no 3D here: the picture stays */ });
    }, { rootMargin: '80% 0px' });
    io.observe(box.current!);
    return () => { off = true; io.disconnect(); ro?.disconnect(); el.removeEventListener('webglcontextlost', lost); s?.dispose(); stage.current = null; };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (live) stage.current?.look(x.looks[pick]); }, [x, pick, live]);

  return (
    <section className="ps" ref={box} aria-labelledby="ps-t" style={{ '--tint': c.tint } as React.CSSProperties}>
      <div className="ps-view" ref={view} data-live={live} onPointerMove={e => { if (e.pointerType === 'mouse') { const b = e.currentTarget.getBoundingClientRect(); stage.current?.point((e.clientX - b.left) / b.width * 2 - 1, (e.clientY - b.top) / b.height * 2 - 1); } }}>
        <p className="ps-word" ref={word} aria-hidden="true"><span key={x.id}>{x.word}</span></p>
        <canvas ref={canvas} aria-hidden="true" />
        <div className="ps-left">
          <h2 className="d-lg" id="ps-t" data-split>Pieces to start with</h2>
          <p className="ps-say">Our own products in 3D. <span>Scroll to turn each piece and see it from every side.</span></p>
          <div className="ps-tabs" role="group" aria-label="Ranges">
            {chapters.map((k, i) => <button key={k.id} aria-pressed={i === n} onClick={() => go(i)}><b>{k.label}</b><small>{k.note}</small></button>)}
          </div>
        </div>
        <div className="ps-hole" ref={hole}><img key={x.id} src={`/showroom/home/${x.id}.webp`} alt={`${x.name}, 3D model`} loading="lazy" /></div>
        <div className="ps-card" key={c.id}>
          <div className="ps-now">
            <p className="ps-type">{p.type}</p>
            <h3><Link href={`/product/${p.slug}/`}>{p.name}</Link></h3>
            <p className="ps-tag">{p.tagline}</p>
            <div className="ps-fin" role="group" aria-label="Finish">
              {x.looks.length > 1 ? p.finishes.map((f, i) => <button key={f.name} aria-label={f.name} title={f.name} aria-pressed={i === pick} style={{ background: x.looks[i].colour }} onClick={() => setPicks(picks.map((v, k) => (k === n ? i : v)))} />) : p.finishes.map(f => <i key={f.name} style={{ background: f.hex }} />)}
              <span>{p.finishes[x.looks.length > 1 ? pick : 0].name}{x.looks.length === 1 && p.finishes.length > 1 ? ` and ${p.finishes.length - 1} more` : ''}</span>
            </div>
            <div className="ps-act">
              <button className="btn btn-primary" onClick={() => add({ slug: p.slug, finish: p.finishes[x.looks.length > 1 ? pick : 0].name, size: p.sizes[0], qty: 1 })}>Add to enquiry bag</button>
              <Link className="btn btn-secondary" href={`/product/${p.slug}/`}>Details</Link>
            </div>
          </div>
          <ul className="ps-more" aria-label={`More in ${c.label}`}>
            {c.more.map(m => <li key={m.slug}><Link href={`/product/${m.slug}/`}><img src={`/images/${m.slug}-1.webp`} alt="" loading="lazy" /><span>{m.name}</span></Link></li>)}
          </ul>
          <Link className="hd-link ps-all" href={c.href}>See all {c.note}</Link>
        </div>
      </div>
    </section>
  );
}
