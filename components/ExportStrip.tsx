import Link from 'next/link';
import Marquee, { MARKETS_TICKER } from './Marquee';
import { wa } from '@/lib/data';

/* Short export call-out for listing and product pages: the markets ticker, one line and two ways to ask. */
export default function ExportStrip({ about }: { about?: string }) {
  return (
    <section className="xs" aria-labelledby="xs-title">
      <Marquee label="Export enquiries welcome from" reverse className="mq-gold" items={MARKETS_TICKER} />
      <div className="wide xs-row">
        <div>
          <p className="kicker">For importers and trade buyers</p>
          <h2 className="d-lg" id="xs-title">Buying for export?</h2>
        </div>
        <p className="xs-text">Send your list and destination. We make every piece in our own Noida workshop and reply with export pricing.</p>
        <div className="xs-ctas">
          <a className="btn btn-gold" href={wa(`Hi, I am an importer. Please send your export price list${about ? ` for ${about}` : ''}.`)} target="_blank" rel="noopener">Request export price list</a>
          <Link className="btn btn-secondary" href="/#export">Export details</Link>
        </div>
      </div>
    </section>
  );
}
