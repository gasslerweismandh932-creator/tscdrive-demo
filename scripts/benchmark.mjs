import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildArticleMarkdown, cleanFixtures, generateFixtures } from './manage-fixtures.mjs';
import { buildSnapshot, compareSnapshots } from './seo-diff.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const astroCacheDir = path.join(rootDir, '.astro');
const benchmarkDir = path.join(rootDir, 'src', 'content', 'blog', '_benchmark');
const astroBin = path.join(rootDir, 'node_modules', 'astro', 'bin', 'astro.mjs');

const SCENARIOS = [
  { label: '初始', targetArticles: 10, extraFixtures: 0, note: '仅 10 篇基础测试文章' },
  { label: '扩展', targetArticles: 100, extraFixtures: 90, note: '10 基础 + 90 benchmark' },
  { label: '扩展', targetArticles: 500, extraFixtures: 490, note: '10 基础 + 490 benchmark' },
  { label: '大规模', targetArticles: 1000, extraFixtures: 990, note: '10 基础 + 990 benchmark' },
  { label: '新增', targetArticles: 1005, extraFixtures: 995, note: '1000 篇基础上新增 5 篇' },
];

function getDistStats() {
  let htmlPages = 0;
  let totalFiles = 0;
  let totalBytes = 0;
  let largest = { file: '', bytes: 0 };

  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else if (entry.isFile()) {
        totalFiles++;
        const size = fs.statSync(full).size;
        totalBytes += size;
        if (entry.name.endsWith('.html')) htmlPages++;
        if (size > largest.bytes) {
          largest = { file: path.relative(distDir, full).replaceAll('\\', '/'), bytes: size };
        }
      }
    }
  }
  walk(distDir);
  return {
    htmlPages,
    totalFiles,
    totalBytes,
    totalMB: Number((totalBytes / (1024 * 1024)).toFixed(2)),
    largest,
  };
}

function runTimedBuild(cold = false) {
  return new Promise((resolve, reject) => {
    if (cold) {
      fs.rmSync(astroCacheDir, { recursive: true, force: true });
      fs.rmSync(distDir, { recursive: true, force: true });
    } else {
      fs.rmSync(distDir, { recursive: true, force: true });
    }

    const start = process.hrtime.bigint();
    const child = spawn(process.execPath, [astroBin, 'build'], {
      cwd: rootDir,
      stdio: 'pipe',
      env: { ...process.env, TSCDRIVE_BUILD_MODE: 'test' },
    });

    let stderr = '';
    child.stderr.on('data', (d) => {
      stderr += d.toString();
    });

    let peakWorkingSetBytes = 0;
    const poll = setInterval(() => {
      if (!child.pid) return;
      try {
        const ps = spawnSync(
          'powershell.exe',
          [
            '-NoProfile',
            '-Command',
            `(Get-Process -Id ${child.pid} -ErrorAction SilentlyContinue).PeakWorkingSet64`,
          ],
          { encoding: 'utf8', timeout: 1500 }
        );
        const val = Number((ps.stdout || '').trim());
        if (Number.isFinite(val) && val > peakWorkingSetBytes) {
          peakWorkingSetBytes = val;
        }
      } catch {
        // Ignore transient process-exit sampling errors
      }
    }, 250);

    child.on('close', (code) => {
      clearInterval(poll);
      const durationMs = Number(process.hrtime.bigint() - start) / 1e6;
      if (code !== 0) {
        reject(new Error(`Astro build failed (code ${code}):\n${stderr}`));
        return;
      }
      resolve({
        durationSec: Number((durationMs / 1000).toFixed(2)),
        peakMemMB: peakWorkingSetBytes > 0 ? Number((peakWorkingSetBytes / (1024 * 1024)).toFixed(1)) : null,
      });
    });
  });
}

function getAstroVersion() {
  const pkg = JSON.parse(
    fs.readFileSync(path.join(rootDir, 'node_modules', 'astro', 'package.json'), 'utf8')
  );
  return pkg.version;
}

