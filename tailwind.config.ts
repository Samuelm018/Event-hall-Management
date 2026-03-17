import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Cormorant Garamond'", "serif"],
        body: ["'DM Sans'", "sans-serif"],
        mono: ["'DM Mono'", "monospace"],
      },
      colors: {
        aura: {
          black: "#080808",
          charcoal: "#111114",
          dark: "#16161a",
          card: "#1c1c22",
          border: "#2a2a35",
          amber: "#e8a04a",
          gold: "#f5c842",
          rose: "#e85a7a",
          cream: "#f5ede0",
          muted: "#8888a0",
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "aura-glow":
          "radial-gradient(ellipse at center, rgba(232,160,74,0.15) 0%, transparent 70%)",
        "rose-glow":
          "radial-gradient(ellipse at center, rgba(232,90,122,0.12) 0%, transparent 70%)",
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "shimmer": "shimmer 2s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      boxShadow: {
        "amber-glow": "0 0 40px rgba(232,160,74,0.25), 0 0 80px rgba(232,160,74,0.1)",
        "rose-glow": "0 0 40px rgba(232,90,122,0.25), 0 0 80px rgba(232,90,122,0.1)",
        "card-hover": "0 25px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(232,160,74,0.2)",
        "glass": "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)",
      },
    },
  },
  plugins: [],
};
export default config;
