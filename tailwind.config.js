/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        brand: {
          50: "#FFF4EC",
          100: "#FFE5D3",
          200: "#FFC8A1",
          300: "#FFAA70",
          400: "#FF8D40",
          500: "#FF7A45",
          600: "#E86530",
          700: "#BF4E20",
          800: "#8A3A18",
          900: "#5C2610",
        },
        cream: {
          50: "#FFFBF5",
          100: "#FFF8F0",
          200: "#FFEFD8",
          300: "#FFE4BD",
        },
        status: {
          approved: "#7BC47F",
          waitlist: "#F6C453",
          rejected: "#E88080",
        },
      },
      fontFamily: {
        display: ['"Noto Serif SC"', '"Source Han Serif SC"', "serif"],
        sans: ['"PingFang SC"', '"Hiragino Sans GB"', '"Microsoft YaHei"', "sans-serif"],
      },
      boxShadow: {
        card: "0 4px 20px -4px rgba(255, 122, 69, 0.15)",
        hover: "0 8px 30px -6px rgba(255, 122, 69, 0.25)",
      },
      animation: {
        "shake": "shake 0.5s cubic-bezier(.36,.07,.19,.97) both",
        "fade-in": "fadeIn 0.4s ease-out",
        "slide-up": "slideUp 0.4s ease-out",
      },
      keyframes: {
        shake: {
          "10%, 90%": { transform: "translateX(-1px)" },
          "20%, 80%": { transform: "translateX(2px)" },
          "30%, 50%, 70%": { transform: "translateX(-4px)" },
          "40%, 60%": { transform: "translateX(4px)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
