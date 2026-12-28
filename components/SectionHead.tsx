import Link from 'next/link';

/* Section head: title (and a small line over it) on the left; a line of text and/or a link on the right. */
export default function SectionHead({ kicker, title, id, link, text }: { kicker?: string; title: string; id?: string; link?: { href: string; label: string }; text?: string }) {
  return (
    <div className="wide hd">
      <div>
        {kicker && <p className="kicker">{kicker}</p>}
        <h2 className="d-lg" id={id} data-reveal>{title}</h2>
      </div>
      {(text || link) && (
        <div className="hd-side">
          {text && <p className="hd-text">{text}</p>}
          {link && <Link className="hd-link" href={link.href}>{link.label}</Link>}
        </div>
      )}
    </div>
  );
}
