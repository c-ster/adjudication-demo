// NPSF Brand colors — used in JS contexts (charts, map markers, etc.)
export const COLORS = {
  // NPSF Primary
  nps: {
    navy: "#002D72",
    navyLight: "#1a4a8a",
    gold: "#FFDD00",
    goldDim: "#bfa600",
  },
  // NPSF Secondary
  techCyan: "#00B5E2",
  techCyanLight: "#66d4f0",
  militaryGreen: "#007A33",
  // Dark mode surfaces
  bg: {
    primary: "#0d1520",
    secondary: "#111d2e",
    card: "#162040",
    hover: "#1e2d56",
  },
  // Force markers — tech-cyan for blue per NPSF brand
  force: {
    blue: "#00B5E2",
    blueDim: "#0080a0",
    red: "#ef4444",
    redDim: "#991b1b",
    neutral: "#94a3b8",
  },
  status: {
    operational: "#22c55e",
    damaged: "#FFDD00",
    critical: "#ef4444",
    destroyed: "#6b7280",
  },
  accent: {
    cyan: "#00B5E2",
    gold: "#FFDD00",
    emerald: "#22c55e",
  },
  text: {
    primary: "#f2f2f2",
    secondary: "#cbd5e1",
    muted: "#64748b",
  },
} as const;

export const SCENARIO_NAME = "Operation Pacific Shield";
export const SCENARIO_REGION = "South China Sea — Scarborough Shoal / Spratly Islands";

export const STEPS = [
  { id: 1, label: "Situational Awareness", path: "/demo" },
  { id: 2, label: "Review COAs", path: "/demo/decisions" },
  { id: 3, label: "Adjudicate COAs", path: "/demo/adjudicate" },
  { id: 4, label: "Outcomes & What-If", path: "/demo/outcomes" },
] as const;

// Map config
export const MAP_CONFIG = {
  center: { lng: 117.8, lat: 14.5 } as const,
  zoom: 6,
  minZoom: 4,
  maxZoom: 12,
} as const;
