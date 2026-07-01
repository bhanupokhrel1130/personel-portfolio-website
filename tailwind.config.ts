import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#050711",
        "ink-soft": "#0b1020",
        cyan: {
          glow: "#23d5ff",
        },
        purple: {
          glow: "#8b5cf6",
        },
      },
      boxShadow: {
        glow: "0 0 36px rgba(35, 213, 255, 0.22)",
        "purple-glow": "0 0 42px rgba(139, 92, 246, 0.18)",
      },
      backgroundImage: {
        "ai-grid":
          "linear-gradient(rgba(35,213,255,.09) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,.08) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};

export default config;
