/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#22d3ee",   // Cyan
        accent: "#c026d3",    // Purple
      },
    },
  },
  plugins: [],
}