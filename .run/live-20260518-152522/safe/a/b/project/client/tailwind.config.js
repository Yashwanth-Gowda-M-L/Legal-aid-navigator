/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B1F3A",
        navy: "#102A4C",
        teal: "#11A6A0",
        aqua: "#E6FFFB",
        parchment: "#F8F5EE",
        gold: "#D8A31A"
      },
      boxShadow: {
        soft: "0 18px 60px rgba(11, 31, 58, 0.12)",
        glow: "0 16px 40px rgba(17, 166, 160, 0.22)"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "Segoe UI", "sans-serif"]
      }
    }
  },
  plugins: []
};
