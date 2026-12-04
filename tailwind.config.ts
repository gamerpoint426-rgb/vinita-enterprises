import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}", "./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#f8f5ee",
        burgundy: "#642c3b",
        gold: "#b79a63",
      },
    },
  },
  plugins: [],
};

export default config;