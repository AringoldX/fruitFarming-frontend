import type { Config } from "tailwindcss";
import animated from 'tailwindcss-animated';
const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      keyframes: {
        moveToFixed: {
          '0%': { transform: 'translate(0, 0)' },
          '100%': { transform: 'translate(var(--x), var(--y))' }, // Use CSS variables
        },
      },
      animation: {
        moveToFixed: 'moveToFixed 2s ease-out forwards',
      },
    },
  },
  plugins: [
    animated    
  ],
};

export default config;
