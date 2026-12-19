# TSCDRIVE 独立站项目总需求与开发交接文档

| 项目 | 说明 |
| --- | --- |
| 版本 | v1.0 |
| 日期 | 2026-12-19 |
| 品牌 | TSCDRIVE |
| 拟用域名 | `tscdrive.com`（域名归属、注册状态及商标需在正式部署前核实） |
| 品牌描述 | Automotive Smart Film |
| 核心业务 | 汽车后装智能电控调光膜，初步判断为 PDLC 产品 |
| 网站语言 | 英文优先，后续根据市场扩展 |
| 建站技术 | Astro 静态站点生成（SSG） |
| 长期部署 | GitHub 私有仓库 + Cloudflare Workers Static Assets |
| 当前执行范围 | Phase 1：本地技术验证 |
| 文档用途 | 直接交给负责执行的 Codex / 开发 Agent，作为项目上下文、开发任务和验收依据 |

> **给执行 Agent 的首要指令**：先阅读本文并检查当前真实工作环境。直接开展 Phase 1 的实施、测试和交付。当前目标是把 Astro 的开发、数据驱动页面生成、静态构建、预览及 SEO 基础机制跑通。正式品牌站、真实产品商业页面、GitHub/Cloudflare 公网部署和管理后台属于后续阶段。若已有项目，先检查并复用可用代码，保护已有文件、Git 历史和配置。实施中的普通技术选型自行判断；遇到确实需要业务决策或授权的事项再报告。

---

## 1. 项目背景及目标

用户已有海外独立站和 SEO 内容运营经验，习惯使用 Codex、Gemini、Claude 等 Agent 完成开发、选题、写作及质量审查。现计划建立全新的汽车智能膜垂直品牌站 TSCDRIVE，希望探索可以快速复用到其他垂直独立站的静态建站及内容发布体系。

主要目标包括：

1. 建立面向海外客户的专业汽车智能膜品牌网站，清晰展示产品、技术、使用场景和商业合作方式。
2. 参考高端智能玻璃品牌的视觉与交互方式，帮助客户直观理解智能膜切换效果。
3. 通过 Google SEO、视频内容和客户询盘逐步验证市场需求。
4. 使用 Astro 预先生成 HTML 页面，交由 Cloudflare 全球边缘网络提供访问，避免依赖传统公网 PHP、MySQL 或 WordPress 源站。
5. 实现文件驱动的可批量内容生产和部署，允许 AI Agent 通过标准化数据与模板管理大量页面。
6. 为将来的私有管理后台及多站点管理预留数据接口，避免前期投入不必要的后台开发工作。

当前项目的成功标准是技术闭环可靠、易维护、数据结构清楚，后续能在此基础上逐步做正式业务。当前尚没有确认实际产品检测资料、完整供货能力、域名归属、最终销售模式或目标国家的法规适用性。

## 2. 业务定位与产品认知

### 2.1 核心产品

拟销售的是汽车后装智能调光膜套装（Aftermarket Automotive PDLC Smart Film / Electric Window Tint）。与建筑智能膜存在相近技术原理，主要区别是汽车使用环境、曲面、玻璃升降、供电、光学性能和道路交通法规要求。

此前用户提供的国内供应商商品截图显示以下初步配置，仅作为产品研究线索，正式销售及宣传前需要拿样和核验：

| 维度 | 初步信息 | 状态 |
| --- | --- | --- |
| 膜材技术 | PDLC（Polymer Dispersed Liquid Crystal） | 供应商资料线索，需确认具体技术和工作方式 |
| 销售形态 | 四片装汽车智能膜套装 | 需确认尺寸、配件和实际适配条件 |
| 膜材颜色 | White、Light Black、Deep Black | 待确认三个颜色的准确规格和英文命名 |
| 控制版本 | Remote Control、Voice + Remote | 需确认英文语音支持、是否联网、控制功能 |
| 初步 SKU | 三种颜色 × 两种控制版本 | 候选 SKU 模型 |
| 采购挂牌价格 | 约 RMB 580–950/套，截图所选浅黑遥控版约 RMB 750 | 既往截图线索，非当前成交价或对外定价 |
| 供应商宣传 | 电控雾化、亮度调节 | 需验证是否确有可调雾度、光线散射或其他调节能力 |

典型 PDLC 膜通过电场改变液晶取向及光线散射，从而实现相对透明和雾化等状态。深色 PDLC 通电后的实际可见光透射率、雾度及可视距离需要实测。透明状态、隐私效果、隔热和传统膜的深浅调光应分别定义。具体产品的断电状态也必须通过样品和资料确认。

### 2.2 业务模式及客户方向

当前建议将 TSCDRIVE 规划为专业品牌站，兼容产品展示、商业询盘、安装商合作与未来零售。最终采用 B2B、DTC 还是 B2B2C，由实际样品测试、价格结构、售后能力和用户决定。

