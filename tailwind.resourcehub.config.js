/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/app/resourcehub/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        "custom-red": {
          DEFAULT: "#922827",
          50: "#fef2f2",
          100: "#fee2e2",
          200: "#fecaca",
          300: "#fca5a5",
          400: "#f87171",
          500: "#ef4444",
          600: "#922827",
          700: "#831f1e",
          800: "#741b1a",
          900: "#651817",
          950: "#450f0f",
        },
        "custom-gold": "#FFD700",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      borderColor: {
        DEFAULT: "currentColor",
      },
      ringWidth: {
        DEFAULT: "1px",
      },
      ringColor: {
        DEFAULT: "currentColor",
      },
      boxShadow: {
        "2xs": "0 1px rgb(0 0 0 / 0.05)",
        xs: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
        sm: "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
        DEFAULT: "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
      },
      borderRadius: {
        xs: "0.125rem",
        sm: "0.25rem",
      },
    },
  },
  plugins: [],
};