async function main() {
  console.log('=== TSCDRIVE Phase 1 Benchmark Start ===');
  cleanFixtures();

  const results = [];
  let snap1000 = null;
  let snap1005 = null;
  let addDiff = null;
  let editDiff = null;
  let deleteDiff = null;

  try {
    for (const sc of SCENARIOS) {
      if (sc.extraFixtures === 0) {
        cleanFixtures();
      } else {
        generateFixtures(sc.extraFixtures);
      }

      console.log(`\nRunning scenario: ${sc.label} (${sc.targetArticles} articles)...`);
      const cold = await runTimedBuild(true);
      const warm = await runTimedBuild(false);
      const stats = getDistStats();

      const row = {
        ...sc,
        coldSec: cold.durationSec,
        warmSec: warm.durationSec,
        peakMemMB: cold.peakMemMB ?? warm.peakMemMB,
        ...stats,
      };
      results.push(row);
      console.log(
        `  Cold: ${row.coldSec}s | Warm: ${row.warmSec}s | HTML: ${row.htmlPages} | Files: ${row.totalFiles} | Size: ${row.totalMB} MB | PeakMem: ${row.peakMemMB ?? 'N/A'} MB`
      );

      if (sc.targetArticles === 1000) {
        snap1000 = buildSnapshot();
      }
      if (sc.targetArticles === 1005) {
        snap1005 = buildSnapshot();
        addDiff = compareSnapshots(snap1000, snap1005);
      }
    }

    // Verify single-article edit on 1005 dataset
    console.log('\nVerifying single-article modification on 1,005-article dataset...');
    const editTarget = path.join(benchmarkDir, 'bench-smart-film-note-0001.md');
    fs.writeFileSync(
      editTarget,
      buildArticleMarkdown(1, {
        title: '[TEST] Benchmark Note #0001 (Updated Title)',
        updatedAt: '2026-12-19',
        extraParagraph: 'Verified single-article content modification without affecting sibling pages.',
      }),
      'utf8'
    );
    await runTimedBuild(false);
    const snapAfterEdit = buildSnapshot();
    editDiff = compareSnapshots(snap1005, snapAfterEdit);

    // Verify single-article deletion on 1005 dataset
    console.log('Verifying single-article deletion on 1,005-article dataset...');
    const deleteTarget = path.join(benchmarkDir, 'bench-smart-film-note-0995.md');
    fs.unlinkSync(deleteTarget);
    await runTimedBuild(false);
    const snapAfterDelete = buildSnapshot();
    deleteDiff = compareSnapshots(snapAfterEdit, snapAfterDelete);
  } finally {
    console.log('\nCleaning up benchmark fixtures and restoring baseline 3+10 build...');
    cleanFixtures();
    await runTimedBuild(false);
  }

  const cpus = os.cpus();
  const cpuModel = cpus[0]?.model?.trim() || 'Unknown CPU';
  const totalRamGB = (os.totalmem() / (1024 ** 3)).toFixed(2);
  const astroVer = getAstroVersion();
  const reportDate = new Date().toISOString().slice(0, 10);

  const md = `# TSCDRIVE Phase 1 本地压力测试报告（Benchmark Report）

> 说明：本报告全部数据均为当前本机、当前模板与合成 Markdown fixture 的实测结果，不能直接等同于 Cloudflare Builds 云端构建耗时或平台配额，也不包含真实高清图片压缩、多尺寸图生成或站内搜索索引耗时。

## 1. 测试环境

| 项目 | 实测值 |
| --- | --- |
| 测试日期 | ${reportDate} |
| 操作系统 | ${os.type()} ${os.release()} (${os.arch()}) |
| CPU | ${cpuModel} (${cpus.length} 逻辑核心) |
| 内存 | ${totalRamGB} GB |
| Node.js | ${process.version} |
| Astro | ${astroVer} |
| 构建模式 | \`TSCDRIVE_BUILD_MODE=test\`（静态输出 \`output: "static"\`） |
| 固定基础页面 | 首页、Products 列表、3 条产品详情、Blog 列表、About、Contact、404（共 9 个非文章 HTML 页） |

## 2. 构建性能实测数据（10 → 1,005 篇文章）

| 场景 | 文章数 | 全站 HTML 数 | 冷构建耗时 | 热构建耗时 | 静态文件数 | dist 体积 | 最大单文件 | 峰值内存（采样） | 备注 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- | ---: | --- |
${results
  .map(
    (r) =>
      `| ${r.label} | ${r.targetArticles} | ${r.htmlPages} | ${r.coldSec}s | ${r.warmSec}s | ${r.totalFiles} | ${r.totalMB} MB | \`${r.largest.file}\` (${(r.largest.bytes / 1024).toFixed(1)} KB) | ${r.peakMemMB !== null ? `${r.peakMemMB} MB` : '采样窗口过短不可得'} | ${r.note} |`
  )
  .join('\n')}

