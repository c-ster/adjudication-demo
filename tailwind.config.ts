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
        // Military theme
        navy: {
          950: "#0a0e1a",
          900: "#0f1629",
          800: "#162040",
          700: "#1e2d56",
          600: "#283d6e",
        },
        // Blue force
        force: {
          blue: "#22d3ee",
          "blue-dim": "#0e7490",
          red: "#ef4444",
          "red-dim": "#991b1b",
          neutral: "#94a3b8",
        },
        // Status colors
        status: {
          operational: "#22c55e",
          damaged: "#f59e0b",
          critical: "#ef4444",
          destroyed: "#6b7280",
        },
        // Accent
        accent: {
          cyan: "#22d3ee",
          amber: "#f59e0b",
          emerald: "#22c55e",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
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