| 客户 | 潜在需求 | 初步优先级 |
| --- | --- | --- |
| Window Tint Shops | 汽车贴膜店，专业安装、重复采购 | P0 |
| Auto Detailing Shops | 汽车美容店，新服务与产品升级 | P0 |
| Car Customization Shops | 汽车改装店，个性化配置 | P0 |
| Automotive Accessories Distributors | 汽配及汽车膜经销商，批发 | P1 |
| PPF Installers | 车衣施工渠道，扩展产品 | P1 |
| Luxury Van / RV Converters | 商务车、房车改装，适用区域隐私 | P1 |
| Individual Car Owners | 零售、安装支持和售后 | P2 |
| Automotive OEMs | 原厂项目，较高认证与验证门槛 | 后续研究 |

候选测试市场包括美国、阿联酋、沙特，其次为英国、澳大利亚、加拿大及欧洲市场。这是商业研究方向，尚未通过搜索量、成交数据、法规和客户访谈验证。

### 2.3 业务与安全边界

- 优先研究全景天幕、天窗、商务车内部隔断和其他经验证的适用玻璃位置。适用性必须逐一核实，不能将四片套装自动推定为适用于四个升降侧窗。
- 针对驾驶视野所需玻璃，必须核验当地法规、产品光学性能、故障与断电状态及实际玻璃组合透光率。正式宣传不得未经核实鼓励在此类玻璃上安装或在行车中切换至影响驾驶视野的状态。
- 不得虚构 VLT、Haze、UV Rejection、TSER、工作温度、寿命、功耗、响应时间、质保、认证、车型适配、施工时间等参数。
- 不得把 TSCDRIVE 描述为制造商、OEM、认证供应商或自有工厂，除非取得真实证据。批发、贴牌、定制等业务能力同样需要确认。
- 不得使用未经授权的竞品图片、Logo、文案或案例，也不得声称概念图为真实产品实拍。
- 正式网站中产品相关图示、视频、参数表及文章应以原始产品资料、样品实测及可靠来源为依据。

### 2.4 正式业务启动前的产品资料清单

以下资料作为待办记录在产品知识库中。尚无证据时，值保持空缺并标记待确认。

| 项目 | 所需证据 |
| --- | --- |
| 产品外观与规格 | 样品照片、包装清单、颜色、长宽、厚度、可裁切限制 |
| 光学性能 | 各颜色各状态 VLT、雾度、不同视角与夜间表现及检测方法 |
| 断电与故障表现 | 接通、断电、控制器故障、车辆启动过程的实际变化 |
| 耐久与安装适用性 | 高低温、曲面、边缘密封、车窗升降、损伤及脱胶测试 |
| 电气系统 | 控制器输入与输出、绝缘、保护机制、功耗、遥控及语音兼容性 |
| 隔热与 UV | 真实测试报告、指标定义与适用条件 |
| 合规 | 目标销售国家/地区法规，相关检测报告及其适用范围 |
| 商业条件 | 样品价、批发价、供货稳定性、交期、MOQ、包装、退换货及质保 |
| 独有媒体资产 | 实拍视频、同机位状态切换、安装过程、真实测试记录和拆包展示 |

## 3. 竞品与品牌设计参考

以下是前期研究中发现的候选参考对象。URL、产品、价格及业务模式可能变化，正式设计或市场分析前应重新访问核实。

| 网站 | URL | 借鉴方向 |
| --- | --- | --- |
| Phase Glass | https://phaseglass.com/ | 建筑智能膜网站，主要参考品牌视觉、交互演示、技术与应用场景表达 |
| MotorPeak Supply | https://motorpeaksupply.com/ | 类似四片装汽车智能膜产品、电商详情页及销售结构 |
| TapTint | https://taptint.com/ | 单品品牌、零售产品配置与购买流程 |
| TINTWAVE | https://tintwavefilm.com/ | 汽车智能膜、安装商与批发渠道 |
| Smart Tint | https://www.smarttint.com/ | 专业智能膜品牌、技术资料与安装支持 |
| CX Smart Film | https://cxsmartfilm.com/automotive-smart-film/ | 汽车智能膜供应、产品资料及 B2B 询盘 |
| Gauzy | https://www.gauzy.com/ | 汽车智能玻璃领域的技术表达；原厂方案与后装膜不能混为一谈 |

Phase Glass 是用户主动指定的设计参考。设计正式网站时应结合汽车科技品牌特点制作原创页面，保留 TSCDRIVE 的品牌样式与实际业务内容。

暂定视觉方向：深色汽车科技风格、克制的动效、产品实景与明显的状态变化。初始配色建议为深色背景 `#080D15`、品牌蓝 `#2189F5`、白色与中性灰。最终颜色、字标和版式应结合用户提供的 Logo 原文件确认。本地验证阶段可使用文字品牌标识及 CSS 交互示意效果，不需要采购正式图片或花大量时间设计 UI。

## 4. 网站信息架构与 SEO 方向

### 4.1 正式站候选导航

| 一级栏目 | 建议内容 |
| --- | --- |
| Home | 品牌、核心产品、切换效果、技术优势、合作入口 |
| Products | Automotive Smart Film Kit、颜色与控制版本、经验证的规格及配件 |
| Applications | 全景天幕、天窗、其他确认适用的车辆玻璃区域 |
| Technology | How It Works、PDLC、光学性能和产品技术资料 |
| Installation | 安装支持、经验证的指导、视频、常见问题 |
| For Business | Wholesale、Installer Program、Distribution；按真实供货与合作能力启用 |
| Resources | Blog、Guides、FAQs、Downloads |
| About | 品牌、Contact |

