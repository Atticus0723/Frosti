# AGENT.md — Frosti（Atticus 个人博客）项目与模块指南

> 面向 AI Agent 与人类维护者的精简架构手册。标注 `[定制]` 为个人二次开发资产，`[模板]` 为 Frosti（v3.3.3）上游自带文件。

## 1. 项目概览与协作链路

- **站点**：Atticus 个人技术博客与作品集（`https://atticus0723.top`），GIS 全栈开发工程师（正在深入学习 AI Agent）。
- **账号**：GitHub / Gitee `Atticus0723` | BiliBili `space.bilibili.com/125111176` | 邮箱 `oeah38@163.com`。
- **技术栈**：Astro 5（纯静态 `output: "static"`）+ TypeScript（Strict）+ Tailwind CSS 3 + daisyUI 4（浅色 `winter` / 深色 `dracula`）+ SCSS + Expressive Code + KaTeX + Pagefind 搜索 + `ClientRouter` 视图过渡 + `satori`/`sharp` OG 图。
- **已装 Iconify 图标集**：`lucide`、`material-symbols`、`ri`、`simple-icons`、`tabler`、`mdi`、`logos`。
- **核心协作链**：`frosti.config.yaml` + `src/config.ts`（配置） → `src/content/blog/` + `src/data/`（内容与数据） → `src/plugins/` + `src/utils/`（统计、排序与分页） → `src/pages/` 组装 `src/layouts/BaseLayout.astro` 与 `src/components/` 输出静态站与 Pagefind 索引。

---

## 2. `src/` 目录、文件与配套关系

### 2.1 配置、多语言与类型基础（配套使用）
- **`src/config.ts`** `[模板]`：读取根目录 `frosti.config.yaml` 与 `src/i18n/translations.yaml`，导出站点/主题/菜单/用户常量与带缓存的 `t(key)` 翻译函数。
- **`src/env.d.ts`** `[模板]`：TS 全局类型声明（补充 `import.meta.env` 与 `dayjs` 类型）。
- **`src/i18n/`** `[模板]`：
  - `translations.yaml`：10 种语言（`en/zh/fr/ja/ko/es/de/ru/pt/it`）界面文案，与 `config.ts` 的 `t()` 配套（供博客/搜索/404 页使用；个人展示页目前直写中文）。
  - `en.sh` / `zh.sh`：**不参与建站**，仅为 `frosti.update.sh` 升级脚本提供终端提示语。
- **`src/integration/updateConfig.ts`** `[模板]`：自定义 Astro 集成（注册于 `astro.config.mjs`），监听上述两个 YAML 实现开发热重载。
- **`src/interface/`** `[模板]`：
  - `site.ts`：站点配置、菜单、社交图标与翻译键接口（配 `config.ts`）。
  - `data.ts`：文章 `Post`/`PostData`、分页 `Page` 及各类组件 Props 接口（配页面与组件）。

### 2.2 内容、个人数据、插件、工具与样式
- **`src/content/`**：
  - `config.ts` `[模板]`：博客集合 Zod 校验 Schema（必填 `title`/`description`/`pubDate`；可选 `updated`/`image`/`badge`/`draft`；去重校验 `categories`/`tags`）。
  - `blog/*.md` `[定制]`：Markdown/MDX 博文目录（当前为 9 篇 `OpenLayers + GeoServer` OGC 开发日志，均属 `Development`/`WebGIS` 分类）。
- **`src/data/`** `[定制]`（结构化个人业务数据）：
  - `projects.ts`：项目列表（5 项）、三层展示权重（`featured` / `standard` / `archive`）、领域元数据 `PROJECT_CATEGORY_META`（`gis` / `fullstack` / `frontend` / `other`）与状态徽章 `PROJECT_STATUS_META`（`live` / `in-progress` / `paused`），支持 `demo` 上线地址与 `video` 演示视频链接，**配 `src/components/project/*` + `src/pages/project.astro`**。
  - `techStack.ts`：5 组技术栈数据（`gisTech` / `frontendTech` / `backendTech` / `aiCodingTech` / `devopsTech`），支持官方 Iconify 图标、本地 `src/icons/*.svg`、`iconImg` 本地图片（如 `/geoserver.png`）与 `useText` 微标，**配 `TechSection.astro` + `TechItem.astro` + `src/pages/about.astro`**。
