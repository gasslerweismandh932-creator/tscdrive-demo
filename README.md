# TSCDRIVE — Automotive Smart Film (Phase 1 Local Verification)

TSCDRIVE 独立站项目（Phase 1：本地 Astro 静态站技术验证）。

> **当前阶段说明**：本项目目前处于 **Phase 1 本地技术验证阶段**。仓库内所有产品与文章数据均为标注 `[TEST]` 的本地 fixture，不代表真实产品检测数据、对外售价或公开商业承诺。公网部署（GitHub + Cloudflare Workers Static Assets）与真实商业页面将在 Phase 2 执行。

## 技术栈

- **框架**：Astro 7（静态输出 `output: "static"`）
- **语言**：TypeScript（`astro/tsconfigs/strict`）
- **内容层**：Astro Content Collections（`src/content.config.ts`）+ Zod Schema 校验
- **样式与交互**：原生 CSS + 轻量浏览器端 JavaScript（无多余前端框架依赖）
- **自动化脚本**：纯 Node.js ESM（位于 `scripts/`）

## 目录结构

```text
tscdrive/
├── src/
│   ├── components/         # Header, Footer, SEO, ProductCard, SmartFilmDemo
│   ├── content/
│   │   ├── blog/           # 10 篇基础测试文章（_benchmark/ 用于临时压力测试，已 gitignore）
│   │   └── products/       # 3 条基础测试产品记录
│   ├── data/               # site.json, navigation.json
│   ├── layouts/            # BaseLayout, ProductLayout, ArticleLayout
│   ├── lib/                # content.ts (构建模式隔离), seo.ts (canonical/robots/lastmod)
│   ├── pages/              # index, products/, blog/, about, contact, 404, sitemap.xml.ts, robots.txt.ts
│   ├── styles/             # global.css
│   └── content.config.ts   # Content Collections & Zod schema
├── scripts/
│   ├── run-build.mjs       # 跨平台 test / production 构建入口
│   ├── validate-content.mjs# frontmatter、ID/slug 唯一性、状态边界校验
│   ├── check-built-site.mjs# dist/ HTML、SEO 标签、内链、sitemap/robots 检查
│   ├── seo-diff.mjs        # 构建前后 SEO 元数据与正文标准化差异比对
│   ├── manage-fixtures.mjs # 确定性压力测试文章生成与一键清理
│   └── benchmark.mjs       # 10/100/500/1000/1005 篇全流程压力测试与报告生成
├── docs/
│   ├── content-schema.md   # 内容数据契约文档
│   └── benchmark-report.md # 本机实测压力测试报告
├── astro.config.mjs
├── package.json
├── package-lock.json
├── tsconfig.json
└── AGENTS.md
```

## 常用命令

```bash
# 安装依赖（有 lockfile 时推荐 npm ci）
npm install

# 启动本地开发服务器（默认仅绑定本机 127.0.0.1:4321）
npm run dev

# TypeScript & Astro 类型检查
npm run check

# 内容 schema 与唯一性校验
npm run validate:content

# 测试模式静态构建（包含 status: test 记录，全站 noindex，sitemap 为空）
npm run build:test

# 正式发布模式静态构建（严格排除 test/draft/archived，仅发布 status: published）
npm run build:prod

# 检查 dist/ 产物（HTML、SEO 标签、内链完整性、sitemap、robots）
npm run check:site
node scripts/check-built-site.mjs --mode=production

# 本地预览已构建的 dist/ 产物（默认 http://127.0.0.1:4321/）
npm run preview

# 1,000 页及增量本地压力测试（自动生成报告并清理测试数据）
npm run benchmark

# 手动生成/清理隔离压力测试 fixture
node scripts/manage-fixtures.mjs generate --count=100
npm run fixtures:clean

# 构建产物 SEO 差异比对
node scripts/seo-diff.mjs snapshot before
node scripts/seo-diff.mjs snapshot after
node scripts/seo-diff.mjs compare before after
```

## 相关文档

- 任务进度台账（新会话必读）：[docs/TASK_PROGRESS.md](./docs/TASK_PROGRESS.md)
- 项目总需求：[TSCDRIVE_Project_Brief_v1.0.md](./TSCDRIVE_Project_Brief_v1.0.md)
- 内容数据契约：[docs/content-schema.md](./docs/content-schema.md)
- 1,000 页压力测试报告：[docs/benchmark-report.md](./docs/benchmark-report.md)
- Agent 协作规范：[AGENTS.md](./AGENTS.md)
