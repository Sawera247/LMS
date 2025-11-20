/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#682653",
        light: "#f1f1f1",
        soft: "#fafafa",
        grayish: "#aeaeb1",
        accent: "#a07798",
        deep: "#5a1844",
      },
      fontFamily: {
        elms: ["Elms Sans", "sans-serif"],
        jost: ["Jost", "sans-serif"],
        lora: ["Lora", "serif"],
        syriac: ["Noto Sans Syriac", "sans-serif"],
        playwrite: ["Playwrite CZ", "serif"],
      },
    },
  },
  plugins: [],
};