早期可以用一个核心产品详情页管理颜色及控制版本，或在确认存在独立搜索需求与足够差异化内容后再拆分产品详情页。实际销售模式确认之前，不必开发购物车、结账、账户系统。

### 4.2 URL 候选规划

| 页面族 | URL 示例 |
| --- | --- |
| 首页 | `/` |
| 产品 | `/products/`、`/products/automotive-smart-film-kit/` |
| 应用 | `/applications/`、`/applications/panoramic-roof/` |
| 技术 | `/technology/`、`/technology/how-pdlc-works/` |
| 安装支持 | `/installation/` |
| 商业合作 | `/for-business/` |
| 博客 | `/blog/`、`/blog/how-electric-window-tint-works/` |
| 指南（如需要独立主题） | `/guides/` |
| 品牌及联系 | `/about/`、`/contact/` |

这些路由是规划候选。Phase 1 只需落地第 7 节要求的基础页面。确定正式 URL 后保持永久链接稳定，URL 更改须同步映射 301（按照实际 Cloudflare 部署方式实施）、内链、canonical 和 sitemap。默认采用小写英文、连字符、统一结尾斜杠的 URL 规则，待实际托管路由配置核实。

### 4.3 SEO 种子词及内容方向

以下仅为前期语义研究的候选种子词，尚无经验证的 Google 搜索量、KD、CPC、SERP 或聚类数据。

| 意图 | 候选关键词 |
| --- | --- |
| 核心商业 | automotive smart film, smart tint for cars, electric window tint, electric window tint for cars, switchable window tint |
| 产品选购 | electric car window tint kit, remote control window tint, smart window tint for cars, adjustable window tint |
| 技术调研 | automotive PDLC film, PDLC smart film for car windows, how electric window tint works, PDLC vs SPD |
| 应用与支持 | smart film for car sunroof, panoramic roof smart film, switchable privacy film for cars, smart tint installation |
| B2B | automotive smart film supplier, smart tint wholesale, automotive smart film distributor, electric window tint wholesale |
| 购买决策 | smart tint vs traditional tint, electric window tint legality, durability, installation requirements, cost considerations |

仅在能力真实可证时布局 manufacturer、private label、OEM 等采购词。合法性文章须以目标司法辖区规则为依据，持续校验，不给全球通用的合法或安全承诺。

后续执行关键词获取 → 清洗 → SERP/意图分析 → 聚类 → 页面映射 → 主题排期。避免孤立发布互相重复的关键词页面。产品页侧重交易及采购，技术页侧重原理与证据，指导内容解决实际用户问题。

## 5. 整体技术架构

### 5.1 核心技术选型

| 模块 | 方案 |
| --- | --- |
| 网站框架 | Astro 最新兼容稳定版，实施时核查官方文档及 Node.js 要求 |
| 页面渲染 | Static / SSG |
| 开发语言 | TypeScript，推荐 Strict |
| 样式与交互 | 原生 CSS、必要的浏览器端 JavaScript，复杂组件按需引入前端框架或动画库 |
| 文章内容 | Markdown（需要交互组件时再评估 MDX） |
| 产品及站点数据 | 结构化 JSON/YAML 或 Markdown frontmatter，配合 Astro Content Collections 及 schema 验证 |
| 模板与路由 | Astro Layouts、Components、动态路由 `getStaticPaths()` |
| 构建工具 | npm，提交 lockfile；构建命令 `npm run build` |
| 版本管理 | 本地 Git，后续 GitHub 私有仓库 |
| 部署目标 | Cloudflare Workers Static Assets，后续连接 Git 触发自动构建 |
| SEO | 静态 HTML、独立 SEO 元数据、sitemap、canonical、必要结构化数据、内链检查 |
| 媒体 | 小型静态资源随站点部署；大量图片与视频未来考虑 Cloudflare R2/Stream 或其他存储 |
| 后续询盘 | 独立 Cloudflare Worker/API、服务端校验、反垃圾措施 |
| 后续管理后台 | Python/FastAPI、私有管理界面、SQLite 或 PostgreSQL（按实际规模决定） |

纯静态构建不需要 SSR 适配器，不需要公网 Node.js 应用服务、PHP、MySQL、Nginx 或 WordPress。Node.js 用于开发及构建，浏览器访问已生成的静态文件。浏览器端 JavaScript 可提供智能膜切换、颜色选择、前后对比等交互。

### 5.2 数据与发布流程

```mermaid
flowchart TD
    A[人工或 AI Agent 编辑] --> B[结构化内容文件]
    B --> C[Schema 与 SEO 校验]
    C --> D[Git 仓库]
    D --> E[Astro 静态构建]
    E --> F[dist 静态文件]
    F --> G[Cloudflare 托管]
    G --> H[海外用户访问]
```

Phase 1 在本地完成 A–F，通过本地预览服务器访问。Phase 2 启用 GitHub 与 Cloudflare。Git Push 只是源文件版本的更新，真正生成 HTML 的环节是 Astro build。推荐正式构建由 Cloudflare 构建环境执行，也支持本地构建或 GitHub Actions 构建。构建失败时应保留先前成功版本，后续通过真实部署验证这一行为。

### 5.3 目录结构建议

