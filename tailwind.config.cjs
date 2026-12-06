/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      opacity: { 15: "0.15", 35: "0.35", 45: "0.45", 55: "0.55", 65: "0.65", 85: "0.85" },
      colors: {
        ink: "#0B0710",
        plum: "#150D1B",
        "plum-2": "#1E1326",
        primary: "#FF7A50",
        secondary: "#FFB578",
        accent: "#E8456F",
        "accent-pink": "#E8456F",
        cream: "#FFF3E8",
        mint: "#7BE0B5",
      },
      fontFamily: {
        display: ["'Bricolage Grotesque'", "Inter", "sans-serif"],
        inter: ["Inter", "sans-serif"],
      },
      boxShadow: {
        glow: "0 10px 40px -10px rgba(255, 122, 80, 0.55)",
        "glow-lg": "0 30px 80px -20px rgba(232, 69, 111, 0.45)",
        card: "0 20px 60px -25px rgba(0, 0, 0, 0.7)",
      },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        "spin-slow": { to: { transform: "rotate(360deg)" } },
        shimmer: { "0%": { backgroundPosition: "0% 50%" }, "100%": { backgroundPosition: "200% 50%" } },
      },
      animation: {
        marquee: "marquee 30s linear infinite",
        "marquee-slow": "marquee 45s linear infinite",
        "spin-slow": "spin-slow 18s linear infinite",
        shimmer: "shimmer 6s linear infinite",
      },
    },
    screens: {
      xs: "480px",
      sm: "640px",
      md: "900px",
      lg: "1200px",
      xl: "1440px",
    },
  },
  plugins: [],
};
