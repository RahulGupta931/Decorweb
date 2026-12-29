'use client';
import { useEffect, useRef, useState } from 'react';
import { centre } from '@/lib/morph';
import { MARKETS, SITE, hoursIn, openNow, wa } from '@/lib/data';

/* Position on public/world.svg: longitude -135…160, latitude 74…-48, 4 units a degree. */
const at = (lon: number, lat: number) => [(lon + 135) * 4, (74 - lat) * 4] as const;
const HOME = at(77.4, 28.5);
/* a curve from Noida, lifted by a part of its length */
const arc = ([lon, lat]: [number, number]) => {
  const [x, y] = at(lon, lat), lift = Math.hypot(x - HOME[0], y - HOME[1]) * .28 + 14;
  return `M${HOME[0]} ${HOME[1]}Q${(x + HOME[0]) / 2} ${(y + HOME[1]) / 2 - lift} ${x} ${y}`;
};
const ELSE = { code: '', name: 'Another country' };

/* Export markets on a map: pick one to see the route from the workshop and our hours in that country's time. It starts on the visitor's own market when their clock matches one. */
export default function RouteMap() {
  const [pick, setPick] = useState('US');
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    setPick(MARKETS.find(m => m.tz === tz)?.code ?? 'US');
  }, []);
  const row = useRef<HTMLDivElement>(null);
  useEffect(() => centre(row.current, '[aria-pressed="true"]'), [pick]);
  const m = MARKETS.find(x => x.code === pick);
  const ask = `Hi, I am an importer${m ? ` in ${m.name}` : ''}. Please send your export price list and catalogue.`;
  return (
    <div className="rt">
      <div className="rt-map" aria-hidden="true">
        <img src="/world.svg" alt="" width={1180} height={488} loading="lazy" />
        <svg viewBox="0 0 1180 488">
          {MARKETS.map(x => <path key={x.code} className="rt-arc" d={arc(x.at)} />)}
          {m && <g key={m.code}><path className="rt-live" pathLength="1" d={arc(m.at)} /><path className="rt-dash" pathLength="1" d={arc(m.at)} /></g>}
          {MARKETS.map(x => { const [cx, cy] = at(...x.at); return <circle key={x.code} className={x === m ? 'on' : ''} cx={cx} cy={cy} r={x === m ? 9 : 5} />; })}
          <circle className="rt-home" cx={HOME[0]} cy={HOME[1]} r="9" />
          <text x={HOME[0] + 16} y={HOME[1] + 20}>Noida</text>
        </svg>
      </div>
      <div className="rt-pick" ref={row} role="group" aria-label="Your market">
        {[...MARKETS, ELSE].map(x => <button key={x.code} aria-pressed={x.code === pick} onClick={() => setPick(x.code)}>{x.name}</button>)}
      </div>
      <div className="rt-info" aria-live="polite">
        <dl>
          <div><dt>{m ? `Our hours in ${m.tz.split('/')[1].replace('_', ' ')} time` : 'Our hours in your time'}</dt><dd>{now ? hoursIn(m?.tz) : '--:--'}</dd></div>
          <div><dt>Workshop</dt><dd>{now ? (openNow(now) ? 'Open now' : 'Closed now') : 'Mon–Sat'}</dd></div>
        </dl>
        <div className="rt-ctas">
          <a className="btn btn-gold" href={wa(ask)} target="_blank" rel="noopener">Price list on WhatsApp</a>
          <a className="btn btn-outline-light" href={`mailto:${SITE.email}?subject=${encodeURIComponent('Export price list')}&body=${encodeURIComponent(ask)}`}>By email</a>
        </div>
      </div>
    </div>
  );
}
