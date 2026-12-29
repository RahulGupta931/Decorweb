'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Slot from './Slot';
import Hairline from './Hairline';
import { centre, morph } from '@/lib/morph';
import type { Art, Option } from '@/lib/data';

export type ExplorerRange = { id: string; name: string; short: string; line: string; art: Art; img: string; href: string; note: string; opts: Option[] };

/* Pick a range, see everything in it: its photo on the left, a tile per collection or type on the right. Tiles always come to 4, 6 or 8, so rows are full.
   All six panels are in the page; only one shows. */
export default function RangeExplorer({ ranges }: { ranges: ExplorerRange[] }) {
  const [on, setOn] = useState(ranges[0].id);
  const tabs = useRef<HTMLDivElement>(null);
  useEffect(() => centre(tabs.current, '[aria-selected="true"]'), [on]);
  const pick = (id: string) => id !== on && morph(() => setOn(id));
  const onKey = (e: React.KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const i = (ranges.findIndex(r => r.id === on) + step + ranges.length) % ranges.length;
    pick(ranges[i].id);
    (tabs.current!.children[i] as HTMLElement).focus();
  };
  return (
    <div className="rx">
      <div className="rx-tabs" role="tablist" aria-label="Product ranges" ref={tabs} onKeyDown={onKey}>
        {ranges.map(r => (
          <button key={r.id} role="tab" id={`rx-${r.id}`} aria-controls={`rxp-${r.id}`} aria-selected={r.id === on} tabIndex={r.id === on ? 0 : -1} onClick={() => pick(r.id)}>
            <Hairline name={r.art} icon /><span>{r.short}</span>
          </button>
        ))}
      </div>
      {ranges.map(r => (
        <div key={r.id} className="rx-panel" role="tabpanel" id={`rxp-${r.id}`} aria-labelledby={`rx-${r.id}`} hidden={r.id !== on}>
          <div className="rx-lead">
            <Slot name={r.img} label={false} />
            <div>
              <h3 className="d-md">{r.name}</h3>
              <p>{r.note}</p>
              <Link className="btn btn-light btn-sm" href={r.href}>See all</Link>
            </div>
          </div>
          <ul className="rx-tiles" style={{ '--c': (r.opts.length + r.opts.length % 2) / 2 } as React.CSSProperties}>
            {r.opts.map((o, i) => (
              <li key={o.key} style={{ '--i': i } as React.CSSProperties}>
                <Link className="rx-pic" href={o.href}>{o.img ? <Slot name={o.img} label={false} /> : <Hairline name={o.art} className="rx-fig" />}<b>{o.name}</b></Link>
                {o.types.length > 0 ? <p>{o.types.map(t => <Link key={t.t} href={t.href}>{t.t}</Link>)}</p> : <p>{o.note}</p>}
              </li>
            ))}
            {r.opts.length % 2 > 0 && <li className="rx-all" style={{ '--i': r.opts.length } as React.CSSProperties}><Link href={r.href}><Hairline name={r.art} icon /><b>All {r.short.toLowerCase()}</b><span>{r.note}</span></Link></li>}
          </ul>
        </div>
      ))}
    </div>
  );
}