- **`src/icons/`** `[定制]`：本地自定义矢量图标目录（`astro-icon` 自动加载，无需前缀），当前包含 `mcp.svg`、`turf.svg`、`supermap.svg`。
- **`src/plugins/remark-reading-time.ts`** `[模板]`：Remark 插件（注册于 `astro.config.mjs`），构建期计算中英文字数与阅读分钟数，注入 `remarkPluginFrontmatter`。
- **`src/utils/`** `[模板]`：
  - `blogUtils.ts`：过滤生产草稿、置顶（`badge === "Pin"`）与日期排序、分类/标签/年月聚合、阅读统计拉取、标签云分级与页码计算。
  - `paginationUtils.ts`：基于 `blogUtils.ts`，为博客主列表、分类页、标签页统一生成 `getStaticPaths` 分页路径。
  - `dayjs.ts`：加载 10 种 locale 并按 `SITE_LANGUAGE` 配置的日期格式化实例。
- **`src/styles/`** `[模板]`：
  - `global.scss`：全站主样式入口（由 `Header.astro` 引入），含 Tailwind、标题渐变、分类/标签按钮、代码块工具栏、归档/分类/标签云样式。
  - `waline.scss`：Waline 评论系统预置样式（未挂载，启用 Waline 时按需引入）。

### 2.3 全局布局与页面路由
- **`src/layouts/BaseLayout.astro`** `[模板/已定制]`：全站宽屏容器（`max-w-[1480px]`）与响应式布局骨架——常规页为「固定宽左侧边栏（整条粘性跟随 + 防截断内部滚动）+ 自适应主内容」两栏；带目录的文章详情页在 `xl`（`>=1280px`）自动升级为「左导航 + 中正文 + 右置粘性 `TOCBar`」三栏。内置主题防闪烁初始化、`ClientRouter` 视图过渡、切页主题保持、代码块复制脚本与 `data-pagefind-body` 开关；暴露默认 `<slot />` 与 `<slot name="sidebar" />`。
- **`src/pages/`（主展示页）**：
  - `index.astro` `[定制]`（`/`）：首页 Hero 个人定位 + Bento Grid 专注领域卡片。
  - `about.astro` `[定制]`（`/about`）：个人简介、社交入口与 5 组技术栈（`GitHubStats` 区块已注释预留）。
  - `project.astro` `[定制]`（`/project`）：项目页，顶部提供按领域/已上线/演示视频筛选条，主体按「精选代表作 / 实战与专题项目 / 练手与归档实验（默认折叠）」三层渲染。
  - `friend.astro` `[定制]`（`/friend`）：友链页，顶部内联 `mySiteInfo` 与 `friends`，配 `mdx/FriendCard.astro` 渲染。
  - `404.astro` `[模板]`（`/404`）：兜底页（`isIndexed={false}`），对缺失的 `/blog/tag/*` 与 `/blog/category/*` 提供专属引导。
- **`src/pages/blog/`（博客系统，均 `[模板]`，配 `blogUtils.ts` + `paginationUtils.ts`）**：
  - `[...page].astro`（`/blog`、`/blog/[page]`）：归档/分类/标签/搜索 4 入口卡片 + 置顶优先分页列表。
  - `[...slug].astro`（`/blog/[slug]`）：文章详情页，组合 `MainCard`、`PostInfo`、`PostFilter`、正文、`License` 及桌面/移动端 TOC。
  - `archives.astro`（`/blog/archives`）：按年/月降序时间轴归档。
  - `categories.astro` + `category/[category]/[...page].astro`：分类手风琴总览 + 单分类分页列表。
  - `tags.astro` + `tag/[tag]/[...page].astro`：词频分级标签云 + 单标签分页列表。
  - `search.astro`（`/blog/search`）：`@pagefind/default-ui` 客户端离线搜索页（同步 `?q=`，配 `sidebar/SearchBar.astro`）。
