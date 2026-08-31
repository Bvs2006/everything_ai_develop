import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: "#09090B", // pure obsidian black
          panel: "#121216",  // dark slate panel
          panel2: "#18181D", // hover panel
          border: "#27272E", // refined border
          card: "#0E0E12",
        },
        ink: {
          DEFAULT: "#F4F4F5", // crisp white
          muted: "#A1A1AA",  // silver zinc
          faint: "#71717A",  // muted graphite
        },
        // Modern Monochrome System
        white: "#FFFFFF",
        black: "#000000",
        monochrome: {
          50: "#FAFAFA",
          100: "#F4F4F5",
          200: "#E4E4E7",
          300: "#D4D4D8",
          400: "#A1A1AA",
          500: "#71717A",
          600: "#52525B",
          700: "#3F3F46",
          800: "#27272A",
          900: "#18181B",
          950: "#09090B",
        },
        // Backward-compatible token mappings with monochrome styling
        amber: {
          DEFAULT: "#FFFFFF", // primary CTA is crisp white
          soft: "#27272A",
        },
        cyan: {
          DEFAULT: "#E4E4E7", // links / tags are sleek silver
          soft: "#18181B",
        },
        good: "#22C55E",
        warn: "#EAB308",
        bad: "#EF4444",
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        sans: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      borderRadius: {
        sm: "4px",
        md: "8px",
        lg: "12px",
      },
      boxShadow: {
        panel: "0 1px 0 0 rgba(255,255,255,0.06) inset, 0 8px 24px -12px rgba(0,0,0,0.8)",
        glow: "0 0 24px -4px rgba(255,255,255,0.12)",
      },
      backgroundImage: {
        grid: "linear-gradient(to right, #ffffff08 1px, transparent 1px), linear-gradient(to bottom, #ffffff08 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "32px 32px",
      },
      keyframes: {
        blink: { "0%,49%": { opacity: "1" }, "50%,100%": { opacity: "0" } },
      },
      animation: {
        blink: "blink 1s step-end infinite",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
