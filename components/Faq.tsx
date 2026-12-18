'use client';

import { useMemo, useState } from 'react';

type FaqItem = { q: string; a: string };

export default function Faq({ items }: { items: FaqItem[] }) {
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return needle
      ? items.filter(item => `${item.q} ${item.a}`.toLowerCase().includes(needle))
      : items;
  }, [items, query]);

  return (
    <div className="faq-panel">
      <label className="faq-search">
        <span className="sr-only">Search frequently asked questions</span>
        <span aria-hidden="true">⌕</span>
        <input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search questions" />
      </label>
      <div className="faq" aria-live="polite">
        {filtered.map((item, index) => (
          <details key={item.q} open={index === 0 && !query ? true : undefined}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
        {filtered.length === 0 && (
          <div className="faq-empty">
            <strong>No matching answer</strong>
            <p>Try another search or ask our team directly.</p>
          </div>
        )}
      </div>
    </div>
  );
}
