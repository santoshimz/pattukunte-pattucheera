/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "system-ui", "-apple-system", "sans-serif"],
        display: ['"Outfit"', '"Plus Jakarta Sans"', "system-ui", "sans-serif"]
      },
      keyframes: {
        progressAnimation: {
          "0%": { width: "0%" }
        },
        shimmer: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" }
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        pop: {
          "0%": { opacity: "0", transform: "scale(0.9)" },
          "60%": { transform: "scale(1.04)" },
          "100%": { opacity: "1", transform: "scale(1)" }
        }
      },
      colors: {
        "modal-bg-dark": "#18181b",
        primary: "#09090b",
        secondary: "#fafafa",
        transparentBg: "rgba(9, 9, 11, 0.72)",
        darkComponentBg: "#27272a",
        darkComponentText: "#a1a1aa"
      },
      spacing: {
        1.25: "5px",
        2.75: "11px",
        85: "85%",
        90: "90%"
      },
      minWidth: {
        10: "2.5rem",
        33: "33.3333%",
        50: "50%",
        68: "68%",
        96: "24rem"
      },
      maxWidth: {
        82: "78%"
      },
      animation: {
        progress: "progressAnimation 1.1s cubic-bezier(0.16, 1, 0.3, 1)",
        shimmer: "shimmer 1.6s infinite",
        "fade-in-up": "fadeInUp 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        pop: "pop 0.26s cubic-bezier(0.16, 1, 0.3, 1) forwards"
      },
      zIndex: {
        1: "1"
      }
    },
    screens: {
      sm: "380px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px"
    }
  },
  plugins: []
};
