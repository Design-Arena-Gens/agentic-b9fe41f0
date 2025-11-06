import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        "murad-dark": "#0b0f16",
        "murad-cyan": "#00f5ff",
        "murad-blue": "#3b6eff",
        "murad-slate": "#1b2333"
      },
      backgroundImage: {
        "radial-grid":
          "radial-gradient(circle at center, rgba(0,245,255,0.12) 0, rgba(0,245,255,0) 60%), radial-gradient(circle at bottom, rgba(59,110,255,0.18) 0, rgba(59,110,255,0) 55%)",
        "glow-panel":
          "linear-gradient(135deg, rgba(0,245,255,0.08), rgba(59,110,255,0.08))"
      },
      boxShadow: {
        glow: "0 20px 60px -20px rgba(0,245,255,0.45)",
        "glow-blue": "0 20px 70px -30px rgba(59,110,255,0.55)"
      },
      blur: {
        panel: "40px"
      },
      fontFamily: {
        inter: ["var(--font-inter)", "system-ui"],
        poppins: ["var(--font-poppins)", "system-ui"]
      }
    }
  },
  plugins: []
};

export default config;
