import type { Config } from "tailwindcss";

/**
 * Palette values are declared as static colors (not CSS variables) so that
 * Tailwind opacity modifiers such as `bg-sums-ink/10` compile correctly.
 * The matching CSS variables live in globals.css for raw-CSS usage.
 */
const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        sums: {
          bg: "#e9e6df",
          paper: "#f5f3ee",
          ink: "#171614",
          "ink-2": "rgba(23, 22, 20, 0.64)",
          "ink-3": "rgba(23, 22, 20, 0.22)",
          line: "rgba(23, 22, 20, 0.13)",
          acc: "#ff4a12",
          "acc-2": "#e03704",
          "acc-soft": "rgba(255, 74, 18, 0.1)",
          aqua: "#7ad7cc",
          dark: "#12110f",
          "dark-surface": "#1b1a17",
          "dark-ink": "#f2efe8",
          "dark-2": "rgba(242, 239, 232, 0.62)",
          "dark-line": "rgba(242, 239, 232, 0.13)",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Space Grotesk", "sans-serif"],
        sans: ["var(--font-body)", "Plus Jakarta Sans", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Instrument Serif", "Georgia", "serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "ui-monospace", "monospace"],
      },
      transitionTimingFunction: {
        sums: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      boxShadow: {
        premium: "0 34px 90px -40px rgba(18, 17, 15, 0.45)",
        "premium-sm": "0 18px 48px -26px rgba(18, 17, 15, 0.32)",
        accent: "0 24px 70px -24px rgba(255, 74, 18, 0.55)",
      },
    },
  },
  plugins: [],
};

export default config;
