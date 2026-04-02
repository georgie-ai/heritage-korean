import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      colors: {
        warm: {
          bg: "#FFFBF5",
          text: "#1C1917",
          muted: "#78716C",
          border: "#E7E5E4",
          accent: "#92400E",
          "accent-hover": "#78350F",
          "accent-light": "#FEF3C7",
        },
      },
    },
  },
  plugins: [],
};

export default config;
