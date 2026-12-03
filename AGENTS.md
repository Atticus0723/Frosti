# Frosti 项目持久工作规范（Auto-Loaded Memory）

本项目为 Atticus 的个人 Astro 静态博客（基于 Frosti v3.3.3 二次定制）。涉及目录结构、模块细节与文件索引时，先查阅同目录的 `agent.md`。

## 1. 变更汇报规范（强制）

每次修改、更新、新增或删除项目文件后，回复用户时**必须**明确说明每个受影响文件的以下 3 项信息：
1. **改了什么文件**：文件路径 + 具体改了什么。
2. **文件来源**：明确标注它是 **Frosti 模板自带**、**个人二次定制**，还是 **本次新建**。
3. **负责什么**：说明该文件的核心职责，以及与它配套使用的上下游文件（如配置、数据、组件或页面）。

## 2. 核心开发守则

- **双主题兼容**：站点支持 `winter`（浅色）与 `dracula`（深色），优先使用 daisyUI 语义类（`bg-base-*`、`text-base-content`、`border-base-300`、`text-primary`），不硬编码仅适配浅色的色值。
- **View Transitions 脚本**：全局启用了 Astro `ClientRouter`，前端交互脚本必须绑定在 `document.addEventListener("astro:page-load", ...)`，避免仅依赖 `DOMContentLoaded`。
- **数据与视图分离**：项目数据维护在 `src/data/projects.ts`（不收录纯 Fork，状态统一走 `PROJECT_STATUS_META`），技术栈维护在 `src/data/techStack.ts`，博文放 `src/content/blog/`（不使用 Obsidian `![[...]]` 语法）。
- **禁止直接跑升级脚本**：`.updateignore` 未保护二次定制文件，切勿直接运行 `frosti.update.sh`。
- **验证与文档同步**：常规修改后运行 `pnpm run check` 与 `pnpm run biome:check`（涉及路由/文章/搜索/构建配置时额外运行 `pnpm run build`）；新增或调整模块结构后同步更新 `agent.md`。
