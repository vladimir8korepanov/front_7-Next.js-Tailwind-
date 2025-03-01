import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#000000", // Прямое значение
        foreground: "#ffffff",
        primary: "#ff5733",
        secondary: "#33ff57",
        customGray: "#F5F5F5",
        'dark-overlay': 'rgba(0, 0, 0, 0.6)',
        'glass-panel': 'rgba(255, 255, 255, 0.1)',
      },
      fontFamily: {
        tanako: ["Tanako Gaichi Regular", "sans-serif"], // Мой шрифт
      },
      fontSize: {
        "custom-small": "0.8rem",
        "custom-large": "2.5rem",
      },
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        "2xl": "1536px",
        "3xl": "1920px",
      },
      spacing: {
        "128": "32rem",
        "144": "36rem",
      },
      animation: {
        "fade-in": "fadeIn 1s ease-in-out",
        "slide-up": "slideUp 0.5s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
      boxShadow: {
        'drift-card': '0 4px 6px -1px rgba(0, 0, 0, 0.3)',
        'button-hover': '0 8px 12px -2px rgba(0, 0, 0, 0.4)'
      }
    },
  },
  plugins: [
    require("@tailwindcss/forms"),
    require("@tailwindcss/aspect-ratio"),
  ],
} satisfies Config;
