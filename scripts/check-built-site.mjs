import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

const modeArg = process.argv.find((arg) => arg.startsWith('--mode='));
const mode = modeArg ? modeArg.split('=')[1] : 'test';
const jsonOutput = process.argv.includes('--json');

if (!fs.existsSync(distDir)) {
  console.error('dist/ directory not found. Run npm run build first.');
  process.exit(1);
}

function walkAll(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkAll(full));
    } else if (entry.isFile()) {
      out.push(full);
    }
  }
  return out.sort();
}

const allFiles = walkAll(distDir);
const htmlFiles = allFiles.filter((f) => f.endsWith('.html'));

let totalBytes = 0;
let largestFile = { file: '', bytes: 0 };

for (const f of allFiles) {
  const size = fs.statSync(f).size;
  totalBytes += size;
  if (size > largestFile.bytes) {
    largestFile = { file: path.relative(distDir, f).replaceAll('\\', '/'), bytes: size };
  }
}

const errors = [];
const warnings = [];
let internalLinksChecked = 0;
let brokenLinks = 0;

function resolveDistPath(href) {
  const clean = href.split('#')[0].split('?')[0];
  if (!clean || clean === '/') {
    return fs.existsSync(path.join(distDir, 'index.html'));
  }
  const rel = clean.replace(/^\/+/, '');
  const exact = path.join(distDir, rel);
  if (fs.existsSync(exact) && fs.statSync(exact).isFile()) return true;
  const asDir = path.join(distDir, rel, 'index.html');
  if (fs.existsSync(asDir)) return true;
  return false;
}

for (const file of htmlFiles) {
  const rel = path.relative(distDir, file).replaceAll('\\', '/');
  const html = fs.readFileSync(file, 'utf8');
  const is404 = rel === '404.html' || rel === '404/index.html';
  const isDemoRoute = rel.startsWith('demo/');

  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  const robotsMatch = html.match(/<meta\s+name="robots"\s+content="([^"]*)"/i);
  const canonicalMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i);
  const ogImageMatch = html.match(/<meta\s+property="og:image"\s+content="([^"]*)"/i);
  const h1Matches = html.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi) || [];
  const jsonLdMatches = [
    ...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi),
  ];

  if (!titleMatch || !titleMatch[1].trim()) {
    errors.push(`${rel}: missing or empty <title>`);
  }
  if (!descMatch || !descMatch[1].trim()) {
    errors.push(`${rel}: missing or empty meta description`);
  }
  if (h1Matches.length !== 1) {
    errors.push(`${rel}: expected exactly 1 <h1>, found ${h1Matches.length}`);
  }
  if (!canonicalMatch || !canonicalMatch[1].trim()) {
    errors.push(`${rel}: missing canonical link`);
  } else if (/localhost|127\.0\.0\.1/i.test(canonicalMatch[1])) {
    errors.push(`${rel}: canonical points to localhost (${canonicalMatch[1]})`);
  }
  if (!is404 && !isDemoRoute && (!ogImageMatch || !ogImageMatch[1].trim())) {
    errors.push(`${rel}: missing og:image meta tag`);
  }
  if (!is404 && !isDemoRoute) {
    if (jsonLdMatches.length === 0) {
      errors.push(`${rel}: missing application/ld+json structured data`);
    } else {
      for (const jm of jsonLdMatches) {
        try {
          JSON.parse(jm[1]);
        } catch {
          errors.push(`${rel}: invalid JSON-LD syntax`);
        }
      }
    }
  }
  if (/no impact on normal driving/i.test(html)) {
    errors.push(`${rel}: contains prohibited compliance phrase "no impact on normal driving"`);
  }
  if (/\/for-business\/oem-custom-supply\b/i.test(rel)) {
    errors.push(`${rel}: gated OEM route must not be generated`);
  }

  if (!robotsMatch) {
    errors.push(`${rel}: missing meta robots`);
  } else {
    const robotsVal = robotsMatch[1].toLowerCase();
    if (mode === 'test' && !robotsVal.includes('noindex')) {
      errors.push(`${rel}: test build page must have noindex (found "${robotsMatch[1]}")`);
    }
    if (mode === 'production' && !is404 && robotsVal.includes('noindex')) {
      warnings.push(`${rel}: production page has noindex ("${robotsMatch[1]}")`);
    }
  }

  if (mode === 'production' && /TEST-P-|TEST-A-|\[TEST\]/i.test(html)) {
    errors.push(`${rel}: test content leaked into production build`);
  }

  // Check internal links and asset references
  const attrRe = /\b(?:href|src)="([^"]+)"/gi;
  let match;
  while ((match = attrRe.exec(html)) !== null) {
    const target = match[1].trim();
    if (
      !target ||
      target.startsWith('#') ||
      target.startsWith('http://') ||
      target.startsWith('https://') ||
      target.startsWith('mailto:') ||
      target.startsWith('tel:') ||
      target.startsWith('data:')
    ) {
      continue;
    }
    if (target.startsWith('/')) {
      internalLinksChecked++;
      if (!resolveDistPath(target)) {
        brokenLinks++;
        errors.push(`${rel}: broken internal link or asset "${target}"`);
      }
    }
  }
}

