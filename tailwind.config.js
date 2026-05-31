/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["'Inter'", "system-ui", "sans-serif"],
      },
      colors: {
        bg: "#0f0f13",
        surface: "#16161e",
        card: "#1c1c28",
        border: "#2a2a3a",
        purple: { DEFAULT: "#6f4ceb", hover: "#7d5ef0", dim: "rgba(111,76,235,0.12)" },
        muted: "#8080a0",
        subtle: "#3a3a52",
      },
    },
  },
  plugins: [],
};
