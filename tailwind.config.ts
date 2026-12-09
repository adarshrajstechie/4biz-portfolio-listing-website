import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#122048",
          50: "#EEF2FA",
          100: "#D5DFF2",
          200: "#ACC0E5",
          300: "#7E9AD4",
          400: "#5274C0",
          500: "#31519E",
          600: "#223A78",
          700: "#192B5B",
          800: "#122048",
          900: "#0B142E",
        },
      },
    },
  },
  plugins: [],
};

export default config;
