'use client';
import { useEffect, useRef } from 'react';

/* Our own Hairline figures (public/hairline/*.js) on the unchanged Hairline kernel. */
type Figure = {
  name: string;
  means: string;
  range: [number, number, number];
  tour?: ([number, number] | null)[];
  mount: (ctx: { stage: HTMLElement; svg: SVGSVGElement; read: { textContent: string } }, value: number) => { set(v: number): void; destroy(): void };
};
type HLKernel = {
  inject(root: Document): void;
  mk(tag: string, attrs: Record<string, string>, parent: Element): SVGSVGElement;
  tour(stage: HTMLElement, stops: NonNullable<Figure['tour']>): { stop(): void };
};
declare global { interface Window { HL?: HLKernel } }


let kernel: Promise<HLKernel> | null = null;

function loadKernel() {
  return (kernel ??= new Promise<HLKernel>((ok, fail) => {
    const s = document.createElement('script');
    s.src = '/hairline/kernel.js';
    s.onload = () => { window.HL!.inject(document); ok(window.HL!); };
    s.onerror = fail;
    document.head.appendChild(s);
  }));
}

/** These have a file each; every other name is in set.js, fetched once. */
const OWN = ['ceramics', 'chairs', 'clay', 'furniture', 'jhalar', 'jhumar', 'lamp', 'pots', 'sidelamp', 'tables'];
const files: Record<string, Promise<Record<string, Figure>>> = {};
/** A figure file calls hairline({...}) for each figure in it; run it with HL and a hairline() that collects them. */
async function loadFigure(name: string) {
  const file = OWN.includes(name) ? name : 'set';
  const all = await (files[file] ??= loadKernel().then(async (HL) => {
    const src = await (await fetch(`/hairline/${file}.js`)).text();
    const found: Record<string, Figure> = {};
    new Function('HL', 'hairline', src)(HL, (f: Figure) => { found[f.name] = f; });
    return found;
  }));
  if (!all[name]) throw new Error(`no hairline figure ${name}`);
  return all[name];
}

/** intensity 0..1 read on the figure's own range, as the Hairline bench does. */
const valueAt = ([lo, mid, hi]: Figure['range'], i: number) =>
  i <= 0.5 ? lo + (i / 0.5) * (mid - lo) : mid + ((i - 0.5) / 0.5) * (hi - mid);

/** icon: drawn small beside words that name it, so it is cropped to the drawing, hidden from screen readers and still until pointed at. */
export default function Hairline({ name, className = '', intensity = 0.5, icon = false }: { name: string; className?: string; intensity?: number; icon?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const stage = ref.current!;
    let handle: ReturnType<Figure['mount']> | undefined, walk: { stop(): void } | undefined, gone = false;
    loadFigure(name).then((fig) => {
      if (gone) return;
      if (!icon) stage.setAttribute('aria-label', fig.means);
      const svg = window.HL!.mk('svg', { viewBox: icon ? (name === 'lamp' ? '36 0 328 328' : '64 24 272 272') : '0 0 400 320', 'aria-hidden': 'true' }, stage);
      handle = fig.mount({ stage, svg, read: { textContent: '' } }, valueAt(fig.range, intensity));
      // moves on its own: an unseen pointer walks the figure's stops, steps aside for a real one, rests offscreen and under reduced motion
      if (fig.tour && !icon) walk = window.HL!.tour(stage, fig.tour);
    }).catch(() => { /* the slot label still shows; a missing drawing is not worth breaking the page */ });
    return () => { gone = true; walk?.stop(); handle?.destroy(); stage.replaceChildren(); };
  }, [name, intensity, icon]);
  // an icon sits inside links, buttons and paragraphs, where a div is invalid HTML and breaks hydration
  if (icon) return <i ref={ref} className={`hl-ico ${className}`} data-hairline={name} aria-hidden />;
  return <div ref={ref as React.RefObject<HTMLDivElement | null>} className={className} data-hairline={name} role="img" />;
}
