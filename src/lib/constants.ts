// Theme colors matching Tailwind config — used in JS contexts (charts, map, etc.)
export const COLORS = {
  bg: {
    primary: "#0a0e1a",
    secondary: "#0f1629",
    card: "#162040",
    hover: "#1e2d56",
  },
  force: {
    blue: "#22d3ee",
    blueDim: "#0e7490",
    red: "#ef4444",
    redDim: "#991b1b",
    neutral: "#94a3b8",
  },
  status: {
    operational: "#22c55e",
    damaged: "#f59e0b",
    critical: "#ef4444",
    destroyed: "#6b7280",
  },
  accent: {
    cyan: "#22d3ee",
    amber: "#f59e0b",
    emerald: "#22c55e",
  },
  text: {
    primary: "#f1f5f9",
    secondary: "#cbd5e1",
    muted: "#64748b",
  },
} as const;

export const SCENARIO_NAME = "Operation Pacific Shield";
export const SCENARIO_REGION = "South China Sea — Scarborough Shoal / Spratly Islands";

export const STEPS = [
  { id: 1, label: "Situational Awareness", path: "/demo" },
  { id: 2, label: "Review Decisions", path: "/demo/decisions" },
  { id: 3, label: "Adjudicate", path: "/demo/adjudicate" },
  { id: 4, label: "Outcomes & What-If", path: "/demo/outcomes" },
] as const;

// Mapbox config
export const MAP_CONFIG = {
  style: "mapbox://styles/mapbox/dark-v11",
  center: { lng: 117.8, lat: 14.5 } as const,
  zoom: 6,
  minZoom: 4,
  maxZoom: 12,
} as const;