局部文件名可根据实际 Astro API、已有目录与开发习惯调整，保持数据、模板及路由职责分离。

```text
tscdrive/
├── public/
│   ├── images/
│   ├── fonts/
│   └── downloads/
├── src/
│   ├── components/
│   │   ├── Header.astro
│   │   ├── Footer.astro
│   │   ├── SEO.astro
│   │   ├── ProductCard.astro
│   │   └── SmartFilmDemo.astro
│   ├── layouts/
│   │   ├── BaseLayout.astro
│   │   ├── ProductLayout.astro
│   │   └── ArticleLayout.astro
│   ├── content/
│   │   ├── blog/
│   │   └── products/
│   ├── data/
│   │   ├── site.json
│   │   └── navigation.json
│   ├── pages/
│   │   ├── index.astro
│   │   ├── products/
│   │   │   ├── index.astro
│   │   │   └── [slug].astro
│   │   ├── blog/
│   │   │   ├── index.astro
│   │   │   └── [slug].astro
│   │   ├── about.astro
│   │   ├── contact.astro
│   │   └── 404.astro
│   ├── styles/
│   └── content.config.ts
├── scripts/
│   ├── validate-content.*
│   ├── check-built-site.*
│   ├── benchmark.*
│   └── seo-diff.*
├── tests/
│   └── fixtures/
├── docs/
│   ├── content-schema.md
│   └── benchmark-report.md
├── astro.config.mjs
├── package.json
├── package-lock.json
├── tsconfig.json
├── .gitignore
├── README.md
└── AGENTS.md
```

`node_modules/`、`dist/`、`.astro/`、临时测试生成物、真实密钥及私有环境变量不进入 Git。实际项目使用 `.gitignore`，已有规则应保留。未来可以新增 Cloudflare 配置和部署文档。

## 6. 内容数据与管理后台的预留设计

### 6.1 数据管理基本原则

- 页面模板负责展示，Markdown 和结构化数据负责内容本身。一个内容条目对应一个稳定 ID 和 URL。
- 内容 schema 必须可校验、可文档化。未来后台按同一数据契约导出文件，无需重写前端模板。
- 第一阶段 Git 中的内容文件作为内容事实来源。将来引入数据库时要明确唯一编辑来源、导出方向和冲突处理，不允许数据库和 Git 同时作为互不协调的独立主数据源。
- 正式内容、草稿和测试数据隔离。测试记录禁止进入正式发布产物。
- 技术资料中的未知参数允许缺失，不得以虚构默认值填补。

### 6.2 建议文章数据模型

以下示例是测试数据，实际字段类型、必填项与默认值由执行 Agent 定义并在 `docs/content-schema.md` 写明。日期示例为固定测试日期。

```yaml
---
id: TEST-A-0001
slug: test-how-electric-window-tint-works
title: "[TEST] How Does Electric Window Tint Work?"
description: "Technical fixture for local Astro build validation."
category: technology
language: en
status: test
publishedAt: null
updatedAt: null
cover: null
author: null
canonical: null
indexable: false
---

This is local test content. It is not a published product claim.
```

正式内容建议至少保存 `id`、`slug`、`title`、`description`、正文、`language`、`status`、`publishedAt`，并支持 `updatedAt`、`category`、`author`、`cover`、`canonical`、`indexable`。可使用 `sources`、`relatedIds`、`reviewedAt` 等扩展字段。状态示例为 `draft`、`published`、`test`、`archived`，命名由实现统一定义。

### 6.3 建议产品数据模型

```yaml
---
id: TEST-P-0001
slug: test-automotive-smart-film-kit
title: "[TEST] Automotive Smart Film Kit"
description: "Demonstration product record for local testing."
status: test
language: en
indexable: false
publishedAt: null
updatedAt: null
images: []
variants:
  - id: TEST-P-0001-W-R
    color: White
    control: Remote Control
    sku: null
    price: null
    currency: null
specifications: []
applications: []
evidence: []
---

Local product layout fixture only.
```

正式产品 record 可增加 SKU、经核验的产品规格、包装清单、型号适配、媒体、说明文件、FAQ、价格（若确有公开报价）、询盘 CTA 和证据链接。数据模型应允许多种产品与多个 variant。批发及零售价格可分离，具体销售策略未决定前不启用交易价格展示。仅在具有适用数据并符合规范时添加 Product/Offer 等结构化数据。

### 6.4 管理后台需求（未来阶段）

| 功能模块 | 长期能力 |
| --- | --- |
| 内容管理 | 产品、文章、页面、分类、作者、媒体、下载资料 |
| SEO 管理 | Title、Description、slug、canonical、索引策略、重定向、内链、sitemap |
| 内容流程 | 草稿、编辑、顾问审查、人工或已授权自动审核、定时及批量发布 |
| 多 Agent | 支持 Gemini 写作、GPT 顾问、Codex 执行，以及现有 QA 工作流 |
| 发布管理 | 生成/更新 Markdown 与 JSON、Git 提交、预览、发布、回滚、失败重试 |
| 管理与审计 | 权限、修改历史、任务状态、内容证据、操作审计 |
| 多站点 | 不同站点独立品牌配置、内容、仓库与发布目标，管理后台集中运营 |

