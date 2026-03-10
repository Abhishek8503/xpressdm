import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Nacelle", "sans-serif"],
      },
      colors: {
        brand: {
          orange: "#FF5F2D",
          purple: "#BF35FF",
        },
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #FF5F2D, #BF35FF)",
      },
    },
  },
  plugins: [],
};

export default config;
