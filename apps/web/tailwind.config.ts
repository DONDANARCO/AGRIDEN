import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        agriden: {
          soil: "#2d3748",
          leaf: "#2f855a",
          sky: "#2b6cb0",
          wheat: "#d69e2e",
          cream: "#f7fafc",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
