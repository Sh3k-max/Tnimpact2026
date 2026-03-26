/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["'Inter'", "'Plus Jakarta Sans'", "system-ui", "sans-serif"],
      },
      colors: {
        navy: {
          800: "#0f1629",
          900: "#0a0f1e",
          950: "#060a14",
        },
        accent: {
          50:  "#f0f4ff",
          100: "#dbe4ff",
          200: "#bac8ff",
          300: "#91a7ff",
          400: "#748ffc",
          500: "#5c7cfa",
          600: "#4c6ef5",
          700: "#4263eb",
          800: "#3b5bdb",
          900: "#364fc7",
        },
        mint: {
          400: "#38d9a9",
          500: "#20c997",
          600: "#12b886",
        },
      },
      boxShadow: {
        'glow':      '0 0 20px rgba(92, 124, 250, 0.15)',
        'glow-lg':   '0 0 40px rgba(92, 124, 250, 0.2)',
        'card':      '0 1px 3px rgba(0, 0, 0, 0.06), 0 1px 2px rgba(0, 0, 0, 0.04)',
        'card-hover':'0 8px 24px rgba(0, 0, 0, 0.08)',
        'sidebar':   '4px 0 24px rgba(0, 0, 0, 0.15)',
      },
    },
  },
  plugins: [],
};
