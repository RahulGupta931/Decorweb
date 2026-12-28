'use client';
import { useEffect, useRef } from 'react';
import Slot from './Slot';

/* Full-screen photos: a native dialog (Esc closes it, focus stays inside) over a strip that snaps, so a swipe turns the photo. */
export default function Zoom({ imgs, name, at, onClose }: { imgs: string[]; name: string; at: number; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  useEffect(() => {
    dialog.current!.showModal();
    strip.current!.scrollTo({ left: at * strip.current!.clientWidth, behavior: 'instant' });
  }, [at]);
  const turn = (n: number) => {
    const s = strip.current!, i = Math.round(s.scrollLeft / s.clientWidth);
    s.scrollTo({ left: ((i + n + imgs.length) % imgs.length) * s.clientWidth });
  };
  return (
    <dialog ref={dialog} className="zoom" aria-label={`Photos of ${name}`} onClose={onClose}
      onKeyDown={e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); turn(e.key === 'ArrowRight' ? 1 : -1); } }}>
      <div className="zoom-strip" ref={strip}>
        {imgs.map((s, i) => <figure key={s}><Slot name={s} alt={`${name}, view ${i + 1}`} label={false} eager /><figcaption>{i + 1} of {imgs.length}</figcaption></figure>)}
      </div>
      <button className="icon-btn zoom-x" aria-label="Close photos" onClick={() => dialog.current!.close()}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg></button>
      {imgs.length > 1 && <>
        <button className="icon-btn zoom-prev" aria-label="Previous photo" onClick={() => turn(-1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg></button>
        <button className="icon-btn zoom-next" aria-label="Next photo" onClick={() => turn(1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg></button>
      </>}
    </dialog>
  );
}
