'use client';
import { useEffect, useRef, useState } from 'react';
import Hairline from './Hairline';
import { type Art as ArtName } from '@/lib/data';

const EXTS = ['webp', 'jpg', 'png'];

/** Image space: loads /images/<name>.webp, then .jpg, then .png. Until one exists, shows a Hairline figure + the file name.
    missing: there is known to be no photo, so none is asked for. */
export default function Slot({ name, alt = '', art, className = '', label = true, eager = false, missing: none = false, children }:
  { name: string; alt?: string; art?: ArtName; className?: string; label?: boolean; eager?: boolean; missing?: boolean; children?: React.ReactNode }) {
  const [ext, setExt] = useState(none ? EXTS.length : 0);
  const [loaded, setLoaded] = useState(false);
  const missing = ext >= EXTS.length;
  const ref = useRef<HTMLImageElement>(null);
  // The image can finish (or fail) before React hydrates and attaches handlers: check once on mount.
  useEffect(() => {
    // file names show only with ?slots in the URL, as a guide when adding photos
    if (location.search.includes('slots')) document.documentElement.classList.add('show-slots');
    const im = ref.current;
    if (im?.complete) im.naturalWidth ? setLoaded(true) : setExt(e => e + 1);
  }, []);
  return (
    <div className={`slot ${loaded ? 'is-loaded' : ''} ${className}`}>
      {!missing && (
        <img
          key={ext}
          ref={ref}
          src={`/images/${name}.${EXTS[ext]}`}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setExt(e => e + 1)}
        />
      )}
      {!loaded && art && <Hairline name={art} className="slot-art" />}
      {!loaded && label && <span className="slot-label">{name}</span>}
      {children}
    </div>
  );
}
