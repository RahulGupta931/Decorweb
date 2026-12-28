// @ts-ignore react-dom ships no types and the project has no @types/react-dom
import { flushSync } from 'react-dom';

/** Change state inside a view transition, so elements with a view-transition-name glide to their new place. Without support, or with reduced motion, it just changes. */
export const morph = (change: () => void) => {
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return change();
  const t = document.startViewTransition(() => flushSync(change));
  t.ready.catch(() => { /* skipped by a newer one */ });
};
