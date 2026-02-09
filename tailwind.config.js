import { nextui } from "@nextui-org/react";

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@nextui-org/theme/dist/**/*.{js,ts,jsx,tsx}", //NextUi requirement lol
  ],
  theme: {
    extend: {
      fontFamily: {
        dance: "'Dancing Script Variable', cursive",
        kalam: "'Kalam', cursive",
        spectral: "'Spectral', serif",
      },
      colors: {
        "lux-blue": "rgb(8 44 68)",
      },
    },
  },
  darkMode: "class", //NextUi requirement
  plugins: [nextui()],
};
