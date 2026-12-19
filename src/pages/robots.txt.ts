import type { APIRoute } from 'astro';
import siteData from '../data/site.json';
import { isProductionBuild } from '../lib/content';

export const GET: APIRoute = () => {
  const base = siteData.siteUrl.replace(/\/+$/, '');
  const content = isProductionBuild()
    ? [
        'User-agent: *',
        'Allow: /',
        '',
        `Sitemap: ${base}/sitemap.xml`,
        '',
      ].join('\n')
    : [
        '# Phase 1 local test build',
        '# Note: Primary noindex control is enforced via <meta name="robots"> and production route filtering.',
        'User-agent: *',
        'Disallow: /',
        '',
      ].join('\n');

  return new Response(content, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
