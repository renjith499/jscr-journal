/** @type {import('tailwindcss').Config} */
import colors from "tailwindcss/colors";

export default {
  darkMode: "class",
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}",
    "./articles/**/*.{md,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#39322E",
        accent: "#803C39",
        paper: "#FCFBF9",
        ink: "#302E2A",
        slate: colors.stone,
      },
      fontFamily: {
        sans: ["Inter", "Poppins", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["Merriweather", "Georgia", "ui-serif", "serif"],
      },
      boxShadow: {
        soft: "0 18px 45px rgba(44, 38, 31, 0.08)",
        card: "0 12px 28px rgba(44, 38, 31, 0.06)",
      },
    },
  },
  plugins: [],
};
