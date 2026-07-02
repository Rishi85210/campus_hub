import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        base:      "#0F1117",
        surface:   "#1A1D27",
        elevated:  "#252836",
        border:    "#2E3148",
        accent:    "#4F6EF7",
        accentSoft:"#1E2547",
        accentText:"#A5B4FC",
        primary:   "#F0F0F4",
        secondary: "#8B8FA8",
        warn:      "#FF6B6B",
        warnSoft:  "#2D1515",
        success:   "#4ADE80",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body:    ["'Inter'", "sans-serif"],
        mono:    ["'JetBrains Mono'", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
