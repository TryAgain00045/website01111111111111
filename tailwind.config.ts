import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          green: "#065f46", // Deep forest green
          accent: "#10b981", // Vibrant agritech green
          dark: "#064e3b",
          light: "#d1fae5",
          text: "#1e293b",
          muted: "#64748b",
        },
        bg: {
          beige: "#fdfbf7", // Soft earthy beige
          white: "#ffffff",
          subtle: "#f8fafc", // Off-white
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
        'lift': '0 10px 40px -10px rgba(6, 95, 70, 0.1)',
      },
      transitionDuration: {
        '250': '250ms', // Enforcing <300ms transitions
      }
    },
  },
  plugins: [],
};

export default config;