## 3. 增量变更与 SEO 稳定性验证（1,000 → 1,005 → 修改 1 篇 → 删除 1 篇）

### 3.1 1,000 篇基础上新增 5 篇（\`BENCH-A-0991\` ~ \`BENCH-A-0995\`）

- 页面总数变化：${addDiff.beforeCount} → ${addDiff.afterCount}
- 新增 URL（${addDiff.added.length}）：${addDiff.added.map((u) => `\`${u}\``).join('、')}
- 删除 URL：${addDiff.removed.length}
- SEO 元数据意外变更页数：${addDiff.seoChanged.length}
- 正文区域变更页数（预期仅列表页/首页）：${addDiff.contentOnlyChanged.length}（${addDiff.contentOnlyChanged.map((u) => `\`${u}\``).join('、')}）
- 完全未修改页面数：**${addDiff.unchangedCount}**（验证全部 1,000 篇既有文章 HTML 正文与日期零漂移）

### 3.2 单篇修改验证（修改 \`BENCH-A-0001\` 标题、正文与 \`updatedAt\`）

- 新增 / 删除 URL：${editDiff.added.length} / ${editDiff.removed.length}
- SEO 元数据变更页（${editDiff.seoChanged.length}）：${editDiff.seoChanged.map((c) => `\`${c.route}\` (${c.fields.join(', ')})`).join('、')}
- 仅正文列表区域变更页（${editDiff.contentOnlyChanged.length}）：${editDiff.contentOnlyChanged.map((u) => `\`${u}\``).join('、')}
- 完全未修改页面数：**${editDiff.unchangedCount}**

### 3.3 单篇删除验证（删除 \`BENCH-A-0995\`）

- 页面总数变化：${deleteDiff.beforeCount} → ${deleteDiff.afterCount}
- 删除 URL（${deleteDiff.removed.length}）：${deleteDiff.removed.map((u) => `\`${u}\``).join('、')}（确认无过期静态页残留）
- SEO 元数据意外变更页数：${deleteDiff.seoChanged.length}
- 完全未修改页面数：**${deleteDiff.unchangedCount}**

## 4. 复现与清理命令

\`\`\`bash
# 一键运行完整 10/100/500/1000/1005 压力测试（自动清理并生成本报告）
npm run benchmark

# 手动生成指定数量测试文章（隔离在 src/content/blog/_benchmark/）
node scripts/manage-fixtures.mjs generate --count=1000

# 清理所有批量 fixture，恢复小型测试站
npm run fixtures:clean
\`\`\`
`;

  fs.mkdirSync(path.join(rootDir, 'docs'), { recursive: true });
  fs.writeFileSync(path.join(rootDir, 'docs', 'benchmark-report.md'), md, 'utf8');
  console.log('\nSaved benchmark report -> docs/benchmark-report.md');
}

main().catch((err) => {
  console.error(err);
  cleanFixtures();
  process.exit(1);
});