// Check 404.html
if (!fs.existsSync(path.join(distDir, '404.html'))) {
  errors.push('dist/404.html is missing');
}

// Check sitemap.xml
const sitemapPath = path.join(distDir, 'sitemap.xml');
let sitemapUrls = [];
if (!fs.existsSync(sitemapPath)) {
  errors.push('dist/sitemap.xml is missing');
} else {
  const xml = fs.readFileSync(sitemapPath, 'utf8');
  const locRe = /<loc>([^<]+)<\/loc>/g;
  let m;
  while ((m = locRe.exec(xml)) !== null) {
    sitemapUrls.push(m[1]);
  }
  if (mode === 'test' && sitemapUrls.length > 0) {
    errors.push(`test build sitemap.xml must contain 0 URLs, found ${sitemapUrls.length}`);
  }
  for (const url of sitemapUrls) {
    if (/localhost|127\.0\.0\.1/i.test(url)) {
      errors.push(`sitemap.xml contains localhost URL: ${url}`);
    }
    if (/\/test-/i.test(url)) {
      errors.push(`sitemap.xml contains test URL: ${url}`);
    }
    if (/\/for-business\/oem-custom-supply/i.test(url)) {
      errors.push(`sitemap.xml contains gated OEM URL: ${url}`);
    }
  }
}

// Check llms.txt
const llmsPath = path.join(distDir, 'llms.txt');
if (!fs.existsSync(llmsPath)) {
  errors.push('dist/llms.txt is missing');
} else {
  const llmsTxt = fs.readFileSync(llmsPath, 'utf8');
  if (/oem-custom-supply/i.test(llmsTxt)) {
    errors.push('llms.txt must not list gated OEM route');
  }
}

// Check robots.txt
const robotsPath = path.join(distDir, 'robots.txt');
if (!fs.existsSync(robotsPath)) {
  errors.push('dist/robots.txt is missing');
} else {
  const robotsTxt = fs.readFileSync(robotsPath, 'utf8');
  if (mode === 'production' && /^Disallow:\s*\/\s*$/m.test(robotsTxt)) {
    errors.push('production robots.txt disallows entire site');
  }
}

const report = {
  mode,
  htmlPages: htmlFiles.length,
  totalFiles: allFiles.length,
  totalBytes,
  totalMB: Number((totalBytes / (1024 * 1024)).toFixed(3)),
  largestFile,
  sitemapUrlCount: sitemapUrls.length,
  internalLinksChecked,
  brokenLinks,
  errorCount: errors.length,
  warningCount: warnings.length,
  errors,
  warnings,
};

if (jsonOutput) {
  console.log(JSON.stringify(report, null, 2));
} else {
  console.log(`=== TSCDRIVE Built Site Check (${mode}) ===`);
  console.log(`HTML pages: ${report.htmlPages}`);
  console.log(`Total static files: ${report.totalFiles}`);
  console.log(`Total dist size: ${report.totalMB} MB (${report.totalBytes} bytes)`);
  console.log(`Largest file: ${report.largestFile.file} (${report.largestFile.bytes} bytes)`);
  console.log(`Sitemap URLs: ${report.sitemapUrlCount}`);
  console.log(`Internal links/assets checked: ${report.internalLinksChecked} (broken: ${report.brokenLinks})`);
  console.log(`Errors: ${report.errorCount}, Warnings: ${report.warningCount}`);
  for (const w of warnings) console.warn(`WARN: ${w}`);
  for (const e of errors.slice(0, 30)) console.error(`ERROR: ${e}`);
  if (errors.length > 30) console.error(`...and ${errors.length - 30} more errors`);
}

process.exit(errors.length > 0 ? 1 : 0);
