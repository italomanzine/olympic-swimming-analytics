import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#009c3b", // Brasil Green (Official shade roughly)
        secondary: "#ffdf00", // Brasil Yellow
        gold: "#D4AF37", // Metallic Gold
        dark: "#1e293b",
      },
    },
  },
  plugins: [],
};
export default config;
