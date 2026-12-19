# TSCDRIVE 内容数据契约（Content Schema Specification）

本文档定义 `src/content.config.ts` 中由 Astro Content Collections + Zod 校验的正式数据结构。后续私有管理后台（Phase 3）与多 Agent 写作流水线（Phase 4）均按此契约导出 Markdown 文件，前端模板无需重写。

## 1. 通用规则

- **文件格式**：UTF-8 编码 Markdown（`.md`），顶部为 YAML frontmatter。
- **ID 唯一性**：`id` 在全站（跨 `products` 与 `blog`）必须全局唯一且稳定不变。
- **Slug 规则**：仅允许小写英文字母、数字与连字符（正则 `^[a-z0-9]+(?:-[a-z0-9]+)*$`），在所属集合内唯一。
- **URL 策略**：统一小写与尾斜杠（`/products/[slug]/`、`/blog/[slug]/`）。
- **日期格式**：ISO 8601 字符串（`YYYY-MM-DD` 或 `YYYY-MM-DDTHH:mm:ssZ`）或 `null`。未知日期保持 `null`，禁止用构建时间填充。
- **状态枚举（`status`）**：
  - `draft`：草稿，不参与任何构建输出。
  - `test`：本地测试数据，仅在 `TSCDRIVE_BUILD_MODE=test` 下渲染，严禁 `indexable: true`，永不进入生产构建与 `sitemap.xml`。
  - `published`：正式发布内容，在 `production` 与 `test` 模式均可见；仅当 `production` 模式且 `indexable: true` 时允许索引并进入 `sitemap.xml`。
  - `archived`：归档，不生成静态 HTML。

## 2. Blog 集合（`src/content/blog/`）

| 字段 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `id` | `string` | 是 | — | 稳定唯一记录 ID（如 `TEST-A-0001`、正式 `A-0001`） |
| `slug` | `string` | 是 | — | URL 路径段，生成 `/blog/[slug]/` |
| `title` | `string` (1–160) | 是 | — | 页面 H1 与 `<title>` 基础标题 |
| `description` | `string` (1–320) | 是 | — | `<meta name="description">` 与列表摘要 |
| `category` | `string` | 是 | — | 内容分类（如 `technology`、`applications`、`installation`、`guides`、`business`、`compliance`） |
| `language` | `string` | 否 | `"en"` | BCP 47 语言码 |
| `status` | `enum` | 是 | — | `draft` / `published` / `test` / `archived` |
| `publishedAt` | `string \| null` | 否 | `null` | 首次发布日期（保持稳定，不随重建刷新） |
| `updatedAt` | `string \| null` | 否 | `null` | 仅在内容有实质性更新时修改 |
| `cover` | `string \| null` | 否 | `null` | 封面图路径或 URL |
| `author` | `string \| null` | 否 | `null` | 作者或编辑团队标识 |
| `canonical` | `url \| null` | 否 | `null` | 显式 canonical URL；为空时由 `siteUrl + pathname` 自动计算 |
| `indexable` | `boolean` | 否 | `false` | 是否允许在生产构建中被索引并写入 `sitemap.xml` |
| `tags` | `string[]` | 否 | `[]` | 标签数组 |
| `sources` | `string[]` | 否 | `[]` | 引用来源或事实证据列表 |
| `relatedIds` | `string[]` | 否 | `[]` | 关联文章或产品 ID |
| `reviewedAt` | `string \| null` | 否 | `null` | 人工或顾问审校日期 |

## 3. Products 集合（`src/content/products/`）

| 字段 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `id` | `string` | 是 | — | 稳定唯一产品 ID（如 `TEST-P-0001`） |
| `slug` | `string` | 是 | — | URL 路径段，生成 `/products/[slug]/` |
| `title` | `string` (1–160) | 是 | — | 产品名称 |
| `description` | `string` (1–320) | 是 | — | 产品简介与 SEO 描述 |
| `tagline` | `string \| null` | 否 | `null` | 简短副标题 |
| `category` | `string` | 否 | `"automotive-smart-film"` | 产品分类 |
| `status` | `enum` | 是 | — | `draft` / `published` / `test` / `archived` |
| `language` | `string` | 否 | `"en"` | 语言码 |
| `indexable` | `boolean` | 否 | `false` | 生产模式索引开关 |
| `publishedAt` | `string \| null` | 否 | `null` | 发布日期 |
| `updatedAt` | `string \| null` | 否 | `null` | 实质更新日期 |
| `canonical` | `url \| null` | 否 | `null` | 显式 canonical URL |
| `images` | `string[]` | 否 | `[]` | 经授权/实拍图片路径列表 |
| `variants` | `Variant[]` | 否 | `[]` | 变体数组：`{ id, color, control, sku, price, currency }`，未确认字段为 `null` |
| `specifications` | `Spec[]` | 否 | `[]` | 规格数组：`{ label, value, unit, verified, note }`，未实测参数 `value: null, verified: false` |
| `applications` | `string[]` | 否 | `[]` | 经评估的适用玻璃位置 |
| `evidence` | `string[]` | 否 | `[]` | 检测报告或实拍证据索引 |

## 4. 校验命令

```bash
npm run validate:content
npm run check
```
