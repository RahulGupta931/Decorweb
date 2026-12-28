'use client';
import Link from 'next/link';
import Slot from './Slot';
import { useBag } from './Bag';
import { PRODUCTS, SETS } from '@/lib/data';

/* Pieces from different collections that go together, each set one tap from the enquiry bag. */
export default function Sets() {
  const { add } = useBag();
  return (
    <ul className="wide sets">
      {SETS.map(s => {
        const items = s.slugs.map(x => PRODUCTS.find(p => p.slug === x)!);
        return (
          <li key={s.name}>
            <div className="set-pics">{items.map(p => <Link key={p.slug} href={`/product/${p.slug}/`} aria-label={p.name}><Slot name={`${p.slug}-1`} label={false} /></Link>)}</div>
            <div className="set-copy">
              <h3 className="d-md">{s.name}</h3>
              <p>{s.text}</p>
              <button className="btn btn-secondary btn-sm" onClick={() => items.forEach(p => add({ slug: p.slug, finish: p.finishes[0].name, size: p.sizes[0], qty: 1 }))}>Add all four to bag</button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
