# TSCDRIVE 6 套页面模板实施标准文档（SEO / GEO / UX 一体化规范）

| 项目 | 说明 |
| --- | --- |
| 文档版本 | **v0.9（草案 · 待 6 个标杆页实测校准后升级为 v1.0 定稿）** |
| 创建日期 | 2026-12-20 |
| 唯一权威规划源 | `TSCDRIVE_SEO_Execution_Plan_Optimized_20261219.xlsx`（站内摘要见 `docs/SITE_ARCHITECTURE_AND_SEO.md`） |
| 视觉路线 | 路线 B — Phase Glass 明暗交替工程风 + `smartfilm.com` 富媒体实拍节奏 |
| 执行闭环 | **起草 v0.9 标准 → 6 套模板各落 1 个标杆页 → 实机巡检与调优 → 反向修正定稿 v1.0 → 其余 18 Hub 与 Batch 3 批量复刻** |

---

## 0. 文档目的与设计哲学

本标准用于解决独立站建站中最核心的三方矛盾：
- **用户（UX）**：偏爱实拍视频、高清图片、交互切换与快速筛选，反感密密麻麻的大段纯文字。
- **搜索引擎（SEO）**：要求页面围绕独享关键词具备足够语义厚度、清晰内链与差异化**信息增益（Information Gain）**，拒绝薄页（Thin Content）。
- **生成式引擎（GEO — Google AI Overviews / ChatGPT / Perplexity）**：要求页面能被机器快速抽取**明确问答（Answer-First）**、清晰实体属性、**可验证事实证据链（Evidence Chain）**与合法 JSON-LD Schema。

### 核心解法：视觉先行 + 文本双轨 + 渐进式披露（Progressive Disclosure）

1. **视觉与文本同轨**：每个核心视频/图片旁或下方配 1 句结论标题 + 2–3 条结构化事实要点 + 规范 `alt` / `VideoObject` 元数据，确保关键信息不“锁死”在画面里。
2. **结构化干货替代文字墙**：用对比矩阵、双态参数表、装箱清单、分步卡片、红绿灯合规图与 **SSR 直出的原生 HTML `<details>` 折叠深度问答** 承载信息增益——用户视觉上清爽克制，爬虫在 DOM 中可 100% 读取完整语义。
3. **四步 GEO 证据链**：核心主张严格遵循 `Claim（明确结论）→ Proof（实拍/实物测量依据）→ Boundary（未测项与法规前提）→ Schema（JSON-LD 机读映射）`。

---

## 1. 全局红线与事实单一数据源（不可突破底线）

所有页面、文案、图表与结构化数据均须严格遵守 `AGENTS.md` §1 红线。

### 1.1 现阶段可公开的已核实事实库（Verified Baseline）

> 来源：`product-assets/ALL_PRODUCTS_DETAIL.md`、`product-assets/CLEAN_MEDIA_MAP.md` 与 `src/content/products/*.md`。

| 事实维度 | 已核实内容（可写入正文与 Schema） | 备注 / 纠偏说明 |
| --- | --- | --- |
| 核心技术形态 | 后装汽车电控 PDLC 智能调光膜（通电透明 Clear，断电雾化 Frosted） | 不可与原厂夹层 SPD 玻璃混为一谈 |
| 膜材实拍厚度 | `0.45 mm`（干贴自粘 5 层结构：`PET / ITO / PDLC / ITO / PET`） | 源自实拍平铺图与结构资料 |
| 三款标准套装 | ① `MODEL-D` 独立分控套装（2/4 门，每窗独立控制盒 + 10 键遥控）<br>② 集中同步套装（2/4 门，1 拖 4 主控盒 + 3 键遥控）<br>③ 大尺寸后挡风/天幕版（单片 `75 × 150 cm` + 单区主控盒 + 3 键遥控） | 独立分控与集中同步仅保留 2/4 门 SKU，不与大尺寸版重叠 |
| 纠偏后片材尺寸 | 侧窗单片：`50 × 100 cm`（`19.69 × 39.37 in`）<br>大尺寸单片：`75 × 150 cm`（`29.53 × 59.06 in`） | 主动纠偏上游原图 `100cm/19.69inch` 印刷错误，作为高价值信息增益呈现 |
| 供电架构 | 车载 `DC 12V` 输入（标称 `DC 10V–18V`）→ 驱动器输出 `AC 60V` | 必须强调绝缘、电极保护与走线安全 |
| 干贴施工红线 | **纯干贴（Dry-Fit Only），严禁喷肥皂水**；建议施工温度 `10°C–35°C`；边缘预留 `2–3 mm` 缝隙并使用中性硅胶（neutral-cure silicone）封边 | 源自英文原厂安装手册与技师避坑清单 |
| 遥控器电池与空运 | 遥控器使用 `CR2032` 3V 纽扣电池；**国际空运默认不含电池发货**，需买家当地自配 | 消除收货后“遥控没反应”的典型售后争议 |
| 三种膜材色系 | `White`（白）、`Light Black`（浅黑/灰）、`Deep Black`（深黑） | 全站统一此英文命名，不混写 Grey / Dark Black 导致实体割裂 |

### 1.2 必须标明 `Pending measurement`（未实测）的参数清单

以下参数在取得物理样品与实验室/仪器实测报告前，**严禁填入任何具体数值**（包括速卖通原页宣称的 VLT 84%/35%/5%、UVR 99.9%、IRR 99%、7 档调光等）：
- Visible Light Transmission (VLT)（通电/断电分色实测值）
- Haze（雾度：通电/断电及不同视角）
- UV Rejection / IR Rejection / TSER（隔热与紫外线阻隔）
- Operating Temperature Range / Switching Lifespan / Power Draw（`W/m²`）
- 公开零售/批发固定价格、MOQ、交期、质保年限、车载认证、具体车型 100% 免裁适配承诺

### 1.3 禁词与合规替换表

| 严禁出现（踩红线） | 标准合规替换表达 |
| --- | --- |
| `No impact on normal driving` / `Safe for front windshield` | `Prioritize fixed panoramic roofs, van partitions, and rear glazing; verify local VLT and visibility codes before applying to any driver-vision glass.` |
| `100% street legal worldwide` | `Automotive tint laws vary by state and country; always verify local jurisdiction rules before installation.` |
| `Direct factory` / `OEM manufacturer` / `ISO certified` | `Automotive smart film supplier providing standardized aftermarket PDLC kits and technical documentation.`（`/for-business/oem-custom-supply/` 保持 Gated 锁定） |
| `99% heat rejection` / `84% VLT guaranteed` | `Optical VLT, haze, and solar rejection values are marked Pending Measurement until controlled meter testing is published.` |

