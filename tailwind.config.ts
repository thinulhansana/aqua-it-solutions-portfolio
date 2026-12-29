import type { Config } from "tailwindcss";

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
          bg: "var(--sums-bg)",
          paper: "var(--sums-paper)",
          ink: "var(--sums-ink)",
          "ink-2": "var(--sums-ink-2)",
          "ink-3": "var(--sums-ink-3)",
          line: "var(--sums-line)",
          acc: "var(--sums-acc)",
          dark: "var(--sums-dark)",
          "dark-ink": "var(--sums-dark-ink)",
          "dark-2": "var(--sums-dark-2)",
          "dark-line": "var(--sums-dark-line)",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Space Grotesk", "sans-serif"],
        sans: ["var(--font-body)", "Plus Jakarta Sans", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "ui-monospace", "monospace"],
      },
      transitionTimingFunction: {
        sums: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
