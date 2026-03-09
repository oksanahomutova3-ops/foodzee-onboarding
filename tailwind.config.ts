import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        fz: {
          black: "#000000",
          white: "#ffffff",
          green: "#00ce00",
          gray: "#f1f1f1",
          "gray-2": "#3f3f3f",
          "gray-3": "#8a8a8a",
          purple: "#b502d9",
        },
      },
      fontFamily: {
        inter: ["Inter", "sans-serif"],
      },
      borderRadius: {
        card: "12px",
        button: "30px",
      },
    },
  },
  plugins: [],
};

export default config;
