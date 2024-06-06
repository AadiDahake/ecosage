import type { Config } from "tailwindcss";
import {
  fluidExtractor,
  fluidCorePlugins,
  defaultThemeScreensInRems,
  defaultThemeFontSizeInRems,
} from "fluid-tailwind";

const config: Config = {
  darkMode: "selector",
  content: {
    files: [
      "./pages/**/*.{js,ts,jsx,tsx,mdx}",
      "./components/**/*.{js,ts,jsx,tsx,mdx}",
      "./app/**/*.{js,ts,jsx,tsx,mdx}",
      "node_modules/preline/dist/*.js",
    ],
    extract: fluidExtractor(),
  },
  theme: {
    fontSize: defaultThemeFontSizeInRems,
    screens: defaultThemeScreensInRems,
    extend: {
      colors: {
        "racing-green": {
          50: "#f1f9f0",
          100: "#dff1da",
          200: "#bee2b8",
          300: "#8fcc89",
          400: "#5daf58",
          500: "#389336",
          600: "#267526",
          700: "#1e5e20",
          800: "#1a4b1b",
          900: "#163e17",
          950: "#071508",
        },
        "green-white": {
          50: "#f6f7f3",
          100: "#eceee4",
          200: "#cbd1b6",
          300: "#b3b990",
          400: "#a3a976",
          500: "#9b9c64",
          600: "#888557",
          700: "#736c4a",
          800: "#605940",
          900: "#504a37",
          950: "#2c281c",
        },
      },
      spacing: {
        18: "4.5rem",
      },
      keyframes: {
        spinUpsideDown: {
          "0%": {
            transform: "rotate(-180deg)",
          },
          "100%": {
            transform: "rotate(180deg)",
          },
        },
      },
    },
  },
  plugins: [
    require("preline/plugin"),
    require("@headlessui/tailwindcss"),
    require("@tailwindcss/typography"),
    require("tailwind-scrollbar")({ nocompatible: true }),
    fluidCorePlugins,
  ],
};
export default config;
