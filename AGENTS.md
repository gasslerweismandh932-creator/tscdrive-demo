# AGENTS.md — TSCDRIVE 仓库开发与内容操作规范

本文件供参与 TSCDRIVE 项目的 AI Agent（Codex、Gemini、Claude 等）与开发人员遵循。

## 0. 会话启动与任务进度登记规范（必做）

1. **新开会话必须先读进度文档**：每次新开会话或接手任务前，**必须首先读取** `docs/TASK_PROGRESS.md`，了解当前所处阶段、已完成产出、阻塞项与交接备忘。
2. **领取任务前先登记**：开始执行任何开发、调研、素材整理或部署任务前，先在 `docs/TASK_PROGRESS.md` 的任务进度台账中新增或更新对应条目，将状态标记为 `in_progress` 并记录日期。
3. **任务结束必须更新状态**：任务完成、暂停或受阻时，必须在 `docs/TASK_PROGRESS.md` 中更新任务状态（`done` / `paused` / `blocked`）、记录实际产出物路径，并刷新文末的「最新交接备忘（Next Session Handoff）」。

## 0.5 项目首要总任务与唯一权威规划源（Primary Mission）

1. **首要总任务**：本项目的首要执行目标是完整、严格落地根目录的 **`TSCDRIVE_SEO_Execution_Plan_Optimized_20261219.xlsx`**（《TSCDRIVE 终极 SEO 执行总览（优化定稿版）》，对应站内文本纲要 `docs/SITE_ARCHITECTURE_AND_SEO.md`）。该文件为本仓库**唯一权威 SEO 与页面规划源**（不再回退参考旧版未优化总表），一切新增页面、URL、主副关键词分配、内链结构与内容排期必须先核对该表，避免词群冲突与 Slug 重复。
2. **分模块执行与门控要求**：
   - **站内 Layer 1 & Layer 2（`OnSite_Hubs_Data`，25 个核心 Hub）**：24 个 Active Hub 必须与表中规划 URL 与主攻词严格对齐；`/for-business/oem-custom-supply/` 在取得真实工厂/OEM 证明前严格保持 **Gated 锁定**（禁止生成页面或写入 `sitemap.xml`）。
   - **站内 Layer 3（`OnSite_180Day_Blog`，180 天零冲突博客日更·优化版）**：严格遵循 D 列「发布门控状态」，**优先批量生产 `Ready` + `P0` 文章**；`Conditional` 文章须待 GSC 出现真实曝光后再拆建，防止低质薄页。
   - **站外执行监控（`OffSite_GuestPost_75` / `OffSite_Keyword_Pool`）**：站外首月 75 篇语义强绑定外链与 14 天收录闭环，作为后续站外运营与内容协同依据（任何外部发布/外链提交仍须先经用户明确授权）。

## 1. 核心原则与红线

1. **禁止虚构产品参数与商业声明**：
   - 不得虚构 VLT、Haze、UV Rejection、TSER、工作温度、寿命、功耗、质保、认证、车型适配或施工时间。
   - 未知规格必须保持 `value: null, verified: false`，不得填入推测值。
   - 未经真实证据，不得将 TSCDRIVE 描述为制造商、OEM、自有工厂或认证供应商。
2. **安全与法规边界**：
   - 不得未经核实鼓励在驾驶视野必需玻璃（前挡风、前侧窗等）安装或行车中切换至影响视野的状态。
   - 不得给出全球通用的合法性或安全承诺；法规说明必须限定目标司法辖区。
3. **测试数据与生产数据严格隔离**：
   - 所有本地测试记录必须设置 `status: test`、`indexable: false`，标题带 `[TEST]`。
   - `TSCDRIVE_BUILD_MODE=production` 构建严禁包含任何 `test`、`draft`、`archived` 内容。
   - 严禁将测试页面或测试 `sitemap.xml` 提交至公开搜索引擎。
4. **保护本地原有资产与敏感文件**：
   - 工作区内的 `防窥膜/`、`视频/`、`product-assets/`、`*.xlsx`、`参考网址.txt` 及各类密钥 JSON（如 `seo-pipeline-*.json`）均已在 `.gitignore` 中忽略，禁止删除、覆盖原始素材，严禁提交至公开 Git 仓库。
5. **外部操作需明确授权**：
   - 未经用户明确确认，不创建 Git 远程仓库、不执行 `git push`、不部署 Cloudflare、不接入真实付费/询盘外部接口。

## 2. 数据驱动内容规则

- 新增文章只需在 `src/content/blog/` 下添加符合 `docs/content-schema.md` 的 Markdown 文件；新增产品在 `src/content/products/` 下添加。无需手动创建详情 `.astro` 路由文件。
- 保持 `publishedAt` 为首次发布记录，严禁在重建时刷新全站日期制造虚假新鲜度信号。仅在正文有实质修订时更新 `updatedAt`。
- 批量压力测试 fixture 必须存放在 `src/content/blog/_benchmark/`，测完务必执行 `npm run fixtures:clean`。

## 3. 提交前必跑检查

```bash
npm run check
npm run validate:content
npm run build:test
npm run check:site
```

正式发布分支合并前额外验证：

```bash
npm run build:prod
node scripts/check-built-site.mjs --mode=production
```
