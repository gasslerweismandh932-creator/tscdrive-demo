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
      '<!-- Phase 1 test build: test URLs are intentionally excluded from sitemap.xml -->',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      '</urlset>',
      '',
    ].join('\n');

    return new Response(emptyXml, {
      headers: { 'Content-Type': 'application/xml; charset=utf-8' },
    });
  }

  const items: SitemapItem[] = [
    { loc: buildCanonicalUrl('/') },
    { loc: buildCanonicalUrl('/products/') },
    { loc: buildCanonicalUrl('/blog/') },
    { loc: buildCanonicalUrl('/about/') },
    { loc: buildCanonicalUrl('/contact/') },
  ];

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
