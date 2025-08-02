/** @type {import('tailwindcss').Config} */
import daisyui from "daisyui";
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [daisyui],
  daisyui: {
    themes: {
      mytheme: {
        primary: "#E76F51",
        secondary: "rgba(231, 111, 81, 0.1)",
        accent: "#1dcdbc",
        neutral: "#2b3440",
        "base-100": "#ffffff",
        info: "#3abff8",
        success: "#36d399",
        warning: "#fbbd23",
        error: "#f87272",
      },
    },
    darkTheme: "dark",
    base: true,
    styled: true,
    utils: true,
    rtl: true,
  },
};
