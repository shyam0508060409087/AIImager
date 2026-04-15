import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        museum: {
          dark: "#0F0E0D",
          charcoal: "#1A1A1A",
          gold: "#C9A96E",
          parchment: "#F5F5DC",
        }
      },
      fontFamily: {
        sans: ['var(--font-dm-sans)'],
        display: ['var(--font-cormorant)'],
      },
    },
  },
  plugins: [],
};
export default config;