- **`src/pages/`（静态端点，均 `[模板]`）**：
  - `rss.xml.ts`（`/rss.xml`）：用 `marked` 渲染生成全量 RSS 2.0 Feed，自动补全相对资源链接。
  - `robots.txt.ts`（`/robots.txt`）：爬虫规则与 `sitemap-index.xml` 声明。
  - `og/[...slug].png.ts`（`/og/[slug].png`）：构建期用 `satori` + `sharp` 生成 1200×630 OG 图（供 `Header` 与 `License` 分享弹窗使用）。

### 2.4 `src/components/`（UI 组件与配套组合）
- **站点壳层（配 `BaseLayout.astro`）**：
  - `Header.astro` `[模板]`：SEO Meta / OpenGraph / Canonical，引入 `global.scss` 与 KaTeX CSS。
  - `Navbar.astro` `[模板]`：移动端顶部导航栏（滚动隐藏、侧滑菜单、主题切换）。
  - `Footer.astro` `[定制]`：版权声明、Frosti 致谢与页脚社交图标。
  - `Sidebar.astro` + `sidebar/` 4 件套 `[模板/已定制]`：
    - `Sidebar.astro`：垂直组合 `ProfileBar`、`SearchBar`、`ToolBar`（整体粘性由 `BaseLayout.astro` 左侧 `<aside>` 统一控制）
    - `ProfileBar.astro`（紧凑化头像、桌面多级菜单、社交图标）
    - `SearchBar.astro`（站内搜索框，支持 `/` 快捷键，跳转 `/blog/search?q=...`）
    - `ToolBar.astro`（快捷栏：标签/分类/归档入口 + `ThemeToggle` + `ScrollToTop`）
    - `TOCBar.astro`（大屏 `xl+` 右置独立栏文章目录，带标题与滚动高亮追踪；`< xl` 由 `widgets/MobileTOC.astro` 接管）
- **基础容器与通用卡片**：
  - `temple/Card.astro` + `temple/CardGroup.astro` `[模板]`：底层圆角阴影卡片与响应式卡片网格（移动端自动带虚线分隔堆叠）。
  - `MainCard.astro` `[模板]`：页面主卡片（支持封面图 / `textOverlay` 水印 / 纯标题三种顶栏）。
  - `BaseCard.astro` `[模板]`：轻量内容卡片（用于归档/分类/标签/搜索页）。
  - `PostCard.astro` `[模板]`：博客列表单篇卡片（内部组合 `PostInfo`、`Heading`、`PostFilter` 与封面图）。
- **个人定制业务组件 `[定制]`**：
  - `TechSection.astro` + `TechItem.astro`：技术栈分组网格（1~4 列自适应）与 4 格分段信号卡片（`1:入门` / `2:熟悉` / `3:熟练` / `4:精通`，同色系双主题渐进配色，支持品牌图标 / `iconImg` / `useText`），配 `data/techStack.ts` + `src/icons/` + `about.astro`。
  - `project/ProjectFeatureCard.astro` + `project/ProjectNormalCard.astro`：精选大卡与普通/归档项目卡（领域标签 + 状态徽章 + 按优先级渲染在线体验/演示视频/GitHub/Gitee 按钮），配 `data/projects.ts` + `project.astro`。
- **通用功能部件（`widgets/`，均 `[模板]`）**：
  - 文章信息 4 件套：`Heading.astro`（渐变标题）、`PostInfo.astro`（日期/角标/字数/阅读时长）、`PostFilter.astro`（分类与标签链接）、`License.astro`（CC BY-NC-SA 4.0 版权卡 + OG 图分享弹窗）。
  - 分页 4 件套：`Pagination.astro` + `PaginationArrow.astro` + `PaginationNumber.astro` + `PaginationDropdown.astro`（配 `paginationUtils.ts`）。
  - 全局交互 3 件套：`ThemeToggle.astro`（全页同步深浅主题切换）、`ScrollToTop.astro`（回顶悬浮钮）、`MobileTOC.astro`（移动端浮动目录弹窗）。