建议后台采用 Python/FastAPI，数据库初期按需求选择 SQLite，规模扩大后可考虑 PostgreSQL。后台可经 Tailscale 或内网访问，不直接向公共互联网暴露管理接口。该后台的故障不能影响已发布静态站点的正常访问。Phase 1 无需实现数据库、后台框架、用户登录、API 或任务调度系统。

## 7. Phase 1 本地技术验证（现在执行）

### 7.1 环境检查与初始化

1. 确认当前 OS、工作目录、已有文件、Git 仓库状态、Node.js、npm、Git 版本及可用网络。
2. 根据实施当天 Astro 官方安装文档检查 Node.js 活跃 LTS 版本与 Astro 兼容性。优先复用已有兼容环境，若缺依赖则在授权范围内安装或使用可重复的局部方案。
3. 用户通常在 Windows 本地通过 Codex Desktop/CLI 操作。参考路径为 `D:\Websites\tscdrive`，实际按用户当前打开的项目目录执行，不假定 D 盘或该目录一定存在。
4. 空项目可使用 `npm create astro@latest tscdrive` 创建 Minimal 模板，安装依赖，采用 TypeScript Strict。若在现有项目根目录初始化，避免重复嵌套 `tscdrive/`。已有项目按实际情况进行兼容调整。
5. 初始化或复用本地 Git 仓库，确保依赖版本可复现。保留用户原有配置及未提交修改。
6. 设置静态输出，配置集中维护站点信息。正式拟用域名作为配置项，开发及预览不需要域名解析。

核心命令示意：

```bash
node --version
npm --version
git --version
npm install
npm run dev
npm run build
npm run preview
```

如采用已存在的 `package-lock.json` 进行干净安装，优先 `npm ci`。本地使用默认 `http://localhost:4321/`，以实际终端输出端口为准。开发服务应绑定本机，除非用户明确要求局域网访问。

### 7.2 实现基础页面与公共组件

| 页面 | URL | 本阶段要求 |
| --- | --- | --- |
| 首页 | `/` | 品牌文字标识、基础导航、核心业务占位、智能膜切换示意、页脚 |
| 产品列表页 | `/products/` | 读取产品数据动态生成卡片和详情链接 |
| 产品详情页 | `/products/[slug]/` | 公共模板、Markdown 或结构化字段、颜色/控制版本示例 |
| Blog 列表页 | `/blog/` | 自动读取文章列表，稳定排序，展示标题等基本信息 |
| Blog 详情页 | `/blog/[slug]/` | 统一文章模板、H1、正文、元数据、面包屑（若适用） |
| About | `/about/` | TSCDRIVE 基础业务定位（明确测试站） |
| Contact | `/contact/` | 预留询盘区域或本地表单演示，无真实提交、无伪造成功反馈 |
| 404 | `/404.html` 或框架约定路由 | 验证自定义错误页及部署后的预期行为，具体 URL 按 Astro 输出验证 |

实现公共 Header、Footer、SEO、产品卡片、文章布局及品牌样式。基础响应式设计需在桌面和手机宽度下正常浏览。智能膜交互只需一个轻量可操作的相对透明/雾化演示，清楚标记为技术概念示意；不宣传尚未经测试的真实产品效果。

初始测试数据：创建 **3 条产品测试记录和 10 篇文章测试记录**，验证自动生成详情 URL。3 条产品记录仅用于模板测试，可用三种颜色作为不同记录或其他合理 fixture。正式销售产品最终采用一个父产品 + variants 或独立页面的选择仍由真实业务/SEO 决定。所有测试页面显著标记 TEST，避免与真实商业内容混淆。

### 7.3 Astro 内容生成机制

- 使用 Astro Content Collections 或当前版本兼容的官方内容加载、schema 校验 API。
- 使用 `getStaticPaths()` 根据内容条目生成产品和文章的静态详情路由。
- 确保新增一个合规 Markdown 文件即可生成相应页面，不需要手动新增详情 `.astro` 文件。
- 验证更改共享 Layout 后可以更新全站使用该模板的页面。
- 验证删除和归档测试记录不会保留过期静态页，测试与正式发布的筛选条件清晰。

### 7.4 SEO 技术要求

| 要求 | 实施及验证标准 |
| --- | --- |
| HTML | 标题、正文、导航与关键链接在构建后的 HTML 可读取，核心内容不依赖客户端 JS |
| Title / Description | 由页面与内容元数据生成，正式页面有独立描述，缺失数据有明确校验 |
| H1 | 主内容使用恰当的唯一主标题，合理的 H2/H3 层级 |
| Canonical | 生产站点 URL 由站点配置和永久链接计算，避免意外指向 localhost；本地测试可省略或使用明确预设以验证逻辑 |
| URL | 稳定、唯一、无重复 slug，遵循统一尾斜杠策略 |
| Sitemap | 自动生成，正式 sitemap 仅包含发布状态、可索引的有效 canonical URL |
| `lastmod` | 只反映有意义的内容/页面更新，不把构建时间写到全站；没有可靠日期时省略 |
| 结构化数据 | 仅使用页面可证实字段；正式文章可使用 Article 等适当类型 |
| 索引控制 | 本地测试与预览页面应有清晰 noindex 策略，正式构建要检查不存在误设 noindex 的已发布页 |
| 内链与资源 | 有效、优先站点根相对路径、不指向虚构页面；检查构建产物链接及缺失资源 |
| 404 与重定向 | 本地构建检查 404 产物，正式部署另验证 HTTP 状态和重定向策略 |

