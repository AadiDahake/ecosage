import fluid, { extract, fontSize, screens } from "fluid-tailwind";
import type { Config } from "tailwindcss";

const config = {
  darkMode: ["class"],
  content: {
    files: [
      "./pages/**/*.{ts,tsx}",
      "./components/**/*.{ts,tsx}",
      "./app/**/*.{ts,tsx}",
      "./src/**/*.{ts,tsx}",
      "node_modules/preline/dist/*.js",
    ],
    extract,
  },
  prefix: "",
  theme: {
    fontSize: {
      ...fontSize,
      "3.5xl": ["2.0625rem", { lineHeight: "2.375rem" }],
    },
    screens: screens,
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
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
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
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
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
      fontFamily: {
        scandia: ["var(--font-scandia)"],
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
    require("preline/plugin"),
    require("@headlessui/tailwindcss"),
    require("@tailwindcss/typography"),
    require("tailwind-scrollbar")({ nocompatible: true }),
    fluid,
  ],
} satisfies Config;

export default config;
