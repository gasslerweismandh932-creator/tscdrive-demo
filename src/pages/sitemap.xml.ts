import type { APIRoute } from 'astro';
import {
  getVisibleBlogPosts,
  getVisibleProducts,
  isIndexableInCurrentMode,
  isProductionBuild,
} from '../lib/content';
import { buildCanonicalUrl, getLastModDate } from '../lib/seo';

interface SitemapItem {
  loc: string;
  lastmod?: string | null;
}

const ACTIVE_HUB_PATHS = [
  '/',
  '/products/',
  '/for-business/',
  '/for-business/wholesale/',
  '/for-business/installer-program/',
  '/for-business/distributors/',
  // Gated Locked: '/for-business/oem-custom-supply/' intentionally excluded until OEM evidence is verified
  '/applications/',
  '/applications/sunroof-panoramic-roof/',
  '/applications/rear-side-privacy-windows/',
  '/applications/rv-van-commercial-vehicles/',
  '/technology/',
  '/technology/how-pdlc-smart-film-works/',
  '/technology/colors-vlt-black-grey-white/',
  '/technology/pdlc-vs-spd-smart-glass/',
  '/installation/',
  '/blog/',
  '/blog/b2b-business/',
  '/blog/installation-wiring/',
  '/blog/technology-comparisons/',
  '/blog/cost-buying-guides/',
  '/blog/legality-vehicle-fitment/',
  '/about/',
  '/contact/',
];

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export const GET: APIRoute = async () => {
  if (!isProductionBuild()) {
    const emptyXml = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<!-- Test preview build: URLs are intentionally excluded from sitemap.xml -->',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      '</urlset>',
      '',
    ].join('\n');

    return new Response(emptyXml, {
      headers: { 'Content-Type': 'application/xml; charset=utf-8' },
    });
  }

  const items: SitemapItem[] = ACTIVE_HUB_PATHS.map((p) => ({
    loc: buildCanonicalUrl(p),
  }));

  const products = await getVisibleProducts('production');
  for (const product of products) {
    if (!isIndexableInCurrentMode(product.data, 'production')) continue;
    items.push({
      loc: buildCanonicalUrl(`/products/${product.data.slug}/`, product.data.canonical),
      lastmod: getLastModDate(product.data.publishedAt, product.data.updatedAt),
    });
  }

  const posts = await getVisibleBlogPosts('production');
  for (const post of posts) {
    if (!isIndexableInCurrentMode(post.data, 'production')) continue;
    items.push({
      loc: buildCanonicalUrl(`/blog/${post.data.slug}/`, post.data.canonical),
      lastmod: getLastModDate(post.data.publishedAt, post.data.updatedAt),
    });
  }

  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...items.map((item) => {
      const parts = ['  <url>', `    <loc>${escapeXml(item.loc)}</loc>`];
      if (item.lastmod) {
        parts.push(`    <lastmod>${escapeXml(item.lastmod)}</lastmod>`);
      }
      parts.push('  </url>');
      return parts.join('\n');
    }),
    '</urlset>',
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
