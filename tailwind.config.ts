import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "node_modules/preline/dist/*.js",
  ],
  theme: {
    extend: {
      colors: {
        "racing-green": {
          "50": "#f1f9f0",
          "100": "#dff1da",
          "200": "#bee2b8",
          "300": "#8fcc89",
          "400": "#5daf58",
          "500": "#389336",
          "600": "#267526",
          "700": "#1e5e20",
          "800": "#1a4b1b",
          "900": "#163e17",
          "950": "#071508",
        },
      },
    },
  },
  plugins: [require("preline/plugin"), require("tailwind-gradient-mask-image")],
};
export default config;
