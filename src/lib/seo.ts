import siteData from '../data/site.json';
import { getBuildMode } from './content';

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const withLeading = pathname.startsWith('/') ? pathname : `/${pathname}`;
  if (withLeading.endsWith('.html') || withLeading.endsWith('.xml') || withLeading.endsWith('.txt')) {
    return withLeading;
  }
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

export function buildCanonicalUrl(pathname: string, explicitCanonical?: string | null): string {
  if (explicitCanonical) {
    return explicitCanonical;
  }
  const base = siteData.siteUrl.replace(/\/+$/, '');
  const normalized = normalizePathname(pathname);
  return `${base}${normalized}`;
}

export function resolveRobotsDirective(indexable: boolean): string {
  const mode = getBuildMode();
  if (mode !== 'production') {
    return 'noindex, nofollow';
  }
  return indexable ? 'index, follow' : 'noindex, follow';
}

export function getLastModDate(publishedAt?: string | null, updatedAt?: string | null): string | null {
  return updatedAt || publishedAt || null;
}
