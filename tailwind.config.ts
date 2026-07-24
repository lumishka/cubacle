import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#05070A",
        surface: "#0A0D13",
        surface2: "#0E121A",
        hairline: "#1B212C",
        deep: "#08376D",
        signal: "#0BA3B0",
        paper: "#F4F6F8",
        mute: "#7C8798",
        faint: "#4B5563",
      },
      fontFamily: {
        display: ["var(--font-instrument)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.05em",
        widest2: "0.28em",
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(to bottom, transparent, #05070A 85%)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        drift: "drift 22s linear infinite",
      },
      keyframes: {
        drift: {
          "0%": { transform: "translate(0,0)" },
          "50%": { transform: "translate(-2%, 2%)" },
          "100%": { transform: "translate(0,0)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
