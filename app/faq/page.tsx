import Hairline from '@/components/Hairline';
import JsonLd from '@/components/JsonLd';
import PageBanner from '@/components/PageBanner';
import { RangeCards } from '@/components/Cards';
import { HELP, SITE, wa } from '@/lib/data';

export const metadata = { title: 'Help and FAQ', description: `Ordering, prices, delivery and export: common questions answered by ${SITE.name}.`, alternates: { canonical: '/faq/' } };

export default function Faq() {
  return (
    <div className="home">
      <PageBanner title="Before you order" line="How prices, delivery and export work. If your question is not here, ask us and we reply on WhatsApp." tint="#e2eaf0"
        ctas={[{ label: 'Ask on WhatsApp', href: wa('Hi, I have a question.') }, { label: 'Contact us', href: '/contact/' }]}>
        <nav className="fq-nav" aria-label="Topics">
          {HELP.map(g => <a key={g.id} href={`#${g.id}`}><Hairline name={g.art} icon /><b>{g.title}</b><small>{g.items.length} answers</small></a>)}
        </nav>
      </PageBanner>
      {HELP.map((g, i) => (
        <section key={g.id} id={g.id} className={`section ${i % 2 ? '' : 'section-soft'}`} aria-labelledby={`${g.id}-t`}>
          <div className="wide fq">
            <div><h2 className="d-lg" id={`${g.id}-t`}>{g.title}</h2><p>{g.text}</p></div>
            <div className="qa">{g.items.map(f => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
          </div>
        </section>
      ))}
      <section className="section" aria-labelledby="fq-ranges">
        <div className="wide hd"><h2 className="d-lg" id="fq-ranges">Browse while you wait</h2></div>
        <div className="wide"><RangeCards /></div>
      </section>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: HELP.flatMap(g => g.items).map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }} />
    </div>
  );
}
