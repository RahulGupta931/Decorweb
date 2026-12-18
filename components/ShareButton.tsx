'use client';
import { useState } from 'react';

/* Share a page: the phone's share sheet where there is one, otherwise copy the link. */
export default function ShareButton({ title }: { title: string }) {
  const [done, setDone] = useState(false);
  const share = async () => {
    const url = location.href;
    try {
      if (navigator.share) await navigator.share({ title, url });
      else { await navigator.clipboard.writeText(url); setDone(true); setTimeout(() => setDone(false), 2000); }
    } catch { /* cancelled */ }
  };
  return (
    <button className="share-btn t-caption" onClick={share} aria-live="polite">
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M12 3v12M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" /></svg>
      {done ? 'Link copied' : 'Share'}
    </button>
  );
}