**特别注意**：不要将 `robots.txt` 的 `Disallow` 作为唯一 noindex 机制。测试内容与生产内容必须在路由和数据过滤层分离，正式部署前校验 robots.txt、canonical、sitemap、索引标签及 HTTP header，避免误封全站。不得把测试页面或测试 sitemap 推送到公开搜索引擎。

Google SEO 关注实际页面内容和索引信号。Astro 重新生成 1,000 个原页面，即使其中仅新增 5 篇，也不意味着内容发生 1,000 次实质更新。需要避免构建引入大量无意的 Title、canonical、日期、URL 和索引状态变化。文章的 `publishedAt` 保持首次发布记录，`updatedAt` 仅在实质性修改时更新，模板或全局重要内容的实质变化另按实际更新情况处理。不得人为刷新日期制造新鲜度信号。

### 7.5 1000 页本地压力测试

用户关心大规模内容站的构建速度及全量构建成本，因此本阶段需实际验证 1,000 篇文章量级，而非仅说明理论可行。

1. 开发确定性的 fixture 生成脚本，可一键生成和清理 N 篇测试 Markdown 内容。默认 fixture 存放于独立测试目录或明确的隔离模式中，不污染正式内容库，不自动覆盖用户数据。
2. 用与上线计划近似的文章模板、结构、文本长度进行测试，可使用程序生成的合成文本，不调用 AI 生产千篇业务文章。
3. 依次测试 10、100、500、1,000 篇文章规模，记录实际生成 HTML 的页面数量，区分文章数量与全站页面总数。
4. 在相同环境和配置下测量首次/重复构建时间（如能合理区分冷、热构建），统计 `dist/` 文件数量、总大小、最大单文件、可获取的峰值内存及 CPU/机器信息。
5. 在 1,000 篇基础上新增 5 篇，重新构建并对比新增 URL、SEO 元数据、内容变化，验证未修改文章的真实内容与修改日期保持稳定。再验证修改一篇、删除一篇的预期结果。
6. 仅把 benchmark 视为本机、该机器及该模板的实测值。不得推断 Cloudflare 构建一定同样耗时，不得声称平台当前额度、文件限制或部署耗时未核实。
7. 完成测试后清理或隔离批量 fixture，确保普通开发预览恢复到小型测试站。记录复现命令。

建议输出表格：

| 场景 | 文章数 | 全站 HTML 数 | 构建耗时 | 静态文件数 | dist 体积 | 峰值内存 | 备注 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| 初始 | 10 | 实测 | 实测 | 实测 | 实测 | 实测/不可得 | 记录运行环境 |
| 扩展 | 100 | 实测 | 实测 | 实测 | 实测 | 实测/不可得 | 记录运行环境 |
| 扩展 | 500 | 实测 | 实测 | 实测 | 实测 | 实测/不可得 | 记录运行环境 |
| 大规模 | 1000 | 实测 | 实测 | 实测 | 实测 | 实测/不可得 | 记录运行环境 |
| 新增 | 1005 | 实测 | 实测 | 实测 | 实测 | 实测/不可得 | 5 篇新增验证 |

图片压缩、多尺寸图生成、远程数据抓取、站内搜索索引等会影响实际构建时间和文件数量。暂时不要把远程 API 或 AI 调用加入 build。真实媒体加入后需要重新评估性能。

### 7.6 自动化检查和差异报告

Phase 1 实现实用的轻量检查脚本，优先利用现有依赖，避免过度工程化。最低要求：

- schema/必填字段/ID 及 slug 唯一性校验。
- HTML 页面数、资源文件数与目录体积统计。
- 输出页面的 title、description、H1、canonical、robots、日期与 sitemap 检查。
- 内链、锚点和关键静态资源完整性检查，可合理区分外部 URL、片段与动态链接。
- 比较前后构建产物，报告新增、删除、关键内容或 SEO 字段变化；区分正常全站模板变化与意外更新。可用标准化页面记录或 hash，避免因构建生成的资源散列名称或时间戳导致误报。
- 功能完整性检查：正常页面可访问，产品和文章详情由数据生成，交互示意可切换，测试表单不会向外部发送数据。
- 正式发布模式使用与测试模式分离的构建策略，验证 test/draft 不进入正式输出和 sitemap；若真实发布内容为空，应如实说明并使用小范围临时合规 fixture 验证过滤逻辑，完成后清理。

脚本不必严格按第 5.3 节的名字拆分，保证可通过明确命令重复运行并产生真实报告。

### 7.7 Phase 1 验收与交付

