import type { Metadata } from 'next';
import { Inter, Barlow_Condensed } from 'next/font/google';
import './globals.css';
import './theme.css'; // the Emberline look (DESIGN.md); remove this line for the look before it
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { BagProvider } from '@/components/Bag';
import WaFloat from '@/components/WaFloat';
import JsonLd from '@/components/JsonLd';
import { SITE } from '@/lib/data';
import { HAVE } from '@/lib/photos';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
// condensed display face for the home page's banner and section headlines
const cond = Barlow_Condensed({ subsets: ['latin'], weight: ['500', '600'], variable: '--font-cond', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} | ${SITE.tagline} of Lighting & Home Décor`, template: `%s | ${SITE.name}` },
  description: `${SITE.name}, Noida: manufacturer and exporter of home décor (lighting, lamp shades, small furniture, ceramics, knobs and handles) and garden décor (rain chains, bird baths, planters). Wholesale, retail and export orders.`,
  openGraph: { siteName: SITE.name, type: 'website' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${cond.variable}`}>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <BagProvider>
          <Nav photos={HAVE} />
          <main id="main" tabIndex={-1}>{children}</main>
          <Footer />
          <WaFloat />
        </BagProvider>
        <JsonLd data={{
          '@context': 'https://schema.org', '@type': 'Organization', name: SITE.name, url: SITE.url, logo: `${SITE.url}/brand/logo.webp`,
          email: SITE.email, telephone: SITE.phone, description: `${SITE.tagline} of lighting, home décor and furniture`,
          address: { '@type': 'PostalAddress', streetAddress: 'A-287, Sector-63, Transport Nagar', addressLocality: 'Noida', addressRegion: 'Uttar Pradesh', postalCode: '201307', addressCountry: 'IN' },
          sameAs: Object.values(SITE.social).filter(Boolean),
        }} />
      </body>
    </html>
  );
}