---

## 2. 全站通用设计、性能、SEO 与 GEO 技术底座标准

### 2.1 视觉系统与明暗交替节拍（路线 B）

复用 `src/styles/global.css` 已有 Design Tokens，并约束区块交替规则：
- **表面色系**：`--bg-dark` (`#0d1016`)、`--bg-dark-2` (`#141923`)、`--bg-paper` (`#f5f4f0`)、`--bg-white` (`#ffffff`)；品牌强调色 `--accent` (`#2189f5`)；合规提示框 `--warn-bg` (`#fff8e6`) / `--warn-border` (`#f0c36d`)。
- **明暗交替规则**：严禁连续 3 个 section 使用同一种背景色。标准节奏为 `Dark Hero → Paper（Answer Capsule / 概览）→ White（核心图文/交互/矩阵）→ Paper（工程边界 / FAQ）→ Dark（上下文转化 CTA）`；长页面可在中部插入 1 段 `Dark` 视频/实拍对比带制造视觉呼吸感。
- **段落阅读红线**：除表格与列表外，任何连续散文段落不得超过 **3 行（约 45–60 英文词）**；超过则拆分为卡片、编号步骤、对照表或 `<details>` 折叠项。

### 2.2 媒体资产与 Core Web Vitals 性能预算

| 指标 / 规则 | 硬性标准 |
| --- | --- |
| 首屏 Hero 媒体 | 仅允许 1 个首屏视频或大图；Hero 视频必须配置静态 `poster` 图、`muted playsinline preload="metadata"`，文件大小目标 `≤ 3.0 MB`；移动端确保 LCP `≤ 2.5s`。 |
| 非首屏视频 | 禁止同时并发自动播放超过 2 个视频；非首屏实拍视频默认 `preload="none"` + `poster` + `controls`，可选视口进入后再播放；全站响应 `prefers-reduced-motion: reduce`。 |
| 图片规范 | 首屏主图外一律 `loading="lazy" decoding="async"`；每张有信息意义的图必须写**具体英文 `alt`**（描述主体 + 颜色 + 状态，如 `Light Black PDLC smart film powered clear vs frosted on rear cabin glass`），装饰背景图用 `alt=""`。 |
| 水印红线 | 仅允许引用 `public/images/demo-v2/`、`public/videos/demo-v2/` 及经核验的无水印目录（`product-assets/clean-media/`、`视频/01-直接可用-*`），严禁出现原厂/店铺水印或未纠偏的错误尺寸图。 |

### 2.3 SEO 技术标准（每页强制核查）

1. **Title**：`45–60` 字符，前置独享主攻词，结尾统一 `| TSCDRIVE`；禁止两页使用相同或近义 Title。
2. **Meta Description**：`125–155` 字符，包含主攻词 + 核心实体事实（如 0.45mm / dry-fit / 3 tones）+ 清晰行动价值。
3. **标题层级**：每页**严格 1 个 `<h1>`**（与主攻词语义对齐）；`<h2>` / `<h3>` 不跳级，核心副词自然分布于 `<h2>`、表格列头与 FAQ 问题中，绝不生硬堆砌。
4. **Canonical 与 URL**：小写英文、连字符、统一结尾斜杠 `/`；生产模式 canonical 指向 `https://tscdrive.com/...`，测试模式全站 `noindex, nofollow` 且 `sitemap.xml` 为 0 URL。
5. **社交预览图（补齐现网缺口）**：每页必须向 `SEO.astro` 传入 `ogImage`（优先用本页最具代表性的实拍图，缺省回退全站默认品牌图）与 `ogImageAlt`，输出 `og:image` 与 `twitter:card="summary_large_image"`。
6. **内链闭环**：每个 L2 页面必须包含至少 **1 个上游父 Hub 链接（含面包屑）+ 2 个横向/下游相关页链接 + 1 个转化页链接**，使用描述性英文锚文本（避免全部写成 `Learn more` 或 `Open guide`）。

### 2.4 GEO 四件套标准（每页强制配备）

1. **Answer Capsule（首屏下直给结论块）**：
   - 位置：紧跟 Hero 的第一可见内容块（DOM 靠前，无折叠隐藏）。
   - 写法：**40–60 英文词**的独立完整段落，首句直接给出主语 + 动词 + 核心结论（可直接被 AI 整段摘录而不失上下文）；附带 2–3 个微标签（如 `Scope`、`Verified Specs`、`Updated: 2026-12-20`）。
2. **结构化数据表 / 矩阵（HTML `<table>` 或 `<dl>`）**：
   - 每页至少 1 个语义规范的标准 `<table>`（带 `<thead>`、`<th>`、`<tbody>`），用于表达型号差异、参数核实状态、成本构成、技术对比或施工排障。
3. **双态事实与边界声明（Trust & Boundary Box）**：
   - 明确区分“已实测/已核验事实”与“待测参数 / 地区法规前提”，绝不留模糊地带。
4. **JSON-LD `@graph` 结构化数据**：
   - 按模板类型自动注入合法的 Schema.org `@graph`（详见第 4 章各模板定义），并保证 JSON-LD 里的每个字段都能在页面可见内容中找到对应依据（禁止隐藏式 Schema 垃圾数据）。
   - 全站新增静态 `/llms.txt`（生产模式可读，测试模式仅作本地预览），列出品牌实体定义、3 款产品事实边界与 24 个 Active Hub 索引。

### 2.5 上下文感知转化标准（`/contact/` 参数契约）

改造 `src/pages/contact.astro` 接收并预填以下 URL Query 参数，消除跨页跳转后的填写摩擦：

| 参数名 | 允许值示例 | 页面表单自动预填效果 |
| --- | --- | --- |
| `intent` | `sample-kit` / `installer` / `wholesale` / `distributor` / `technical` / `quote` | 自动勾选询盘类型并展示对应提示清单 |
| `kit` | `independent-control-kit` / `synchronous-control-kit` / `large-format-rear-roof-kit` / `multi-kit` | 自动填入意向产品套装 |
| `tone` | `white` / `light-black` / `deep-black` / `all-3-tones` | 自动填入意向色系 |
| `doors` | `2-door` / `4-door` / `single-sheet` | 自动填入配置规模 |
| `source` | 来源路径（如 `/for-business/installer-program/`） | 记录在只读上下文提示区，方便后续 Worker 线索归因 |

