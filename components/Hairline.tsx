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
const figures: Record<string, Promise<Figure>> = {};

function loadKernel() {
  return (kernel ??= new Promise<HLKernel>((ok, fail) => {
    const s = document.createElement('script');
    s.src = '/hairline/kernel.js';
    s.onload = () => { window.HL!.inject(document); ok(window.HL!); };
    s.onerror = fail;
    document.head.appendChild(s);
  }));
}

/** A figure file ends with hairline({...}); run it with HL and a hairline() that hands the figure back. */
function loadFigure(name: string) {
  return (figures[name] ??= loadKernel().then(async (HL) => {
    const src = await (await fetch(`/hairline/${name}.js`)).text();
    let fig: Figure | undefined;
    new Function('HL', 'hairline', src)(HL, (f: Figure) => { fig = f; });
    if (!fig) throw new Error(`hairline figure ${name} did not register`);
    return fig;
  }));
}

/** intensity 0..1 read on the figure's own range, as the Hairline bench does. */
const valueAt = ([lo, mid, hi]: Figure['range'], i: number) =>
  i <= 0.5 ? lo + (i / 0.5) * (mid - lo) : mid + ((i - 0.5) / 0.5) * (hi - mid);

export default function Hairline({ name, className = '', intensity = 0.5 }: { name: string; className?: string; intensity?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const stage = ref.current!;
    let handle: ReturnType<Figure['mount']> | undefined, walk: { stop(): void } | undefined, gone = false;
    loadFigure(name).then((fig) => {
      if (gone) return;
      stage.setAttribute('aria-label', fig.means);
      const svg = window.HL!.mk('svg', { viewBox: '0 0 400 320', 'aria-hidden': 'true' }, stage);
      handle = fig.mount({ stage, svg, read: { textContent: '' } }, valueAt(fig.range, intensity));
      // moves on its own: an unseen pointer walks the figure's stops, steps aside for a real one, rests offscreen and under reduced motion
      if (fig.tour) walk = window.HL!.tour(stage, fig.tour);
    }).catch(() => { /* the slot label still shows; a missing drawing is not worth breaking the page */ });
    return () => { gone = true; walk?.stop(); handle?.destroy(); stage.replaceChildren(); };
  }, [name, intensity]);
  return <div ref={ref} className={className} data-hairline={name} role="img" />;
}
