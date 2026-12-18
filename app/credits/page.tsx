import credits from '@/lib/photo-credits.json';

export const metadata = { title: 'Photo credits', alternates: { canonical: '/credits/' }, robots: { index: false } };

/* Stand-in stock photos (Openverse) and who took them; CC BY photos must be credited. Generated with the images. */
export default function Credits() {
  return (
    <section className="section">
      <div className="container prose">
        <h1 className="t-display-md">Photo credits</h1>
        <p className="t-body-md">Some photos on this site are openly licensed stock images, used until our own product photography replaces them.</p>
        <ul className="t-body-sm" style={{ display: 'grid', gap: 8 }}>
          {credits.map(c => (
            <li key={c.file}>
              <b>{c.file}</b>: <a className="link-inline" href={c.source} target="_blank" rel="noopener">{c.title || 'Untitled'}</a>
              {c.creator && <> by {c.creatorUrl ? <a className="link-inline" href={c.creatorUrl} target="_blank" rel="noopener">{c.creator}</a> : c.creator}</>}
              {', '}{c.licenseUrl ? <a className="link-inline" href={c.licenseUrl} target="_blank" rel="noopener">{c.license}</a> : c.license}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