---

## 3. 全站 24 个 Active Hub 模板归属与第一批 6 个标杆页总表

> 严守权威规划表：`/for-business/oem-custom-supply/` 保持 **Gated Locked**，不归入任何生产模板，禁止生成页面或进入 `sitemap.xml`。

| 模板编号 | 模板名称 | 归属页面（共 24 Active Hub + 博客详情） | 第一批标杆试验页（6 选 1 先行验证） | 标杆页独享主攻词（月搜） |
| --- | --- | --- | --- | --- |
| **A1** | 品牌旗舰首页 | `/` | **`/`** | `smart tint for cars`（13,860） |
| **A2** | 产品选型与详情页 | `/products/`、`/products/independent-control-kit/`、`/products/synchronous-control-kit/`、`/products/large-format-rear-roof-kit/` | **`/products/independent-control-kit/`** | `remote control window tint`（2,620） |
| **A3** | B 端商业合作页 | `/for-business/`、`/for-business/wholesale/`、`/for-business/installer-program/`、`/for-business/distributors/` | **`/for-business/installer-program/`** | `smart tint installers`（880） |
| **A4** | 场景解决方案页 | `/applications/`、`/applications/sunroof-panoramic-roof/`、`/applications/rear-side-privacy-windows/`、`/applications/rv-van-commercial-vehicles/` | **`/applications/sunroof-panoramic-roof/`** | `smart film for car sunroof`（20，最优先合规场景） |
| **A5** | 技术与施工权威页 | `/technology/`、`/technology/how-pdlc-smart-film-works/`、`/technology/colors-vlt-black-grey-white/`、`/technology/pdlc-vs-spd-smart-glass/`、`/installation/` | **`/installation/`** | `smart tint installation`（690） |
| **A6** | 博客 Hybrid 专题页 + 文章页 | `/blog/`、`/blog/b2b-business/`、`/blog/installation-wiring/`、`/blog/technology-comparisons/`、`/blog/cost-buying-guides/`、`/blog/legality-vehicle-fitment/` + `/blog/[slug]/` | **`/blog/cost-buying-guides/`** | `smart tint cost`（2,530） |

*(辅助功能页 `/about/` 与 `/contact/` 沿用路线 B 公共底座，不单列为第 7 套模板。)*

---

## 4. 6 套页面模板详细实施标准（v0.9 草案）

---

### 模板 A1：品牌旗舰首页（Brand Flagship Home）

- **适用路由**：`/`（同时作为标杆页 1）
- **权威主攻词 / 核心副词**：`smart tint for cars`（13,860）｜副词：`electric window tint for cars`、`smart car tint`、`smart window tint for cars`、`smart tint auto`
- **受众与主转化**：全角色总入口（P0 贴膜店 / P1 改装厂与经销商 / P2 车主）→ 按身份分流至产品选型、B 端合作或 `/contact/?intent=sample-kit&source=/`
- **有效英文正文标尺**：`650–950` 词（高度视觉化，通过卡片、表格与问答自然消化）
- **JSON-LD 强制组合**：`Organization` + `WebSite` + `ItemList`（3 款产品）+ `VideoObject`（首屏/核心演示视频）+ `FAQPage`

#### 逐屏模块蓝图

| 屏次 | 背景 | 模块名称 | UX（视觉/交互） | SEO 信息增益 | GEO 问答与证据链 |
| --- | --- | --- | --- | --- | --- |
| S1 | `Dark` | 全幅实车切换视频 Hero | 全屏 MPV 实车循环视频 + `poster` + 唯一 H1 + 4 枚硬核参数胶囊 + 双 CTA | 锁定 `smart tint for cars` 主语义与品牌定位 | 4 枚已核实硬件指标前置（`DC 12V→AC 60V`、`0.45 mm`、`Dry-Fit Only`、`3 Tones`） |
| S2 | `Paper` | **品牌实体 Answer Capsule**（新增） | 紧凑双栏卡片：左 50 词品牌直给定义，右 3 个角色分流快捷入口（Shop / Distributor / Builder） | 强化品牌实体与核心副词共现，减少首页纯视觉导致的语义薄弱 | AI 一眼抽取“TSCDRIVE 是什么、主营哪 3 类套装、适合哪些车窗部位、不虚标什么” |
| S3 | `White` | 50/50 互动演示舞台 | 保留 v2 经典交互（视频 / 三色对比 / 点击玻璃切换 / 拖拽对比 / 车内视角 / 白色版），底部配 3 条文字观察要点 | 提升页面停留时长与交互信号 | 每个 Tab 附带可见 `figcaption` 文字说明，破除“交互组件无文字”盲区 |
| S4 | `Paper` | 3 款套装总览与快速对比表 | 3 列支持色片切换的产品卡片 + 下方紧凑 **3 款架构对比表**（控制盒、遥控按键、尺寸、适用部位） | 向 `/products/*` 传递高质量描述性内链权重 | 标准 HTML `<table>` 让 AI 秒分清 `MODEL-D`、集中同步、75×150 大尺寸三者差异 |
| S5 | `Dark` | 4 列竖屏实拍视频墙 | 4 条实车/遥控/夜间/裁膜实拍视频（`preload="none"` + `poster` + `controls`），每条配清晰英文摘要 | 覆盖天窗、无线遥控、夜间视角、干贴裁膜语义 | 挂 `VideoObject` 结构化元数据，证明真实产品存在 |
| S6 | `White` | 应用玻璃区域网格 + 合规边界 | 2×4 或 4×2 场景图网格，优先展示天幕/隔断/后排；附 `ZoneComplianceMap` 简版 | 向 `/applications/*`、`/technology/*`、`/installation/` 分发主题簇内链 | 明确驾驶视野法规边界与 `Verified vs Pending` 透明原则 |
| S7 | `Paper` | 核心直答 FAQ（5–6 题） | 原生 `<details>` 折叠面板，覆盖“怎么通电、断电是什么状态、能不能贴前挡、是否含遥控电池、如何拿样” | 吃下首页高意图长尾问答 | 同步映射 `FAQPage` JSON-LD |
| S8 | `Dark` | 角色分流询盘 CTA | 提供“Request Sample Kit（门店）”与“Compare 3 Kits（选型）”双路径，带参数进 `/contact/` | 强化商业意图闭环 | 明确商业服务范围与联系入口 |

