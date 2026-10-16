import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

/**
 * Baseten design tokens — extracted 1:1 from www.baseten.co production CSS.
 * Every utility the reference site emits carries `!important` (their build sets
 * `important: true`), which we replicate here for cascade fidelity.
 */

type Ramp = {
  size: string;
  line: string;
  tracking?: string;
  weight: 400 | 600;
};

const RAMP: Record<string, Ramp> = {
  // Desktop / md+
  "r-h0": { size: "5.5rem", line: "5rem", tracking: "-.02em", weight: 600 },
  "r-h1-reg": { size: "4rem", line: "4.375rem", tracking: "-.03em", weight: 400 },
  "r-h1-semi": { size: "4rem", line: "4.375rem", tracking: "-.03em", weight: 600 },
  "r-h2-reg": { size: "3rem", line: "3.75rem", tracking: "-.03em", weight: 400 },
  "r-h2-semi": { size: "3rem", line: "3.75rem", tracking: "-.03em", weight: 600 },
  "r-h3-reg": { size: "2rem", line: "2.75rem", tracking: "-.04em", weight: 400 },
  "r-h3-semi": { size: "2rem", line: "2.75rem", tracking: "-.04em", weight: 600 },
  "r-h4-reg": { size: "1.5rem", line: "2rem", tracking: "-.02em", weight: 400 },
  "r-h4-semi": { size: "1.5rem", line: "2rem", tracking: "-.02em", weight: 600 },
  "r-h5-reg": { size: "1.125rem", line: "1.5rem", weight: 400 },
  "r-h5-semi": { size: "1.125rem", line: "1.5rem", weight: 600 },
  "r-pl-reg": { size: "1rem", line: "1.5rem", weight: 400 },
  "r-pl-semi": { size: "1rem", line: "1.5rem", weight: 600 },
  "r-pm-reg": { size: ".875rem", line: "1.5rem", weight: 400 },
  "r-pm-semi": { size: ".875rem", line: "1.5rem", weight: 600 },
  "r-ps-reg": { size: "1rem", line: "1.5rem", weight: 400 },
  "r-ps-semi": { size: "1rem", line: "1.375rem", weight: 600 },
  "r-detail-reg": { size: "1rem", line: "1.25rem", tracking: "-.02em", weight: 400 },
  "r-detail-semi": { size: "1rem", line: "1.25rem", tracking: "-.02em", weight: 600 },
  "r-label-l": { size: "1rem", line: "1.5rem", tracking: "-.02em", weight: 400 },
  "r-label-m": { size: ".875rem", line: "1.125rem", tracking: "-.02em", weight: 400 },
  // Mobile
  "r-h0-mobile": { size: "3.75rem", line: "4rem", tracking: "-.03em", weight: 600 },
  "r-h1-mobile-reg": { size: "2.75rem", line: "3.375rem", tracking: "-.03em", weight: 400 },
  "r-h1-mobile-semi": { size: "2.75rem", line: "3rem", tracking: "-.03em", weight: 600 },
  "r-h2-mobile-reg": { size: "2.125rem", line: "2.5rem", tracking: "-.02em", weight: 400 },
  "r-h2-mobile-semi": { size: "2.125rem", line: "2.5rem", tracking: "-.02em", weight: 600 },
  "r-h3-mobile-reg": { size: "1.375rem", line: "1.625rem", tracking: "-.02em", weight: 400 },
  "r-h3-mobile-semi": { size: "1.375rem", line: "1.625rem", tracking: "-.02em", weight: 600 },
  "r-h4-mobile-reg": { size: "1.25rem", line: "1.375rem", tracking: "-.02em", weight: 400 },
  "r-h5-mobile-reg": { size: "1rem", line: "1.125rem", weight: 400 },
  "r-h5-mobile-semi": { size: "1rem", line: "1.125rem", weight: 600 },
  "r-pl-mobile-reg": { size: "1rem", line: "1.5rem", weight: 400 },
  "r-pl-mobile-semi": { size: "1rem", line: "1.5rem", weight: 600 },
  "r-pm-mobile-reg": { size: ".875rem", line: "1.5rem", weight: 400 },
  "r-pm-mobile-semi": { size: ".875rem", line: "1.5rem", weight: 600 },
  "r-ps-mobile-reg": { size: "1rem", line: "1.5rem", weight: 400 },
  "r-ps-mobile-semi": { size: ".75rem", line: "1.5rem", weight: 600 },
  "r-detail-mobile-reg": { size: ".875rem", line: "1.5rem", tracking: "-.02em", weight: 400 },
  "r-detail-mobile-semi": { size: ".875rem", line: "1.5rem", tracking: "-.02em", weight: 600 },
  "r-label-mobile-l": { size: ".875rem", line: "1.5", tracking: "-.02em", weight: 400 },
  "r-label-mobile-m": { size: ".75rem", line: "1.5", tracking: "-.02em", weight: 400 },
};

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  important: true,
  theme: {
    extend: {
      colors: {
        "b-bgreen": {
          100: "#F4FEF9",
          200: "#D1FAE2",
          300: "#75F1A8",
          500: "#19E76E",
          600: "#14B958",
          700: "#0F8B42",
          800: "#0A5C2C",
        },
        "b-fills": {
          100: "#FFFFFF",
          200: "#F5F8F4",
          700: "#0E0E0E",
          800: "#000000",
        },
        "b-neutral": {
          100: "#F0F5EE",
          200: "#E1EADD",
          300: "#CDDCC7",
          400: "#B9C6B3",
          500: "#A4B09F",
          600: "#909A8B",
          700: "#676E64",
          800: "#525850",
        },
        "b-grey": {
          100: "#E6E6E6",
          200: "#CCCCCC",
          300: "#B3B3B3",
          500: "#666666",
          600: "#4D4D4D",
          700: "#333333",
        },
        "ascii-line": "#CDC8C7",
      },
      fontFamily: {
        mono: ["var(--font-chivo-mono)", "monospace"],
        neue: ["var(--font-neue-alte-grotesk)"],
        sans: ["var(--font-neue-alte-grotesk)"],
      },
      spacing: {
        "9": "2.25rem",
      },
      transitionTimingFunction: {
        "baseten": "cubic-bezier(0.5,0.2,0.4,1)",
      },
      outlineColor: {
        "b-fills-800": "#000000",
      },
    },
  },
  plugins: [
    plugin(({ addUtilities }) => {
      const utilities: Record<string, Record<string, string>> = {};
      for (const [name, r] of Object.entries(RAMP)) {
        utilities[`.text-${name}`] = {
          fontSize: r.size,
          lineHeight: r.line,
          fontWeight: String(r.weight),
          ...(r.tracking ? { letterSpacing: r.tracking } : {}),
        };
      }
      addUtilities(utilities);
    }),
  ],
};

export default config;
