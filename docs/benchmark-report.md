# TSCDRIVE Phase 1 本地压力测试报告（Benchmark Report）

> 说明：本报告全部数据均为当前本机、当前模板与合成 Markdown fixture 的实测结果，不能直接等同于 Cloudflare Builds 云端构建耗时或平台配额，也不包含真实高清图片压缩、多尺寸图生成或站内搜索索引耗时。

## 1. 测试环境

| 项目 | 实测值 |
| --- | --- |
| 测试日期 | 2026-12-18 |
| 操作系统 | Windows_NT 10.0.19045 (x64) |
| CPU | Intel(R) Core(TM) i7-8700 CPU @ 3.20GHz (12 逻辑核心) |
| 内存 | 31.85 GB |
| Node.js | v24.15.0 |
| Astro | 7.5.2 |
| 构建模式 | `TSCDRIVE_BUILD_MODE=test`（静态输出 `output: "static"`） |
| 固定基础页面 | 首页、Products 列表、3 条产品详情、Blog 列表、About、Contact、404（共 9 个非文章 HTML 页） |

## 2. 构建性能实测数据（10 → 1,005 篇文章）

| 场景 | 文章数 | 全站 HTML 数 | 冷构建耗时 | 热构建耗时 | 静态文件数 | dist 体积 | 最大单文件 | 峰值内存（采样） | 备注 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- | ---: | --- |
| 初始 | 10 | 19 | 3.97s | 3.18s | 22 | 0.11 MB | `index.html` (15.4 KB) | 176.7 MB | 仅 10 篇基础测试文章 |
| 扩展 | 100 | 109 | 3.37s | 3.34s | 112 | 0.77 MB | `blog/index.html` (54.1 KB) | 174.5 MB | 10 基础 + 90 benchmark |
| 扩展 | 500 | 509 | 4.7s | 5.97s | 512 | 3.7 MB | `blog/index.html` (260.4 KB) | 444.2 MB | 10 基础 + 490 benchmark |
| 大规模 | 1000 | 1009 | 7.27s | 8.46s | 1012 | 7.37 MB | `blog/index.html` (518.4 KB) | 536.8 MB | 10 基础 + 990 benchmark |
| 新增 | 1005 | 1014 | 7.75s | 7.03s | 1017 | 7.41 MB | `blog/index.html` (520.9 KB) | 623.5 MB | 1000 篇基础上新增 5 篇 |

## 3. 增量变更与 SEO 稳定性验证（1,000 → 1,005 → 修改 1 篇 → 删除 1 篇）

### 3.1 1,000 篇基础上新增 5 篇（`BENCH-A-0991` ~ `BENCH-A-0995`）

- 页面总数变化：1009 → 1014
- 新增 URL（5）：`/blog/bench-smart-film-note-0991/`、`/blog/bench-smart-film-note-0992/`、`/blog/bench-smart-film-note-0993/`、`/blog/bench-smart-film-note-0994/`、`/blog/bench-smart-film-note-0995/`
- 删除 URL：0
- SEO 元数据意外变更页数：0
- 正文区域变更页数（预期仅列表页/首页）：2（`/`、`/blog/`）
- 完全未修改页面数：**1007**（验证全部 1,000 篇既有文章 HTML 正文与日期零漂移）

### 3.2 单篇修改验证（修改 `BENCH-A-0001` 标题、正文与 `updatedAt`）

- 新增 / 删除 URL：0 / 0
- SEO 元数据变更页（1）：`/blog/bench-smart-film-note-0001/` (title, h1, modifiedTime)
- 仅正文列表区域变更页（1）：`/blog/`
- 完全未修改页面数：**1012**

### 3.3 单篇删除验证（删除 `BENCH-A-0995`）

- 页面总数变化：1014 → 1013
- 删除 URL（1）：`/blog/bench-smart-film-note-0995/`（确认无过期静态页残留）
- SEO 元数据意外变更页数：0
- 完全未修改页面数：**1011**

## 4. 复现与清理命令

```bash
# 一键运行完整 10/100/500/1000/1005 压力测试（自动清理并生成本报告）
npm run benchmark

# 手动生成指定数量测试文章（隔离在 src/content/blog/_benchmark/）
node scripts/manage-fixtures.mjs generate --count=1000

# 清理所有批量 fixture，恢复小型测试站
npm run fixtures:clean
```