#### 标杆页 `/` 实拍素材绑定
- Hero 视频：`/videos/demo-v2/hero-mpv-loop.mp4` + `poster` `/images/demo-v2/poster-hero-mpv.jpg`（兼作 `og:image`）
- 互动舞台：`/videos/demo-v2/demo-remote-stage.mp4`、`/videos/demo-v2/demo-3tone-compare.mp4`、`/images/demo-v2/hero-car.jpg`、`/images/demo-v2/hero-privacy.jpg`、`/images/demo-v2/real-cabin.jpg`、`/images/demo-v2/real-white-cabin.jpg`
- 3 产品色片图：`/images/demo-v2/{indep,sync,rear}-{grey,white,black}.jpg`
- 视频墙 4 条：`/videos/demo-v2/reel-01-car-sunroof.mp4` ~ `reel-04-cutting-install.mp4`

---

### 模板 A2：产品选型与详情页（Product Configurator & Spec Sheet）

- **适用路由**：`/products/`（总览变体）+ 3 款套装详情页
- **第一批标杆页**：`/products/independent-control-kit/`
- **权威主攻词 / 核心副词**：`remote control window tint`（2,620）｜副词：`electronically controlled window tint`、`smart tint for cars with remote`、`remote controlled window tint`、`window tint remote control`
- **受众与主转化**：P0 高端贴膜/改装店采购、P2 高意向车主 → 动态拼装参数的询盘 CTA：`/contact/?intent=quote&kit=independent-control-kit&tone=<selected>&doors=<selected>&source=/products/independent-control-kit/`
- **有效英文正文标尺**：`1,100–1,600` 词
- **JSON-LD 强制组合**：`Product`（含 brand、sku、description、image、additionalProperty；**无虚构价格与假评分**）+ `BreadcrumbList` + `FAQPage` + `VideoObject`（如有遥控实拍视频）

#### 逐屏模块蓝图

| 屏次 | 背景 | 模块名称 | UX（视觉/交互） | SEO 信息增益 | GEO 问答与证据链 |
| --- | --- | --- | --- | --- | --- |
| S1 | `Dark` | 紧凑工程 Hero | 面包屑 + 型号徽章（`MODEL-D · PRD-001`）+ H1 + 一句话定位 + 4 个关键硬件标签 + 锚点跳转按钮 | 精准命中 `remote control window tint` 与 `MODEL-D` 实体 | 首屏即确立型号边界（2/4 门独立控盒 + 10 键遥控） |
| S2 | `Paper` | **交互选型器 + 实拍图库（50/50）** | 左：高清主图 + 缩略图切换（含 3 色 SKU 与全套平铺图）；右：**色系（White / Light Black / Deep Black）× 门数（2-Door / 4-Door）交互选型器**，实时更新 SKU 编号并动态更新 CTA URL 参数 | 解决用户“到底怎么选配置”的痛点，降低跳出率 | 选型下方紧贴 **Answer Capsule**（50 词讲透 MODEL-D 与 1 拖 4 集中同步套装的本质区别） |
| S3 | `White` | **硬件装箱拆解 + 遥控实拍演示** | 左：实拍平铺图（`kit-flatlay.jpg`）+ 遥控 `CR2032` 提示图（`remote-cr2032.jpg`）+ 1080P 遥控切换视频；右：按 2 门 / 4 门列清逐件硬件数量与尺寸纠偏说明（`50×100 cm = 19.69×39.37 in`） | **极强信息增益**：拆解 10 键多通道遥控逻辑、纠偏上游错误尺寸、提前说明不含 `CR2032` 电池 | 实体清单 + 实拍图片 + 视频形成完整物理证据链 |
| S4 | `Paper` | **双态规格表（Verified vs. Pending）+ 套装横向对比** | ① 本品规格表（绿标 `Verified` 与黄标 `Pending measurement` 清晰分区）；② 紧凑对比表：`Independent MODEL-D` vs `Synchronous 1-to-4` vs `75×150 Large Format`（带跳转链接） | 覆盖长尾技术词并构建产品族内链闭环 | 机器可直接抓取 `additionalProperty` 与未实测边界，杜绝 AI 幻觉编造 VLT |
| S5 | `White` | **车窗部位合规红绿灯 + 干贴要点** | `ZoneComplianceMap` 组件（绿灯：全景天幕/后舱隔断；黄灯：后排侧窗需核验当地法规；红灯提示：前挡及驾驶视野玻璃严禁未经合规核验安装）+ 4 条干贴核心红线 + 跳转 `/installation/` | 解决改装店最关心的施工与合规边界 | 清晰展示适用边界与安全声明，提升 E-E-A-T |
| S6 | `Paper` | 产品专属 FAQ（6–8 题） | `<details>` 折叠面板，针对独立控盒接线、10 键对码、2 门/4 门选型、CR2032 电池、尺寸裁切、未测光学参数作答 | 承接交易前异议长尾词 | 同步输出 `FAQPage` JSON-LD |
| S7 | `Dark` | 带配置参数直达询盘条 | 显示当前已选配置（如 `4-Door · Light Black · TSC-MD-4D-LB`），一键带参跳转 `/contact/` | 极大缩短 B2B/高意向买家转化路径 | 明确样片/批量询盘支持范围 |

#### 标杆页 `/products/independent-control-kit/` 实拍素材绑定
- `og:image` & 主图默认：`/images/demo-v2/indep-grey.jpg`
- 交互图库：`/images/demo-v2/indep-grey.jpg`、`/images/demo-v2/indep-white.jpg`、`/images/demo-v2/indep-black.jpg`、`/images/demo-v2/kit-flatlay.jpg`、`/images/demo-v2/remote-cr2032.jpg`、`/images/demo-v2/size-side-window.jpg`
- 遥控实拍演示视频：`/videos/demo-v2/reel-02-remote-hd.mp4`（`poster`: `/images/demo-v2/poster-reel-02.jpg`）

---

### 模板 A3：B 端商业合作页（B2B Commercial Conversion）

- **适用路由**：`/for-business/`、`/for-business/wholesale/`、`/for-business/installer-program/`、`/for-business/distributors/`
- **第一批标杆页**：`/for-business/installer-program/`
- **权威主攻词 / 核心副词**：`smart tint installers`（880，平均 CPC `$4.45`，高商业价值）｜副词：`smart tint near me`、`smart tint installers near me`、`electric window tint near me`、`smart tint for cars installation near me`
- **受众与主转化**：P0 贴膜店、汽车美容店、PPF/改装工作室老板与主技师 → `/contact/?intent=installer&kit=multi-kit&source=/for-business/installer-program/`
- **有效英文正文标尺**：`1,100–1,500` 词
- **JSON-LD 强制组合**：`Service` / `WebPage` + `BreadcrumbList` + `FAQPage` + `VideoObject`（3 色对比展厅视频）

