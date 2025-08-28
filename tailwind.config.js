/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "store-primary": "#6D28D9",
        "store-secondary": "#EC4899",
        "store-success": "#10B981",
        "store-danger": "#EF4444",
        "store-accent": "#FBBF24",
        "store-warning": "#F59E0B",
        destructive: "#DC2626",
      },
      backgroundImage: {
        "gradient-hero": "linear-gradient(135deg, #6D28D9 0%, #EC4899 100%)",
        "gradient-flow":
          "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.05), transparent)",
      },
      animation: {
        "listening-pulse": "pulse 2s infinite",
        "wave-move": "waveMove 6s linear infinite",
      },
      keyframes: {
        pulse: {
          "0%, 100%": { transform: "scale(1)", opacity: 1 },
          "50%": { transform: "scale(1.2)", opacity: 0.7 },
        },
        waveMove: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-100%)" },
        },
      },
    },
  },
  plugins: [],
};
