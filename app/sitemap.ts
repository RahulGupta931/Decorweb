import type { MetadataRoute } from 'next';
import { PRODUCTS, SITE, CATEGORIES } from '@/lib/data';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number) => ({ url: `${SITE.url}${path}`, priority });
  return [
    page('/', 1),
    page('/catalog/', 0.9),
    page('/showroom/', 0.8),
    ...CATEGORIES.map(c => page(`/shop/${c.slug}/`, 0.8)),
    ...PRODUCTS.map(p => page(`/product/${p.slug}/`, 0.7)),
    page('/trade/', 0.8),
    page('/faq/', 0.5),
    page('/about/', 0.5),
    page('/contact/', 0.6),
  ];
}