#### 逐屏模块蓝图

| 屏次 | 背景 | 模块名称 | UX（视觉/交互） | SEO 信息增益 | GEO 问答与证据链 |
| --- | --- | --- | --- | --- | --- |
| S1 | `Dark` | 展厅实拍 Hero | 展厅玻璃/3 色切换实拍背景 + 面包屑 + H1 + 面向贴膜/PPF/美容店的明确主张 + 双 CTA（申请样片评估盒 / 查看干贴手册） | 紧扣 `smart tint installers` 与高意向本地安装服务供给语义 | 开篇明确“面向专业安装商的供货与技术支持计划” |
| S2 | `Paper` | **合作计划 Answer Capsule + 门店增收场景** | 50 词直给总结（谁适合加入、怎么拿样、不设虚假特许加盟费）+ 3 张门店高客单场景卡（全景天幕升级 / VIP 商务车隔断 / 展厅 12V 演示引流） | 用“为什么贴膜店要加这个品类”建立高商业相关性 | AI 直接抽取合作准入对象、提供内容与合规边界 |
| S3 | `White` | **样片评估盒拆解 + 展厅实拍证据（50/50）** | 左：3 色对比实拍视频（`demo-3tone-compare.mp4`）+ 展厅演示玻璃图（`real-showroom.jpg`）+ 铜电极微距图（`real-busbar.jpg`）；右：**安装商评估流程 3 步卡**（① 订购实测样片/桌台 12V 演示片 → ② 车间实测干贴与 12V→60V 走线 → ③ 批量采购与区域推荐） | 同行 B2B 页常写空洞口号；这里直接给“如何向到店车主演示 3 色效果”的真实门店打法 | 实拍展厅玻璃 + 3 色同框视频证明门店可直观展示 |
| S4 | `Paper` | **门店施工准备清单与 3 套方案选配表** | 标准化表格：① 门店已有工具 vs 需额外准备（干贴环境 `10°C–35°C`、中性硅胶、基础 12V 车电布线能力、当地自备 `CR2032`）；② 3 套产品在不同门店订单中的对应推荐（链接 3 款产品页） | 极高实用信息增益，精准过滤非专业询盘、提高 B2B 线索质量 | 结构化准备条件表让 AI 能准确回答“贴膜店接单智能膜需要什么条件” |
| S5 | `White` | **透明合作边界声明（非 OEM 虚标）** | 专门的“What TSCDRIVE Provides vs. What We Do Not Claim”双列对照卡（不虚报工厂/OEM 认证、不替门店做当地法规背书、光学指标待实测公布） | 建立海外专业买家的真实信任（B 端最怕中国供应商吹牛） | 形成极高可信度的 GEO 实体边界 |
| S6 | `Paper` | 安装商高频异议 FAQ（6 题） | `<details>` 折叠问答：拿样流程、干贴和传统水贴区别、施工时间影响因素、空运电池、是否支持品牌定制（如实说明现阶段仅标准套装）、如何对接技术支持 | 覆盖 `near me` 车主与安装商双侧疑问并做好内链分流 | 同步输出 `FAQPage` JSON-LD |
| S7 | `Dark` | 安装商样片申请 CTA | 预填 `intent=installer` 跳转 `/contact/`，旁链 `/for-business/wholesale/` 与 `/installation/` | 完成 B 端集群内链闭环 | 清晰的下一步商务动作 |

#### 标杆页 `/for-business/installer-program/` 实拍素材绑定
- `og:image` & Hero 图：`/images/demo-v2/real-showroom.jpg`（Hero 可配视频 `/videos/demo-v2/demo-3tone-compare.mp4`，`poster` `/images/demo-v2/poster-3tone.jpg`）
- 实拍证据图/视频：`/videos/demo-v2/demo-3tone-compare.mp4`、`/images/demo-v2/real-showroom.jpg`、`/images/demo-v2/real-busbar.jpg`、`/images/demo-v2/kit-flatlay.jpg`

---

### 模板 A4：场景解决方案页（Application Solution）

- **适用路由**：`/applications/`、`/applications/sunroof-panoramic-roof/`、`/applications/rear-side-privacy-windows/`、`/applications/rv-van-commercial-vehicles/`
- **第一批标杆页**：`/applications/sunroof-panoramic-roof/`
- **权威主攻词 / 核心副词**：`smart film for car sunroof`（20，但为**最优先合规落地场景**，零驾驶视野风险，战略权重 P0）｜副词：`switchable film for car roof systems`、`glass roof for smart cars`、`panoramic roof smart film`
- **受众与主转化**：P0 贴膜店、新能源/全景天幕车主、P1 改装工作室 → `/contact/?intent=quote&kit=large-format-rear-roof-kit&source=/applications/sunroof-panoramic-roof/`
- **有效英文正文标尺**：`1,000–1,400` 词
- **JSON-LD 强制组合**：`WebPage` + `BreadcrumbList` + `FAQPage` + `VideoObject`（天窗实车切换视频）

#### 逐屏模块蓝图

