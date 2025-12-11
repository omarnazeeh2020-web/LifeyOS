/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        stone: {
          50: '#FDFCF8',
          100: '#F5F0E6',
          200: '#E6DAC4',
          300: '#D5C2A5',
          400: '#B09B7B',
          500: '#8C785D',
          600: '#6E5D46',
          700: '#524432',
          800: '#3A3023',
          900: '#241D14',
        },
      },
    },
  },
  plugins: [],
}