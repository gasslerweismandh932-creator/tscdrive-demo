import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const benchmarkDir = path.join(rootDir, 'src', 'content', 'blog', '_benchmark');

const CATEGORIES = ['technology', 'applications', 'installation', 'guides', 'business', 'compliance'];
const TOPICS = [
  'Panoramic Roof Curvature & Adhesion',
  'PDLC Optical Scattering Fundamentals',
  'Vehicle 12V Controller Power Isolation',
  'Cabin Privacy Partition Integration',
  'Window Tint Shop Evaluation Workflow',
  'Thermal Load & Environmental Cycling',
  'Edge Sealing & Moisture Protection',
  'Clear-State Haze Inspection Protocol',
  'Regional Glazing Compliance Checklist',
  'Installer Training & Wiring Safety',
];

function deterministicDate(index) {
  const start = Date.UTC(2026, 0, 1);
  const offsetDays = index % 330;
  const d = new Date(start + offsetDays * 86400 * 1000);
  return d.toISOString().slice(0, 10);
}

export function buildArticleMarkdown(index, opts = {}) {
  const padded = String(index).padStart(4, '0');
  const category = CATEGORIES[index % CATEGORIES.length];
  const topic = TOPICS[index % TOPICS.length];
  const id = `BENCH-A-${padded}`;
  const slug = `bench-smart-film-note-${padded}`;
  const title = opts.title ?? `[TEST] Benchmark Note #${padded}: ${topic}`;
  const description =
    opts.description ??
    `Deterministic synthetic Phase 1 benchmark fixture #${padded} covering ${topic.toLowerCase()} for Astro static build performance testing.`;
  const publishedAt = deterministicDate(index);
  const updatedAt = opts.updatedAt ?? null;
  const extraParagraph = opts.extraParagraph ? `\n## Revision Marker\n\n${opts.extraParagraph}\n` : '';

  return `---
id: ${id}
slug: ${slug}
title: "${title}"
description: "${description}"
category: ${category}
language: en
status: test
publishedAt: "${publishedAt}"
updatedAt: ${updatedAt ? `"${updatedAt}"` : 'null'}
cover: null
author: null
canonical: null
indexable: false
tags:
  - benchmark
  - ${category}
  - test-fixture
sources: []
relatedIds: []
reviewedAt: null
---

## Benchmark Context

This synthetic Markdown fixture (**${id}**) is generated deterministically for TSCDRIVE Phase 1
local build performance testing. It mirrors the target structure, heading hierarchy, and word
count of planned technical documentation without making real product or regulatory claims.

## Technical Evaluation Notes for ${topic}

Aftermarket automotive smart film systems require structured verification across optical,
electrical, and mechanical dimensions before commercial publication. During local architecture
testing, each article validates static HTML rendering, canonical URL formatting, and stable
metadata output across full-site rebuilds.

### Key Inspection Dimensions

1. **Optical Consistency**: Measure clear-state and frosted-state behavior under standardized lighting conditions rather than relying on unverified supplier listings.
2. **Electrical Integration**: Document controller voltage tolerances, fuse placement, and power-off default state behavior on physical samples.
3. **Glass Compatibility**: Separate fixed panoramic roofs and interior partitions from movable side windows when assessing durability and edge sealing.
4. **Regulatory Boundaries**: Treat every regional glazing statute as jurisdiction-specific and avoid universal legality statements.

### Structured Verification Matrix

| Dimension | Fixture Reference | Phase 1 Status | Phase 2 Requirement |
| --- | --- | --- | --- |
| Record Identifier | ${id} | Synthetic fixture | Replace with verified editorial record |
| Topic Domain | ${category} | Template validation | Add evidence-backed technical sources |
| Optical Metrics | Pending | Omitted by design | Populate from physical meter logs |
| Compliance Scope | Regional | Placeholder only | Cite local transport statutes |

## Summary

Maintaining deterministic frontmatter fields (\`id\`, \`slug\`, \`publishedAt\`, \`updatedAt\`) ensures
that adding new content files to an Astro static site does not introduce unintended metadata
churn on previously published pages.${extraParagraph}
`;
}

export function generateFixtures(count) {
  fs.mkdirSync(benchmarkDir, { recursive: true });
  for (let i = 1; i <= count; i++) {
    const padded = String(i).padStart(4, '0');
    const filePath = path.join(benchmarkDir, `bench-smart-film-note-${padded}.md`);
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, buildArticleMarkdown(i), 'utf8');
    }
  }
  return count;
}

export function cleanFixtures() {
  if (fs.existsSync(benchmarkDir)) {
    fs.rmSync(benchmarkDir, { recursive: true, force: true });
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))) {
  const [cmd, ...rest] = process.argv.slice(2);
  if (cmd === 'generate') {
    const countArg = rest.find((a) => a.startsWith('--count='));
    const count = countArg ? Number(countArg.split('=')[1]) : 100;
    if (!Number.isInteger(count) || count < 0 || count > 5000) {
      console.error('Invalid --count value (expected integer 0..5000)');
      process.exit(1);
    }
    generateFixtures(count);
    console.log(`Generated ${count} deterministic benchmark fixtures in src/content/blog/_benchmark/`);
    process.exit(0);
  }
  if (cmd === 'clean') {
    cleanFixtures();
    console.log('Cleaned src/content/blog/_benchmark/');
    process.exit(0);
  }
  console.error('Usage:\n  node scripts/manage-fixtures.mjs generate --count=100\n  node scripts/manage-fixtures.mjs clean');
  process.exit(1);
}