| 屏次 | 背景 | 模块名称 | UX（视觉/交互） | SEO 信息增益 | GEO 问答与证据链 |
| --- | --- | --- | --- | --- | --- |
| S1 | `Dark` | 天幕实车场景 Hero | 实车天窗/车顶实拍背景 + 面包屑 + `PRIMARY COMPLIANT ZONE` 徽章 + H1 + 直达 75×150 套装按钮 | 锁定天幕/天窗核心场景词与“最优先合规玻璃区”定位 | 首屏即交代适用区域与推荐套装关系 |
| S2 | `Paper` | **场景适配 Answer Capsule** | 50 词直答：为什么全景天幕与固定天窗是后装 PDLC 智能膜最优先的适用场景（无升降摩擦、非前挡驾驶主视野、可走顶棚隐藏线束） | 强化“场景痛点 → 工程可行性”的高信息增益论证 | AI 回答“天窗/全景玻璃顶能不能贴智能膜”时的首选引用段落 |
| S3 | `White` | **实拍视频 + 通电/断电交互对比（50/50）** | 左：实车天窗切换竖屏视频（`reel-01-car-sunroof.mp4`）+ 手持实拍对比图（`real-handheld.jpg`）；右：3 个核心场景对比要点（无机械遮阳帘厚度占用、通电保留全景视野、断电柔和散射顶光；明确标注隔热/VLT 数值待实测） | 用真实工程逻辑替代夸张隔热数字，差异化极强 | 视频 + 实拍图 + 事实边界三合一 |
| S4 | `Paper` | **天幕施工工程要点 + 尺寸适配核对表** | ① 4 项天幕专属工程检查（测量净玻璃尺寸对比 `75 × 150 cm`、曲率评估、顶棚 `DC 12V` 取电与控制器隐蔽位置、边缘 `2–3 mm` 留缝与中性硅胶封边）；② **天幕 vs 后排侧窗 vs 商务车隔断** 适配对比表 | 提供同行极少写清的“顶棚走线与大尺寸测量”实操干货 | 结构化适配表直接建立场景与 SKU 的实体映射 |
| S5 | `White` | **精准推荐套装卡片** | 重点展示 `/products/large-format-rear-roof-kit/`（`75 × 150 cm` 3 色实拍 + 硬件清单摘要 + 一键带参询盘），并给出大面积双片/多区天幕时的测量提醒 | 精准把场景流量导入高转化产品页 | 明确产品尺寸上限，不夸大“适配所有超大天幕” |
| S6 | `Paper` | 合规声明 + 场景 FAQ（5–6 题） | `<details>` 问答：超大玻璃顶超 75×150 怎么办、高温暴晒耐久目前是否已测（诚实标 Pending）、是否影响天窗滑动（仅推荐固定玻璃或核实导轨间隙）、三色怎么选 | 覆盖天幕买家最真实的担忧 | 同步输出 `FAQPage` JSON-LD |
| S7 | `Dark` | 场景专属询盘 CTA | 预填 `kit=large-format-rear-roof-kit&intent=quote` 跳转 `/contact/`，横向链接另两个场景页 | 完成 `/applications/` 主题簇内链闭环 | 提醒用户询盘时附上玻璃长宽测量值 |

#### 标杆页 `/applications/sunroof-panoramic-roof/` 实拍素材绑定
- `og:image` & Hero 图：`/images/demo-v2/hero-car.jpg`
- 实车天窗切换视频：`/videos/demo-v2/reel-01-car-sunroof.mp4`（`poster`: `/images/demo-v2/poster-reel-01.jpg`）
- 对比与套装图：`/images/demo-v2/real-handheld.jpg`、`/images/demo-v2/rear-grey.jpg`、`/images/demo-v2/rear-white.jpg`、`/images/demo-v2/rear-black.jpg`

---

### 模板 A5：技术与施工权威页（Technical & Installation Authority）

- **适用路由**：`/installation/`、`/technology/`、`/technology/how-pdlc-smart-film-works/`、`/technology/colors-vlt-black-grey-white/`、`/technology/pdlc-vs-spd-smart-glass/`
- **第一批标杆页**：`/installation/`
- **权威主攻词 / 核心副词**：`smart tint installation`（690，平均 CPC `$1.70`）｜副词：`diy smart tint`、`smart tint for cars installation`、`electric window tint installation`、`how to install smart tint`
- **受众与主转化**：P0 贴膜技师、改装店电工、评估施工难度的老板 → `/contact/?intent=technical&source=/installation/`（或跳转 `/for-business/installer-program/`）
- **有效英文正文标尺**：`1,200–1,600` 词
- **JSON-LD 强制组合**：`HowTo`（施工步骤 + 工具 + 安全提醒）+ `BreadcrumbList` + `FAQPage` + `VideoObject`（干贴与车门走线实拍视频）

#### 逐屏模块蓝图

| 屏次 | 背景 | 模块名称 | UX（视觉/交互） | SEO 信息增益 | GEO 问答与证据链 |
| --- | --- | --- | --- | --- | --- |
| S1 | `Dark` | 施工实拍 Hero | 裁膜/走线实拍背景 + 面包屑 + H1 + 4 个硬性施工红线徽章（`Dry-Fit Only`、`10°C–35°C`、`2–3 mm Gap`、`DC 12V → AC 60V`）+ 快捷目录锚点 | 精准锁定 `smart tint installation` 与专业施工意图 | 4 条硬性工艺标准直接前置 |
| S2 | `Paper` | **施工铁律 Answer Capsule + “能否 DIY”诚实判断** | 50 词直答：汽车 PDLC 干贴与传统水贴的核心差异（严禁肥皂水、需 12V→AC 60V 绝缘接线）；附“适合专业贴膜/电装店 vs 普通车主 DIY 风险评估”双栏卡 | 直接吃下 `diy smart tint` 副词的真实搜索意图，给出客观工程建议 | AI 回答“智能膜怎么贴、能不能自己贴”时的权威引用源 |
| S3 | `White` | **3 条施工实拍视频区（干贴 + 走线 + 裁膜）** | 3 列带 `poster` 和 `controls` 的实拍视频卡（`install-dryfit-full.mp4`、`install-door-wiring.mp4`、`reel-04-cutting-install.mp4`），每条视频下方配 3 条关键操作笔记 | 真实车间视频是同行内容站几乎无法复制的护城河 | 视频 + 文字步骤笔记 + `VideoObject` 完整对应 |
| S4 | `Paper` | **6 步标准干贴与接线流程（HowTo 模块）** | 清晰编号步骤卡（1. 玻璃测量与无水彻底清洁 → 2. 预裁留 2–3mm 缝隙与避让电极 → 3. 10°C–35°C 无水干贴排泡 → 4. 中性硅胶边缘封边防潮 → 5. DC 12V 取电与 AC 60V 电极绝缘接线 → 6. 装入 CR2032 电池、遥控对码与通断电终检）+ 简洁 SVG `DC 12V → Controller → AC 60V Film` 接线拓扑图 | 高结构化步骤极其契合 Google 精选摘要与施工大词排名 | 与页面 `HowTo` JSON-LD 步骤 100% 一一对应 |
| S5 | `White` | **常见故障排查决策表（Troubleshooting Matrix）** | 标准 HTML 表格：`Symptom（现象）｜Most Likely Cause（最常见原因）｜Safe Diagnostic Step（排查动作）`（如遥控完全没反应→先查是否装入 CR2032 电池与对码；局部不切换→查铜电极压接与 60V 输出；边缘起雾脱胶→查是否误用水贴或非中性酸性玻璃胶） | **超高信息增益**：直接解决安装商真实售后痛点 | AI 排障问答极易直接整行引用 |
| S6 | `Paper` | 电气安全与法规边界 + 施工 FAQ（6–8 题） | 突出警告框（AC 60V 绝缘安全 + 不得未经合规核验贴于驾驶视野玻璃）+ `<details>` 施工 FAQ | 覆盖长尾接线与保养问题 | 同步输出 `FAQPage` JSON-LD |
| S7 | `Dark` | 技术支持与样片转化 CTA | 引导技师下载/索取配套安装资料并申请样片评估，带 `intent=technical` 进入 `/contact/`，横向链接 `/technology/how-pdlc-smart-film-works/` 与 `/blog/installation-wiring/` | 形成技术与商业双转化出口 | 明确技术支持适用范围 |

