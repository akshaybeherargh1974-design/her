/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'valentine-red': '#ff4d6d',
        'valentine-pink': '#ff85a1',
        'valentine-light': '#fff0f3',
      },
    },
  },
  plugins: [],
}