| 验收项 | 可验证结果 |
| --- | --- |
| 本地环境 | 记录系统、Node.js、npm、Astro 及 Git 版本，依赖安装可复现 |
| 开发模式 | `npm run dev` 可启动，浏览器能访问实际本地地址 |
| 基础站点 | 首页、产品列表/详情、Blog 列表/详情、About、Contact、404 可检查 |
| 数据驱动 | 创造一个新 Markdown 记录，无需手工建页面即可自动增加 URL |
| 静态构建 | `npm run build` 成功，生成 `dist/`，核心页面有完整静态 HTML |
| 正式预览 | `npm run preview` 可访问刚构建的产物，与预期内容一致 |
| 大规模测试 | 1,000 篇及新增 5 篇的构建结果和实际耗时已记录 |
| SEO & QA | 基础校验、差异检测及测试内容隔离已通过；未能自动验证事项明确列出 |
| 文件与文档 | README、AGENTS.md、内容 schema、benchmark/QA 报告、依赖 lockfile 完整 |
| 安全与范围 | 未启动后台、未进行公开部署、未推送未授权 Git 远端、未误覆盖原项目 |

完成后向用户报告：

- 项目绝对路径、本地预览网址、当前运行服务及其端口。
- Astro/Node.js 版本、实际完成内容、主要文件及常用命令。
- 本地构建和性能数据、QA 结果、任何未验证或存在限制的项目。
- 实际 Git 状态和清理后的测试数据状态。
- 下一阶段所需的真实业务资料与需要用户决定的事项。

如能访问用户本地环境，可在完成后保留一个明确的本地开发服务，方便用户立即预览。若执行环境无法将端口暴露给该用户的电脑，应说明真实环境与可复现启动方式。不得把仅在其他容器运行的服务描述为用户 Windows 电脑上可访问。

---

## 8. Phase 2 正式网站与 Cloudflare 部署（后续）

### 8.1 正式站建设

- 收集真实 Logo、产品图、视频、规格、安装与售后资料。完成产品样品验证和目标市场研究。
- 根据 Phase Glass 的品牌展示方式进行原创汽车科技网站设计，完善响应式布局、实际产品状态切换、同机位图片/视频对比。
- 结合最终商业模式决定产品页 SKU、询盘方式、安装商合作入口、可否在线支付与价格展示。尽量复用已验证模板。
- 建立正式站点产品、应用、技术、支持及商业信息页，完成独有内容与来源记录。
- 增加 SEO 关键词聚类及内容生产流程，接入 GA4、Google Search Console 或用户选定统计工具。
- 联系方式、公司名称、隐私政策、条款、质保和退换货政策必须基于真实主体和业务规则。询盘功能使用真实受控 API 或第三方服务，包含服务端校验、限速、反垃圾及隐私处理，不能在纯静态 HTML 中暴露服务端密钥。

### 8.2 GitHub 与 Cloudflare

推荐将源代码、模板、内容、必要静态资源和 lockfile 放入 GitHub 私有仓库。Cloudflare 托管已经生成的 `dist/` 静态资源，并可使用 Workers Builds 连接 GitHub 自动构建。Phase 1 无需创建远程仓库、配置真实账号或上传站点。

正式发布时的参考构建设置（届时核对 Cloudflare 与 Astro 的最新官方文档和账号支持情况）：

| 配置 | 建议 |
| --- | --- |
| Source | GitHub 私有仓库 |
| Production branch | `main` 或项目正式分支 |
| Build command | `npm run build`（依赖安装按 Cloudflare 构建平台实际机制配置） |
| Deploy command | `npx wrangler deploy`（建议锁定 Wrangler 兼容版本） |
| Assets directory | `./dist` |
| Hosting | Cloudflare Workers Static Assets |
| Custom domain | 用户确认拥有并接入 DNS 后绑定 `tscdrive.com`，统一 www 与非 www 主站策略 |
| Preview | 非正式分支/版本预览，设置访问与索引保护 |

必要时参考的 Wrangler 静态资源配置思路如下，实施时根据当前 schema、实际 URL 策略和账号确认字段：

```jsonc
{
  "name": "tscdrive",
  "compatibility_date": "YYYY-MM-DD",
  "assets": {
    "directory": "./dist",
    "not_found_handling": "404-page"
  }
}
```

`compatibility_date` 为届时按实际支持的日期填写的占位符，上述配置不能原样部署。需要验证 HTML 路由与结尾斜杠行为、404 HTTP 状态、缓存头、重定向、HTTPS、自定义域名、预览站索引控制及旧版回滚。

正式部署前核实 Workers Static Assets 与 Builds 的可用性、额度、文件总数/大小、单次构建时限、费用及视频播放等当前限制。先用真实站点构建结果评估资源数量和支出。必要时把大视频及海量媒资独立存放，不盲目将视频塞进静态资源目录。

### 8.3 自动化发布与 SEO 质量控制

1. Agent 产出内容文件和需要的媒体，写入草稿或隔离分支。
2. 并行 Agent 使用各自工作分支或工作树，防止 ID/slug 冲突和同时覆盖内容。
3. 自动化 schema、技术 SEO、事实核查以及现有 Gemini 主写、GPT 顾问工作流按实际需求执行。
4. 生成预览，检查真实页面和变化报告。
5. 用户或已授权发布流程将已审核内容合并到正式分支，触发 Cloudflare 构建及部署。
6. 部署后检查新 URL 是否为 HTTP 200、canonical/索引状态、sitemap/robots.txt、关键资源及旧 URL 是否正常；保留回滚依据。

