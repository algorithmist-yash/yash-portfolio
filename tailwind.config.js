/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0B0F14",
        surface: "rgba(255,255,255,0.05)",
        border: "rgba(255,255,255,0.1)",
        accent: "#22D3EE",
        muted: "#9CA3AF",
      },
    },
  },
  plugins: [],
};