- **MDX 富文本积木（`mdx/`，均 `[模板]`，供 `.mdx` 文章或展示页按需引入）**：
  - 提示框 5 件套：`alerts/AlertBase.astro` + `Info.astro` / `Success.astro` / `Warning.astro` / `Error.astro`。
  - 内容交互：`Collapse.astro`（折叠面板）、`TocCollapse.astro`（移动端折叠目录）、`Diff.astro`（双图拖拽对比）、`Kbd.astro`（按键样式）、`TimeLine.astro`（纵向时间线）。
  - 卡片与外链：`FriendCard.astro`（友链卡，当前用于 `friend.astro`）、`LinkCard.astro`（书签卡）、`FeatureCard.astro`（特性卡）、`Showcase.astro`（带在线探测圆点的网站徽章）、`RepositoryCard.astro`（GitHub 仓库卡）、`GitHubStats.astro`（GitHub 统计与提交图）。

---

## 3. 根目录核心文件速查

| 文件 | 来源 | 职责 |
| :--- | :--- | :--- |
| `AGENTS.md` | `[定制]` | Antigravity 自动加载的跨会话核心记忆与强制汇报规范 |
| `agent.md` | `[定制]` | 本项目详细架构、文件索引与改造手册 |
| `frosti.config.yaml` | `[定制]` | 站点信息、主题、分页数、菜单、头像与社交链接唯一配置 |
| `astro.config.mjs` | `[模板]` | Astro 集成（Expressive Code / MDX / Icon / Tailwind / Sitemap / Compress）与 Markdown 插件 |
| `tailwind.config.mjs` / `ec.config.mjs` / `biome.json` / `tsconfig.json` | `[模板]` | 样式主题、代码行号、Lint/格式化、TS 严格模式与路径别名 |
| `package.json` | `[模板]` | 依赖与 `pnpm` 脚本 |
| `.updateignore` / `frosti.update.sh` | `[模板]` | 上游模板更新脚本与排除清单（**切勿直接运行更新脚本**） |
| `public/` | 混合 | 静态直出目录：`profile.png` / `avatar.png` / `geoserver.png` `[定制]`，`favicon.ico` / `logo.png` / `image/*` `[模板]` |

---

## 4. 功能调整速查表

| 调整需求 | 主要修改文件 | 联动与验证要点 |
| :--- | :--- | :--- |
| 站名、菜单、主题、分页、社交图标 | `frosti.config.yaml` | 开发模式自动热重载；菜单分类链接需有至少 1 篇非草稿文章 |
| 系统固定文案 | `src/i18n/translations.yaml` | 新增键名时同步更新 `src/interface/site.ts` 的 `TranslationLabel` |
| 增删改文章 | `src/content/blog/*.md(x)` + `public/` | 满足 `src/content/config.ts` Schema；本地测搜索需跑 `pnpm run search:index` |
| 增删项目 / 改技术栈 / 改友链 | `src/data/projects.ts` / `src/data/techStack.ts` / `src/pages/friend.astro` | 新增分类或技术分组时同步更新 `project.astro` 或 `about.astro` |
| 首页改造（含加最新文章） | `src/pages/index.astro` | 展示最新文章可复用 `blogUtils.ts` 的 `getAllPosts` + `sortPostsByPinAndDate` |
| 接入评论系统 | `src/pages/blog/[...slug].astro`（可选 `src/styles/waline.scss`） | 挂载在 `<License />` 下方，初始化脚本必须监听 `astro:page-load` |
| 改排序 / 分页 / 阅读时长 | `src/utils/blogUtils.ts` / `paginationUtils.ts` / `remark-reading-time.ts` | 改动自动作用于主列表、分类页与标签页 |
| 改全站布局 / 侧边栏 / 样式 | `BaseLayout.astro` / `Sidebar.astro` / `Footer.astro` / `global.scss` | 单页扩展侧边栏优先用 `<BaseLayout>` 的 `<slot name="sidebar" />` |
| 新增独立业务页 | `src/data/*.ts` → `src/components/*` → `src/pages/*.astro` → `frosti.config.yaml` | 复用 `<BaseLayout>` + `<MainCard>`，同步更新 `agent.md` 与 `.updateignore` |

