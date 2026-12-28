'use client';
import { useEffect, useState } from 'react';
import { openNow, opensIn } from '@/lib/data';

const inZone = (d: Date, timeZone?: string) => new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone }).format(d);

function Dial({ time }: { time: string }) {
  const [h, m] = time.split(':').map(Number);
  return (
    <svg className="dial" viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="22" />
      <path d="M24 5v3M43 24h-3M24 43v-3M5 24h3" />
      <line x1="24" y1="24" x2="24" y2="13" style={{ transform: `rotate(${h * 30 + m / 2}deg)` }} />
      <line className="dial-min" x1="24" y1="24" x2="24" y2="8" style={{ transform: `rotate(${m * 6}deg)` }} />
    </svg>
  );
}

/** The workshop's clock beside the visitor's own, and whether someone is there now. Times come from the browser, so the hands swing in from twelve after load. */
export default function Clocks() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 15_000);
    return () => clearInterval(t);
  }, []);
  const noida = now ? inZone(now, 'Asia/Kolkata') : '00:00', here = now ? inZone(now) : '00:00';
  const wait = now ? opensIn(now) : 0;
  return (
    <div className={`clocks ${now ? 'on' : ''}`}>
      <div><Dial time={noida} /><p><span>Our workshop, Noida</span><b>{now ? noida : '--:--'}</b></p></div>
      {noida !== here && <div><Dial time={here} /><p><span>Where you are</span><b>{here}</b></p></div>}
      <p className="clocks-now">{!now ? 'Mon–Sat, India time' : openNow(now) ? 'We are open now' : `We open in ${wait >= 60 ? `${Math.floor(wait / 60)} h ` : ''}${wait % 60} min`}</p>
    </div>
  );
}