建议批量合并内容，例如每天 1–3 个发布批次或每次 5–10 篇已审内容，根据生产速度及构建实测调整。没有每日固定发布数量的 Google SEO 安全阈值。文章质量、信息增益、主题覆盖和搜索意图优先，避免大量重复、低价值、仅用于操纵排名的内容。发布批次是运营优化，不是为了人为制造索引或更新时间信号。

## 9. Phase 3 私有管理后台（后续）

Phase 1 和 Phase 2 的数据及发布流程稳定后，再根据用户实际频繁操作的场景开发后台。

建议架构：

```mermaid
flowchart TD
    A[人工编辑] --> C[私有管理后台]
    B[AI Agent] --> C
    C --> D[内容数据与审核记录]
    D --> E[导出版本化内容]
    E --> F[GitHub 仓库]
    F --> G[Cloudflare Builds]
    G --> H[独立网站]
```

先实现内容 CRUD、草稿、预览、发布、回滚等必要能力，再考虑统一素材库、用户权限、多站点和 Agent 管理。私有后台通过稳定的数据契约输出 Astro 可读取的文件。保持发布后的站点独立于后台运行。

电商订单、支付、库存及用户账户属于单独的动态业务系统，是否开发由最终商业模式决定。不能因未来可能需要而提前引入完整电商后台。

## 10. Phase 4 AI Agent 与多站点内容平台（长期）

- 统一管理关键词库、页面映射、选题、事实知识库和内容资产。
- 复用 Gemini 大纲/主写、GPT 顾问、自动校验及 Codex 执行的现有流程，保留证据与修改记录。
- 内容 schema 在多个网站间复用，品牌、导航、产品模型与站点配置可独立扩展。
- 支持并行生产、任务分配、审核队列、批量发布、异常告警、自定义计划、回滚。
- 在 TSCDRIVE 成功运营后，评估其他已有站点迁移的成本和 SEO 风险。旧站迁移须另立计划，保持 URL、重定向、索引及流量连续性。本项目不授权修改现有 LDK 或 YTOCAM 网站。

## 11. 实施优先级与未确认事项

| 优先级 | 事项 | 说明 |
| --- | --- | --- |
| P0 | Phase 1 本地 Astro 验证 | 现在直接实施，包含 1,000 页实测与 SEO 校验 |
| P0（正式上线前） | 产品拿样、实测、资料和应用法规 | 与技术验证可独立推进，不阻塞本地 fixture 开发 |
| P1 | 正式业务模式、目标市场、品牌素材与产品分类 | 用户确认后做正式页面和实际询盘/交易功能 |
| P1 | 竞品、关键词与商业调研 | 获取真实数据、验证页面规划，不凭空确定规模与售价 |
| P1 | 域名、GitHub、Cloudflare | 确认用户域名归属和账号，正式上线授权后连接 |
| P2 | 私有 CMS | 等前端及数据发布路径稳定，再根据运营需求实现 |
| P3 | AI Agent 多站点运营平台 | 随业务实际需求扩展 |

现有业务决策及技术建议的边界：

- 已明确：TSCDRIVE 汽车智能膜方向，Astro 静态站点，先本地测试，长期考虑 Cloudflare 托管及管理后台。
- 本文建议：GitHub 作为版本管理源，Cloudflare 执行正式构建，初期无需传统服务器及 CMS，按统一内容数据结构管理，预留后台接入，采用英文汽车科技风格。
- 待确认：域名与商标状态、Logo 原文件、产品检测数据、实际适配、定价、零售/批发比例、地区及营销预算、公开联系方式、正式上线时间以及具体管理后台功能。

## 12. 实现时优先参考的官方文档

以下链接供执行 Agent 核对当前版本、功能、配置和平台限制：

- Astro 安装：https://docs.astro.build/en/install-and-setup/
- Astro 开发与构建：https://docs.astro.build/en/develop-and-build/
- Astro Content Collections：https://docs.astro.build/en/guides/content-collections/
- Astro 路由：https://docs.astro.build/en/guides/routing/
- Node.js：https://nodejs.org/en/download
- Cloudflare Workers Static Assets：https://developers.cloudflare.com/workers/static-assets/
- Cloudflare Workers Builds：https://developers.cloudflare.com/workers/ci-cd/builds/
- Cloudflare 构建配置：https://developers.cloudflare.com/workers/ci-cd/builds/configuration/
- Google Sitemap：https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- Google canonical：https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
- Google Spam Policies：https://developers.google.com/search/docs/essentials/spam-policies

业务与技术资料仍需在使用时核验。本文件记录的是项目要求与讨论形成的实施方向，未声称已完成部署、测试、产品验证或市场数据调研。

---

## 13. 交给执行 Agent 的任务摘要

**现在开始 Phase 1。** 先检查工作区并制定简短执行清单，然后完成 Astro 项目初始化、公共模板、基础页面、内容 schema 和本地测试数据。实际运行开发服务、静态构建与预览，运行 1,000 篇文章及新增 5 篇的 benchmark，验证数据生成、SEO 差异及测试内容隔离，补齐所需脚本及项目文档，并给出可验证的完成报告。遇到环境或依赖问题先诊断并选择可行的兼容方案，无法验证的项目写明具体原因。不要提前实现 CMS、真实支付或公网部署。Phase 1 的本地技术验证结果将作为下一阶段正式网站开发的基础。
