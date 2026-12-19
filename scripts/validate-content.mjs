import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const VALID_STATUSES = new Set(['draft', 'published', 'test', 'archived']);
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}:\d{2}(\.\d+)?Z)?$/;

function walkMarkdown(dir) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkMarkdown(full));
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      results.push(full);
    }
  }
  return results.sort();
}

function parseSimpleFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return null;
  const block = match[1];
  const data = {};
  for (const line of block.split(/\r?\n/)) {
    if (!line || /^\s/.test(line) || line.trim().startsWith('#')) continue;
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    let val = line.slice(idx + 1).trim();
    if (val === 'null' || val === '~') {
      data[key] = null;
    } else if (val === 'true') {
      data[key] = true;
    } else if (val === 'false') {
      data[key] = false;
    } else if (val === '[]') {
      data[key] = [];
    } else if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      data[key] = val.slice(1, -1);
    } else {
      data[key] = val;
    }
  }
  return data;
}

const collections = [
  { name: 'products', dir: path.join(rootDir, 'src', 'content', 'products') },
  { name: 'blog', dir: path.join(rootDir, 'src', 'content', 'blog') },
];

const errors = [];
const warnings = [];
const globalIds = new Map();
const summary = { products: 0, blog: 0, byStatus: {} };

for (const col of collections) {
  const files = walkMarkdown(col.dir);
  const slugs = new Map();
  summary[col.name] = files.length;

  for (const file of files) {
    const rel = path.relative(rootDir, file).replaceAll('\\', '/');
    const raw = fs.readFileSync(file, 'utf8');
    const fm = parseSimpleFrontmatter(raw);
    if (!fm) {
      errors.push(`${rel}: missing YAML frontmatter`);
      continue;
    }

    for (const req of ['id', 'slug', 'title', 'description', 'status', 'language']) {
      if (fm[req] === undefined || fm[req] === null || fm[req] === '') {
        errors.push(`${rel}: missing required field "${req}"`);
      }
    }

    if (typeof fm.slug === 'string' && !SLUG_RE.test(fm.slug)) {
      errors.push(`${rel}: invalid slug "${fm.slug}" (must be lowercase alphanumeric with hyphens)`);
    }

    if (typeof fm.status === 'string') {
      if (!VALID_STATUSES.has(fm.status)) {
        errors.push(`${rel}: invalid status "${fm.status}"`);
      } else {
        summary.byStatus[fm.status] = (summary.byStatus[fm.status] || 0) + 1;
      }
    }

    for (const dateField of ['publishedAt', 'updatedAt', 'reviewedAt']) {
      if (fm[dateField] !== undefined && fm[dateField] !== null && fm[dateField] !== '') {
        if (!ISO_DATE_RE.test(String(fm[dateField]))) {
          errors.push(`${rel}: invalid ISO date in "${dateField}": ${fm[dateField]}`);
        }
      }
    }

    if (fm.id) {
      if (globalIds.has(fm.id)) {
        errors.push(`${rel}: duplicate global id "${fm.id}" (already used in ${globalIds.get(fm.id)})`);
      } else {
        globalIds.set(fm.id, rel);
      }
    }

    if (fm.slug) {
      if (slugs.has(fm.slug)) {
        errors.push(`${rel}: duplicate ${col.name} slug "${fm.slug}" (already used in ${slugs.get(fm.slug)})`);
      } else {
        slugs.set(fm.slug, rel);
      }
    }

    if (fm.status === 'published') {
      if (String(fm.title || '').includes('[TEST]')) {
        errors.push(`${rel}: published record cannot contain "[TEST]" in title`);
      }
      if (!fm.publishedAt) {
        warnings.push(`${rel}: published record is missing publishedAt`);
      }
    }

    if (fm.status === 'test' && fm.indexable === true) {
      errors.push(`${rel}: test record must have indexable: false`);
    }
  }
}

console.log('=== TSCDRIVE Content Validation ===');
console.log(`Products: ${summary.products}, Blog: ${summary.blog}`);
console.log(`Status counts: ${JSON.stringify(summary.byStatus)}`);
console.log(`Errors: ${errors.length}, Warnings: ${warnings.length}`);

for (const w of warnings) console.warn(`WARN: ${w}`);
for (const e of errors) console.error(`ERROR: ${e}`);

process.exit(errors.length > 0 ? 1 : 0);
