import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        // NPSF Brand Primary
        nps: {
          navy: "#002D72",
          "navy-light": "#1a4a8a",
          gold: "#FFDD00",
          "gold-dim": "#bfa600",
        },
        // NPSF Brand Secondary
        "tech-cyan": "#00B5E2",
        "tech-cyan-light": "#66d4f0",
        "military-green": "#007A33",
        // Dark mode surfaces (navy-tinted)
        navy: {
          950: "#0d1520",
          900: "#111d2e",
          800: "#162040",
          700: "#1e2d56",
          600: "#283d6e",
        },
        // Force markers (use tech-cyan for blue force per brand)
        force: {
          blue: "#00B5E2",
          "blue-dim": "#0080a0",
          red: "#ef4444",
          "red-dim": "#991b1b",
          neutral: "#94a3b8",
        },
        // Status colors
        status: {
          operational: "#22c55e",
          damaged: "#FFDD00",
          critical: "#ef4444",
          destroyed: "#6b7280",
        },
        // Accent (NPSF gold as hero accent per brand rules)
        accent: {
          cyan: "#00B5E2",
          gold: "#FFDD00",
          emerald: "#22c55e",
        },
      },
      fontFamily: {
        sans: ['"Freight Sans Pro"', "Calibri", "Inter", "system-ui", "sans-serif"],
        serif: ['"Freight Text Pro"', "Georgia", "serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      borderRadius: {
        brand: "0.75rem",
      },
      boxShadow: {
        "nps-sm": "0 2px 8px -2px hsl(216 100% 22% / 0.10)",
        "nps-md": "0 8px 16px -4px hsl(216 100% 22% / 0.15)",
        "nps-lg": "0 16px 32px -8px hsl(216 100% 22% / 0.20)",
        "nps-glow": "0 0 20px hsl(195 90% 50% / 0.30)",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "fade-in": "fadeIn 0.5s ease-out",
        "slide-up": "slideUp 0.3s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
