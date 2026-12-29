// @ts-ignore react-dom ships no types and the project has no @types/react-dom
import { flushSync } from 'react-dom';

/** Change state inside a view transition, so elements with a view-transition-name glide to their new place. Without support, or with reduced motion, it just changes. */
export const morph = (change: () => void) => {
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return change();
  const t = document.startViewTransition(() => flushSync(change));
  t.ready.catch(() => { /* skipped by a newer one */ });
};

/** Centre the pressed button in its sideways-scrolling row. The page itself never moves; a row that fits stays put. */
export const centre = (row: HTMLElement | null, pressed: string) => {
  const b = row?.querySelector(pressed)?.getBoundingClientRect(), r = row?.getBoundingClientRect();
  if (b && r) row!.scrollBy({ left: b.left + b.width / 2 - r.left - r.width / 2, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
};
