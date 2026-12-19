import { getCollection, type CollectionEntry } from 'astro:content';

export type BuildMode = 'test' | 'production';

export function getBuildMode(): BuildMode {
  const proc = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process;
  const raw = String(
    proc?.env?.TSCDRIVE_BUILD_MODE ?? import.meta.env.TSCDRIVE_BUILD_MODE ?? 'test'
  )
    .toLowerCase()
    .trim();
  return raw === 'production' ? 'production' : 'test';
}

export function isProductionBuild(): boolean {
  return getBuildMode() === 'production';
}

export function isVisibleInCurrentMode(status: string, mode: BuildMode = getBuildMode()): boolean {
  if (mode === 'production') {
    return status === 'published';
  }
  return status === 'published' || status === 'test';
}

export function isIndexableInCurrentMode(
  entry: { status: string; indexable: boolean },
  mode: BuildMode = getBuildMode()
): boolean {
  if (mode !== 'production') {
    return false;
  }
  return entry.status === 'published' && entry.indexable === true;
}

export function sortEntries<T extends { data: { publishedAt: string | null; id: string; slug: string } }>(
  entries: T[]
): T[] {
  return [...entries].sort((a, b) => {
    const dateA = a.data.publishedAt ?? '';
    const dateB = b.data.publishedAt ?? '';
    if (dateA !== dateB) {
      return dateB.localeCompare(dateA);
    }
    return a.data.id.localeCompare(b.data.id, 'en');
  });
}

export async function getVisibleBlogPosts(
  mode: BuildMode = getBuildMode()
): Promise<CollectionEntry<'blog'>[]> {
  const all = await getCollection('blog');
  const filtered = all.filter((entry) => isVisibleInCurrentMode(entry.data.status, mode));
  return sortEntries(filtered);
}

export async function getVisibleProducts(
  mode: BuildMode = getBuildMode()
): Promise<CollectionEntry<'products'>[]> {
  const all = await getCollection('products');
  const filtered = all.filter((entry) => isVisibleInCurrentMode(entry.data.status, mode));
  return sortEntries(filtered);
}
