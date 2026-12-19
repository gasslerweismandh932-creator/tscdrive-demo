import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const snapshotDir = path.join(rootDir, '.seo-snapshots');

function walkHtml(dir) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkHtml(full));
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      out.push(full);
    }
  }
  return out.sort();
}

function fileToRoute(file) {
  const rel = path.relative(distDir, file).replaceAll('\\', '/');
  if (rel === 'index.html') return '/';
  if (rel === '404.html') return '/404.html';
  if (rel.endsWith('/index.html')) {
    return '/' + rel.slice(0, -'index.html'.length);
  }
  return '/' + rel;
}

function extractMatch(html, regex) {
  const m = html.match(regex);
  return m ? m[1].trim() : null;
}

function normalizeMainHtml(html) {
  const mainMatch = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  const raw = mainMatch ? mainMatch[1] : html;
  return raw
    .replace(/\/_astro\/[A-Za-z0-9._-]+/g, '/_astro/[HASH]')
    .replace(/\s+/g, ' ')
    .trim();
}

export function buildSnapshot() {
  const files = walkHtml(distDir);
  const pages = {};

  for (const file of files) {
    const route = fileToRoute(file);
    const html = fs.readFileSync(file, 'utf8');
    const normalizedMain = normalizeMainHtml(html);
    const contentHash = crypto.createHash('sha256').update(normalizedMain).digest('hex').slice(0, 16);

    pages[route] = {
      title: extractMatch(html, /<title>([\s\S]*?)<\/title>/i),
      description: extractMatch(html, /<meta\s+name="description"\s+content="([^"]*)"/i),
      h1: extractMatch(html, /<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.replace(/<[^>]+>/g, '').trim() ?? null,
      canonical: extractMatch(html, /<link\s+rel="canonical"\s+href="([^"]*)"/i),
      robots: extractMatch(html, /<meta\s+name="robots"\s+content="([^"]*)"/i),
      publishedTime: extractMatch(html, /<meta\s+property="article:published_time"\s+content="([^"]*)"/i),
      modifiedTime: extractMatch(html, /<meta\s+property="article:modified_time"\s+content="([^"]*)"/i),
      contentHash,
    };
  }

  return {
    pageCount: files.length,
    pages,
  };
}

export function compareSnapshots(before, after) {
  const beforeRoutes = new Set(Object.keys(before.pages));
  const afterRoutes = new Set(Object.keys(after.pages));

  const added = [];
  const removed = [];
  const seoChanged = [];
  const contentOnlyChanged = [];
  const unchanged = [];

  for (const r of afterRoutes) {
    if (!beforeRoutes.has(r)) added.push(r);
  }
  for (const r of beforeRoutes) {
    if (!afterRoutes.has(r)) removed.push(r);
  }

  const seoFields = ['title', 'description', 'h1', 'canonical', 'robots', 'publishedTime', 'modifiedTime'];

  for (const r of afterRoutes) {
    if (!beforeRoutes.has(r)) continue;
    const b = before.pages[r];
    const a = after.pages[r];
    const changedFields = seoFields.filter((f) => b[f] !== a[f]);
    const bodyChanged = b.contentHash !== a.contentHash;

    if (changedFields.length > 0) {
      seoChanged.push({ route: r, fields: changedFields, bodyChanged });
    } else if (bodyChanged) {
      contentOnlyChanged.push(r);
    } else {
      unchanged.push(r);
    }
  }

  return {
    beforeCount: before.pageCount,
    afterCount: after.pageCount,
    added: added.sort(),
    removed: removed.sort(),
    seoChanged,
    contentOnlyChanged: contentOnlyChanged.sort(),
    unchangedCount: unchanged.length,
  };
}

// CLI entrypoint
if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))) {
  const [cmd, arg1, arg2] = process.argv.slice(2);
  const jsonOutput = process.argv.includes('--json');

  if (cmd === 'snapshot' && arg1) {
    fs.mkdirSync(snapshotDir, { recursive: true });
    const snap = buildSnapshot();
    const outPath = path.join(snapshotDir, `${arg1}.json`);
    fs.writeFileSync(outPath, JSON.stringify(snap, null, 2), 'utf8');
    console.log(`Saved snapshot "${arg1}" (${snap.pageCount} HTML pages) -> ${outPath}`);
    process.exit(0);
  }

  if (cmd === 'compare' && arg1 && arg2) {
    const p1 = path.join(snapshotDir, `${arg1}.json`);
    const p2 = path.join(snapshotDir, `${arg2}.json`);
    const before = JSON.parse(fs.readFileSync(p1, 'utf8'));
    const after = JSON.parse(fs.readFileSync(p2, 'utf8'));
    const diff = compareSnapshots(before, after);

    if (jsonOutput) {
      console.log(JSON.stringify(diff, null, 2));
    } else {
      console.log(`=== SEO Diff: ${arg1} -> ${arg2} ===`);
      console.log(`Pages: ${diff.beforeCount} -> ${diff.afterCount}`);
      console.log(`Added (${diff.added.length}): ${diff.added.slice(0, 10).join(', ')}`);
      console.log(`Removed (${diff.removed.length}): ${diff.removed.slice(0, 10).join(', ')}`);
      console.log(`SEO metadata changed (${diff.seoChanged.length}): ${diff.seoChanged.map((c) => `${c.route}[${c.fields.join(',')}]`).join(', ')}`);
      console.log(`Content-only changed (${diff.contentOnlyChanged.length}): ${diff.contentOnlyChanged.slice(0, 10).join(', ')}`);
      console.log(`Unchanged pages: ${diff.unchangedCount}`);
    }
    process.exit(0);
  }

  console.error('Usage:\n  node scripts/seo-diff.mjs snapshot <name>\n  node scripts/seo-diff.mjs compare <before> <after> [--json]');
  process.exit(1);
}
