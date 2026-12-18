'use client';
import { useState } from 'react';
import Link from 'next/link';
import Slot from './Slot';
import { wa } from '@/lib/data';

/* Full-bleed banner slider. Each slide holds for as long as its tab's progress bar runs, then the next fades in.
   The timer is that bar's CSS animation, so hover or focus pauses it, and with reduced motion nothing advances on its own. */
const EXPORT_MSG = 'Hi, I am an importer. Please send your export price list.';
const SLIDES = [
  { img: 'jhumars-hero', alt: 'Crystal chandelier under a painted dome', tab: 'Chandeliers', kicker: 'Chandeliers and jhumars', title: 'Crafted to glow', line: 'Crystal, brass and modern chandeliers, made by hand in our Noida workshop for homes, retailers and importers worldwide.', cta: 'Shop chandeliers', href: '/shop/jhumars/' },
  { img: 'banner-jhumars', alt: 'Glass chandelier in a grand hall', tab: 'Grand rooms', kicker: 'From bedrooms to grand halls', title: 'Sized for every ceiling', line: 'From bedroom pieces up to statement chandeliers for double-height halls, lobbies and venues.', cta: 'Find your size', href: '/#sizes' },
  { img: 'lamps-hero', alt: 'Living room in soft lamp light', tab: 'Export', kicker: 'Manufacturer and exporter', title: 'Made in India for your market', line: 'Lighting, décor and solid-wood furniture for importers, retailers and decorators, at maker’s prices.', cta: 'Export details', href: '/#export' },
];

export default function Hero() {
  const [n, setN] = useState(0);
  const [hold, setHold] = useState(false);
  return (
    <section className={`hx ${hold ? 'hold' : ''}`} aria-roledescription="carousel" aria-label="Featured collections"
      onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
      {SLIDES.map((s, i) => {
        const Title = i === 0 ? 'h1' : 'h2';
        return (
          <div key={s.img} className={`hx-slide ${i === n ? 'on' : ''}`} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${SLIDES.length}`} inert={i !== n}>
            <Slot name={s.img} alt={s.alt} label={false} eager={i === 0} />
            <div className="wide hx-copy">
              <p className="kicker">{s.kicker}</p>
              <Title className="d-xl">{s.title}</Title>
              <p className="hx-line">{s.line}</p>
              <div className="hx-ctas">
                <Link className="btn btn-light" href={s.href}>{s.cta}</Link>
                <a className="btn btn-outline-light" href={wa(EXPORT_MSG)} target="_blank" rel="noopener">Request export prices</a>
              </div>
            </div>
          </div>
        );
      })}
      <div className="wide hx-tabs" role="tablist" aria-label="Slides">
        {SLIDES.map((s, i) => (
          <button key={s.img} role="tab" aria-selected={i === n} onClick={() => setN(i)}>
            <span>{String(i + 1).padStart(2, '0')}</span> {s.tab}
            <i onAnimationEnd={() => setN((i + 1) % SLIDES.length)} />
          </button>
        ))}
      </div>
    </section>
  );
}
