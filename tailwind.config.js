/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./public/**/*.html"],
  theme: {
    extend: {
      colors: {
        ink: "#011627",
        panel: "#0b2436",
        line: "#1d3b57",
        muted: "#637777",
        teal: "#7fdbca",
        keyword: "#c792ea",
        prop: "#82aaff",
        str: "#addb67",
        num: "#f78c6c",
        func: "#ffcb8b",
      },
      fontFamily: {
        mono: ['"Fira Code"', "monospace"],
      },
    },
  },
  plugins: [],
};
