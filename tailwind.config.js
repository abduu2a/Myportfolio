/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#080D18',
        'background-secondary': '#101827',
        primary: '#4F8CFF',
        'primary-dark': '#3A6FD1',
        secondary: '#7C5CFC',
        'secondary-dark': '#5E42D1',
        text: '#F5F7FA',
        'text-muted': '#9AA7B8',
      },
      fontFamily: {
        sans: ['Raleway', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