#### 标杆页 `/installation/` 实拍素材绑定
- `og:image` & Hero 图：`/images/demo-v2/poster-install-dryfit.jpg`
- 3 条施工实拍视频：
  1. `/videos/demo-v2/install-dryfit-full.mp4`（`poster`: `/images/demo-v2/poster-install-dryfit.jpg`）
  2. `/videos/demo-v2/install-door-wiring.mp4`（`poster`: `/images/demo-v2/poster-install-wiring.jpg`）
  3. `/videos/demo-v2/reel-04-cutting-install.mp4`（`poster`: `/images/demo-v2/poster-reel-04.jpg`）
- 辅助硬件图：`/images/demo-v2/real-busbar.jpg`、`/images/demo-v2/remote-cr2032.jpg`、`/images/demo-v2/size-side-window.jpg`

---

### 模板 A6：博客 Hybrid 专题页 + 文章页（Hybrid Pillar Hub + Article）

- **适用路由**：`/blog/` + 5 个 Hybrid 专题 Hub + `/blog/[slug]/`
- **第一批标杆页**：`/blog/cost-buying-guides/`（Hybrid Hub 标杆；文章详情模板 `ArticleLayout.astro` 同步对齐 Answer Capsule + BreadcrumbList + FAQPage）
- **权威主攻词 / 核心副词**：`smart tint cost`（2,530，平均 KD 仅 `12.5`，**低难度高流量核心大词**）｜副词：`how much is smart tint`、`how much does smart tint cost`、`smart tint price`、`electric window tint cost`、`electric window tint price`
- **受众与主转化**：正在比价与做采购预算的贴膜店老板、改装买家、高意向车主 → 引导至 `/products/` 对比 3 套结构，或 `/contact/?intent=quote&source=/blog/cost-buying-guides/`
- **有效英文正文标尺**：Hybrid Hub 顶部权威总纲 + 表格 + FAQ 合计 `1,200–1,700` 词（即便 Batch 3 博客文章尚未铺满，本页本身已是极具竞争力的深度落地页）
- **JSON-LD 强制组合**：`CollectionPage`（内含 `mainEntity` 文章列表）+ `BreadcrumbList` + `FAQPage`；文章详情页使用 `Article` + `BreadcrumbList` + `FAQPage`

#### 逐屏模块蓝图（Hybrid Hub）

| 屏次 | 背景 | 模块名称 | UX（视觉/交互） | SEO 信息增益 | GEO 问答与证据链 |
| --- | --- | --- | --- | --- | --- |
| S1 | `Dark` | 专题权威 Hero | 简洁工程实拍背景 + 面包屑（`Home / Blog / Cost & Buying Guides`）+ H1 + 副标题 + 快捷锚点（成本构成表 / 选型对比 / 下属指南） | 独享 `smart tint cost` 大词，不与产品页或单篇博客抢词 | 确立“成本结构与采购决策权威总纲”定位 |
| S2 | `Paper` | **核心直答 Answer Capsule** | 50–60 词直接回答“汽车智能膜总成本由哪 4 块构成、为什么报价差异极大（硬件拓扑 + 玻璃面积 + 专业电装工时 + 运费/配件）”，**绝不虚构公开标价** | 直击用户搜索 `how much does smart tint cost` 的第一痛点 | 极易抢占 `smart tint cost` 的 AI Overview 摘要位 |
| S3 | `White` | **总拥有成本（TCO）4 维构成矩阵 + 3 套架构采购对比表** | ① **成本驱动因素拆解表**：硬件架构（独立控盒 vs 1 拖 4 vs 单片 75×150）、玻璃片数与尺寸、专业干贴与 12V 布线工时、配套耗材（中性硅胶、CR2032、线束）；② **3 款套装按预算与需求匹配表**（直链 3 款产品页） | 用透明的成本拆解逻辑打败只写“联系询价”的薄页，也不踩“编造假价格”红线 | 结构化因子表让 AI 能清晰复述“影响汽车智能膜价格的 5 个关键变量” |
| S4 | `Paper` | **避坑采购清单（Buyer & Shop Checklist）** | 5 张紧凑图文卡（含 `kit-flatlay.jpg`、`remote-cr2032.jpg`）：教买家询价时必问供应商的 5 个硬核问题（实际控制盒数量、是否干贴、是否含电池、尺寸英寸换算是否准确、光学数据是否实测） | 极高 B2B/C 端信息增益，同时自然把 TSCDRIVE 的透明标准设为行业标尺 | 把“询价核验标准”做成可被引用的权威清单 |
| S5 | `White` | **本专题下属深度文章聚合区** | 卡片网格自动读取 `blog` 集合中归属本专题的已发布文章；若生产模式下首批文章尚未发布，优雅展示“Coming in Month 1 Editorial Roadmap（含主题预告与核心问题导航）”，绝不出现空盒子或测试文章泄漏 | 实现 Pillar Hub ↔ Cluster Articles 双向权重汇聚 | 清晰维护主题集群拓扑结构 |
| S6 | `Paper` | 成本与采购高频 FAQ（6 题） | `<details>` 折叠问答：为什么比传统染色/陶瓷膜贵、2 门和 4 门差在哪、独立分控值不值得加预算、批量采购与单套样片如何评估、为什么不报统一安装一口价 | 覆盖 `electric window tint price` 等长尾成本疑问 | 同步输出 `FAQPage` JSON-LD |
| S7 | `Dark` | 透明报价咨询 CTA | 预填 `intent=quote&source=/blog/cost-buying-guides/` 跳转 `/contact/`，旁链 `/for-business/wholesale/` | 把信息型高意向流量平滑转化为商业询盘 | 告知询盘需提供的 3 个信息（套装、色系、目标地区）以便精准报价 |

