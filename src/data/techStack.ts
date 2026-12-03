export type TechLevel = 1 | 2 | 3 | 4;

export interface TechItem {
  name: string;
  icon: string;
  color: string;
  level: TechLevel;
  iconImg?: string;
  useText?: boolean;
  iconText?: string;
}

function tech(
  name: string,
  icon: string,
  level: TechLevel,
  color = "currentColor",
  extra?: Partial<Pick<TechItem, "iconImg" | "useText" | "iconText">>,
): TechItem {
  return { name, icon, color, level, ...extra };
}

export const gisTech: TechItem[] = [
  tech("OpenLayers", "logos:openlayers", 3),
  tech("OGC 标准协议", "", 3, "currentColor", {
    useText: true,
    iconText: "OGC",
  }),
  tech("QGIS / ArcGIS Pro", "simple-icons:qgis", 3, "#589632"),
  tech("Cesium", "simple-icons:cesium", 2, "#6DABE4"),
  tech("Turf.js", "turf", 2),
  tech("GeoServer", "", 2, "currentColor", { iconImg: "/geoserver.png" }),
  tech("GeoScene Maps SDK", "simple-icons:esri", 2, "#0079C1"),
  tech("GeoScene Enterprise / Pro", "simple-icons:arcgis", 2, "#2C7AC3"),
  tech("SuperMap iClient", "supermap", 2),
  tech("SuperMap iServer", "supermap", 2),
  tech("GeoJSON / GML / WKT", "lucide:braces", 2, "#0EA5E9"),
  tech("坐标系与投影转换", "lucide:globe", 2, "#38BDF8"),
  tech("3D Tiles", "lucide:box", 1, "#8B5CF6"),
];

export const frontendTech: TechItem[] = [
  tech("HTML / CSS", "logos:html-5", 3),
  tech("JavaScript", "logos:javascript", 3),
  tech("TypeScript", "logos:typescript-icon", 3),
  tech("Vue 2/3", "logos:vue", 3),
  tech("Vue Router", "lucide:route", 3, "#41B883"),
  tech("Pinia", "logos:pinia", 3),
  tech("Axios", "simple-icons:axios", 3, "#7C5CFA"),
  tech("Element Plus", "logos:element", 3),
  tech("Less / Sass", "logos:sass", 2),
  tech("Tailwind CSS / DaisyUI", "logos:tailwindcss-icon", 2),
  tech("Astro", "simple-icons:astro", 2, "#FF5D01"),
  tech("ECharts", "simple-icons:apacheecharts", 2, "#E43961"),
  tech("WebGL", "simple-icons:webgl", 1, "#E05252"),
];

export const backendTech: TechItem[] = [
  tech("PostgreSQL", "logos:postgresql", 3),
  tech("PostGIS 空间 SQL", "simple-icons:postgresql", 2, "#14B8A6"),
  tech("Node.js", "logos:nodejs-icon", 1),
  tech("Express", "simple-icons:express", 1),
  tech("WebSocket / SSE", "lucide:radio", 1, "#06B6D4"),
  tech("Python / ArcPy", "logos:python", 1),
];

export const aiCodingTech: TechItem[] = [
  tech("Codex", "simple-icons:openai", 3),
  tech("Claude Code", "logos:claude-icon", 3),
  tech("MCP / Skill", "mcp", 2),
];

export const devopsTech: TechItem[] = [
  tech("Vite", "logos:vitejs", 3),
  tech("Git", "logos:git-icon", 3),
  tech("ESLint / Prettier", "logos:eslint", 3),
  tech("Linux", "logos:linux-tux", 1),
  tech("Docker", "logos:docker-icon", 1),
  tech("Nginx", "simple-icons:nginx", 1, "#009639"),
];