---

## 5. 路径别名与常用命令

- **TS 别名（`tsconfig.json`）**：`@/*`→`src/*`，`@components/*`→`src/components/*`，`@layouts/*`→`src/layouts/*`，`@config`→`src/config.ts`，`@interfaces/*`→`src/interface/*`，`@utils/*`→`src/utils/*`。
- **常用命令（`pnpm`）**：
  - `pnpm run dev`：启动开发服务（`localhost:4321`）
  - `pnpm run check`：Astro + TS 类型与模板检查（离线沙盒报错可用 `ASTRO_TELEMETRY_DISABLED=1 pnpm exec astro check`）
  - `pnpm run biome:check` / `pnpm run lint` / `pnpm run format`：Biome 检查与格式化
  - `pnpm run build` / `pnpm run preview`：完整生产构建（含 Pagefind 索引）与本地预览
  - `pnpm run search:index` / `pnpm run search:clean`：生成或清理开发模式本地 Pagefind 索引

---

## 6. 开发规范、变更汇报约定与已知注意点

### 变更汇报约定（强制执行）
每次对本项目进行修改、新增或删除文件后，回复用户时必须清晰列出：
1. **改动了哪些文件**（给出可点击文件路径与改动要点）；
2. **文件来源**：明确标注属于 **Frosti 模板自带（`[模板]`）**、**个人二次定制（`[定制]`）** 还是 **本次新建**；
3. **文件职责与配套模块**：说明该文件负责什么功能，以及和哪些数据/组件/页面配套使用。

### 开发规范
1. **数据驱动**：`projects.ts` 仅收录原创或深度二开项目（不收录纯 Fork），状态统一由 `PROJECT_STATUS_META` 驱动；`techStack.ts` 等级为 `1~4`（`1:入门 / 2:熟悉 / 3:熟练 / 4:精通`）。
2. **博文规范**：必填 `title`/`description`/`pubDate`，`categories`/`tags` 去重；置顶 `badge: Pin`，草稿 `draft: true`；图片放 `public/`，禁止 Obsidian `![[...]]` 语法；建议英文/短横线文件名。
3. **主题与脚本**：优先用 daisyUI 语义类（`bg-base-100/200/300`、`text-base-content`、`text-primary`）；客户端脚本必须挂在 `astro:page-load`（主题恢复用 `astro:after-swap`）；图标仅用已安装的本地 Iconify 集。
4. **改后验证**：常规改动跑 `pnpm run check` + `pnpm run biome:check`；涉及路由/文章/搜索/配置时再跑 `pnpm run build`。

### 已知注意点（待优化项）
1. `src/pages/og/[...slug].png.ts` 的 `validateSlug()` 仅放行英文/数字，当前 9 篇中文文件名博文会回退为空白图，且拉取 Google Fonts 依赖外网。
2. 双头像路径：`frosti.config.yaml` 用 `/profile.png`（侧边栏与 OG 图），而 `index`/`about`/`friend.astro` 硬编码 `/avatar.png`。
3. `package.json` 的 `check-all` 与 `.github/workflows/ci.yml` 第 31 行调用了不存在的 `pnpm astro-check`（应为 `pnpm run check`）；第 1 篇博文第 18 行残留 `![[Pasted image 20260428150404.png]]`。
4. `.updateignore` 未保护二次定制文件，**切勿直接运行 `frosti.update.sh`**。