#### 标杆页 `/blog/cost-buying-guides/` 实拍素材绑定
- `og:image` & Hero 图：`/images/demo-v2/kit-flatlay.jpg`
- 辅助视觉证据图：`/images/demo-v2/prod-01-indep.jpg`、`/images/demo-v2/prod-03-sync.jpg`、`/images/demo-v2/prod-02-rear.jpg`、`/images/demo-v2/remote-cr2032.jpg`

---

## 5. 落地 6 个标杆页前的共享技术底座升级清单

在动 6 个标杆页之前，先一次性补齐以下底座（后续 24 页全部直接受益）：

1. **升级 `src/components/SEO.astro` 与 `src/lib/seo.ts`**：
   - 新增 `ogImage?: string` 与 `ogImageAlt?: string` 属性（默认回退 `/images/demo-v2/hero-car.jpg`），输出 `og:image`、`og:image:alt`、`twitter:card="summary_large_image"`、`twitter:image`。
   - 支持 `jsonLd` 接收对象或 `@graph` 数组，在 `src/lib/schema.ts` 中集中封装 `buildOrganizationSchema()`、`buildWebSiteSchema()`、`buildBreadcrumbSchema()`、`buildProductSchema()`、`buildFaqSchema()`、`buildHowToSchema()`、`buildVideoSchema()`、`buildCollectionPageSchema()`。
2. **沉淀 6 个标准化 GEO/UX 复用组件（`src/components/`）**：
   - `AnswerCapsule.astro`（统一 GEO 首屏下直给结论块视觉与微标签）
   - `EvidenceMediaCard.astro`（视频/图片 + 3 条事实要点 + 自动防并发播放与 `prefers-reduced-motion`）
   - `SpecStatusTable.astro`（`Verified` / `Pending measurement` 双态工程参数表）
   - `ZoneComplianceMap.astro`（全站统一的车窗部位合规红绿灯组件，彻底杜绝驾驶视野措辞偏差）
   - `StructuredFaq.astro`（原生 `<details>` 渲染 + 数据直通 `buildFaqSchema()`，确保页面可见 FAQ 与 JSON-LD 100% 同步）
   - `ContextualCta.astro`（按 `intent` / `kit` / `tone` / `doors` / `source` 自动生成带参 `/contact/` 链接）
3. **升级 `src/pages/contact.astro`**：
   - 接入浏览器端轻量脚本读取 URL Query 参数，自动预选询盘意图、意向套装与色系，并在顶部显示来源上下文卡片（保持本地测试不外发请求，预留 Batch 3 Worker 接口）。
4. **新增 `src/pages/llms.txt.ts`**：
   - 自动生成结构化纯文本 AI 导航文件，包含品牌定义、3 款套装已核实规格、明确未核实边界、24 个 Active Hub URL 清单（严格不含 Gated 页与测试页）。
5. **扩展 `scripts/check-built-site.mjs` 自动化门禁**：
   - 新增检查：每页至少存在 1 个合法 `<script type="application/ld+json">` 且 `JSON.parse` 通过；每页存在 `og:image`；严禁出现 `/for-business/oem-custom-supply/` 路由或 sitemap 条目；严禁出现禁词（如 `no impact on normal driving`）。

---

## 6. 标杆页四维验收标准与 v0.9 → v1.0 修订机制

### 6.1 6 个标杆页验收门禁（全部通过方可定标）

| 验收维度 | 必检项 | 验证方式 |
| --- | --- | --- |
| **1. 技术与 SEO 门禁** | `npm run check` / `validate:content` / `build:test` / `check:site` / `build:prod` / `check-built-site --mode=production` 全 0 Error；每页唯一 H1、Title/Desc 长度达标、`og:image` 存在、0 断链、0 测试泄漏、Gated 页未生成 | 自动化脚本校验 |
| **2. GEO 可抽取性门禁** | 每页首屏下存在 `AnswerCapsule`；存在标准 HTML `<table>`；`@graph` JSON-LD 语法合法且与页面可见文字一致；去样式纯文本视图下，30 秒内可准确读出实体、证据与边界 | HTML 抽取体检 + JSON-LD 校验 |
| **3. UX 与视觉性能门禁** | 桌面（1440px）与移动端（390px）实机浏览无溢出、无断层；明暗交替舒适、无纯文字墙；视频有 `poster` 且不卡顿；点击 CTA 到 `/contact/` 参数正确预填 | 浏览器实机预览 + Lighthouse 检查 |
| **4. 合规与红线终审** | 无虚构光学/质保/价格/OEM 数据；未实测项明确标 `Pending`；驾驶视野法规边界严谨；无任何水印图片/视频 | 人工对照 `AGENTS.md` + 独立审查 |

### 6.2 标杆页实测反馈与标准修订台账（待 6 页跑完后回填定稿 v1.0）

| 标杆页 | 模板 | 首版验收状态 | 发现问题与视觉/内容/SEO/GEO 调整项 | 反向沉淀到 v1.0 标准的修订点 |
| --- | --- | --- | --- | --- |
| `/` | A1 | `built · 待实机审阅` | 自动化门禁与 GEO 体检已过（1,664 词 / 7 实体 Schema / `AnswerCapsule`），待用户实机评审 | — |
| `/products/independent-control-kit/` | A2 | `built · 待实机审阅` | 自动化门禁与 GEO 体检已过（1,489 词 / 3 表 / `Product`+`VideoObject`+`FAQPage`），待用户实机评审 | — |
| `/for-business/installer-program/` | A3 | `built · 待实机审阅` | 自动化门禁与 GEO 体检已过（1,242 词 / 2 表 / `Service`+`VideoObject`+`FAQPage`），待用户实机评审 | — |
| `/applications/sunroof-panoramic-roof/` | A4 | `built · 待实机审阅` | 自动化门禁与 GEO 体检已过（1,272 词 / 交互色片预览 / `VideoObject`+`FAQPage`），待用户实机评审 | — |
| `/installation/` | A5 | `built · 待实机审阅` | 自动化门禁与 GEO 体检已过（1,306 词 / 3 视频 + SVG 拓扑 / `HowTo`+3 `VideoObject`），待用户实机评审 | — |
| `/blog/cost-buying-guides/` | A6 | `built · 待实机审阅` | 自动化门禁与 GEO 体检已过（1,260 词 / 2 表 / `CollectionPage`+`FAQPage`），待用户实机评审 | — |
