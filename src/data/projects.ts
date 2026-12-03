export type ProjectTier = "featured" | "standard" | "archive";
export type ProjectCategory = "gis" | "fullstack" | "frontend" | "other";
export type ProjectStatus = "live" | "in-progress" | "paused";

export const PROJECT_STATUS_META: Record<
  ProjectStatus,
  { label: string; badgeClass: string; dotClass: string }
> = {
  live: {
    label: "已上线",
    badgeClass: "border-success/40 bg-success/15 text-success",
    dotClass: "bg-success animate-pulse",
  },
  "in-progress": {
    label: "开发中",
    badgeClass: "border-primary/35 bg-primary/15 text-primary",
    dotClass: "bg-primary animate-pulse",
  },
  paused: {
    label: "已中断",
    badgeClass: "border-base-content/20 bg-base-300/70 text-base-content/60",
    dotClass: "bg-base-content/40",
  },
};

export const PROJECT_CATEGORY_META: Record<
  ProjectCategory,
  { label: string; icon: string }
> = {
  gis: {
    label: "WebGIS",
    icon: "lucide:globe-2",
  },
  fullstack: {
    label: "全栈 & AI",
    icon: "lucide:layers",
  },
  frontend: {
    label: "前端工程",
    icon: "lucide:monitor-smartphone",
  },
  other: {
    label: "其他实验",
    icon: "lucide:flask-conical",
  },
};

export interface Project {
  title: string;
  description: string;
  tier: ProjectTier;
  category: ProjectCategory;
  status?: ProjectStatus;
  tags: string[];
  highlights?: string[];
  demo?: string;
  video?: string;
  github?: string;
  gitee?: string;
  stars?: number;
  forks?: number;
  icon?: string;
}

export function parseRepoSlug(url?: string): string | null {
  if (!url) return null;
  try {
    const { pathname } = new URL(url);
    const parts = pathname
      .replace(/\.git$/i, "")
      .split("/")
      .filter(Boolean);
    if (parts.length < 2) return null;
    return `${parts[0]}/${parts[1]}`;
  } catch {
    return null;
  }
}

export const projects: Project[] = [
  {
    title: "OGC Forge",
    description:
      "基于 Vue3、OpenLayers、GeoServer 与 PostGIS 的空间数据交互平台，支持要素增删改查，并提供 Turf.js、WPS、PostGIS 三种缓冲区分析路径。",
    tier: "featured",
    category: "gis",
    tags: [
      "Vue3",
      "OpenLayers",
      "GeoServer",
      "PostGIS",
      "WFS-T",
      "WPS",
      "Node.js",
    ],
    highlights: [
      "通过 WFS / WFS-T 完成要素查询、绘制、编辑与事务回写",
      "对比前端计算、OGC 服务与数据库三种空间分析路径",
      "连接空间数据存储、服务发布与前端交互的数据链路",
    ],
    github: "https://github.com/Atticus0723/ogc-forge-Atticus",
    gitee: "https://gitee.com/Atticus0723/ogc-forge-Atticus",
    icon: "lucide:globe-2",
  },
  {
    title: "JYU AI Compass",
    description:
      "基于开源项目二次开发的校园心理服务 AI 应用，完成 UI 重构并扩展配置化测评，包含 SSE 流式对话、测评历史与 ECharts 数据展示；通过路由懒加载和分包改善首屏加载，现已部署上线。",
    tier: "featured",
    category: "fullstack",
    status: "live",
    tags: ["Vue3", "Pinia", "Vite", "Element Plus", "SSE", "ECharts", "SCSS"],
    highlights: [
      "完成整体 UI 重构并扩展可配置化心理测评模块",
      "实现 SSE 流式 AI 对话、历史记录管理与 ECharts 数据可视化",
      "通过路由懒加载与打包分包优化首屏加载体验并完成公网部署",
    ],
    demo: "http://106.53.211.124:5555/",
    github: "https://github.com/Atticus0723/jyu-ai-compass",
    gitee: "https://gitee.com/Atticus0723/jyu-ai-compass",
    icon: "lucide:brain-circuit",
  },
  {
    title: "矢量 3D Tiles Demo",
    description:
      "基于 CesiumJS 的三维实验项目，加载校园实景三维模型，探索模型高度调整、GeoJSON 与矢量瓦片叠加、要素拾取等交互。模型数据独立配置，仓库提供应用代码与运行说明。",
    tier: "standard",
    category: "gis",
    tags: ["CesiumJS", "3D Tiles", "GeoJSON", "JavaScript", "Vite"],
    gitee: "https://gitee.com/Atticus0723/vector-3dtiles-demo",
    icon: "lucide:box",
  },
  {
    title: "KnowWander",
    description:
      "基于 MCP 服务与 LangChain 的 AI 旅游推荐助手，采用 Vue3 + Vant 移动端 H5 与 Node.js / Express 后端分离架构，探索 AI Agent 与出行场景的结合。",
    tier: "standard",
    category: "fullstack",
    status: "in-progress",
    tags: ["Vue3", "Vant", "Pinia", "Express", "LangChain", "MCP"],
    github: "https://github.com/Atticus0723/knowwander",
    icon: "lucide:compass",
  },
  {
    title: "Fake 网易云音乐",
    description:
      "基于 React、TypeScript 与 Less 构建的仿网易云音乐播放器前端项目，用于探索 React 19、React Router 与状态管理实践。",
    tier: "archive",
    category: "frontend",
    status: "paused",
    tags: ["React", "TypeScript", "React Router", "Zustand", "Less", "Vite"],
    github: "https://github.com/Atticus0723/fake-netease-music",
    icon: "lucide:music",
  },
];
