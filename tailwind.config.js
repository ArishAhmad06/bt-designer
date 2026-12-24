/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
    './src/components/**/*.{js,jsx,ts,tsx}',
    './src/pages/**/*.{js,jsx,ts,tsx}',
  ],
  darkMode: 'class', // Support dark mode via class
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: 'hsl(210, 85%, 60%)',
          light: 'hsl(210, 85%, 80%)',
          dark: 'hsl(210, 85%, 40%)',
          veryLight: 'hsl(210, 85%, 95%)',
        },
        zinc: {
          950: 'hsl(0, 0%, 10%)',
          900: 'hsl(0, 0%, 8%)',
          800: 'hsl(0, 0%, 12%)',
        },
      },
      fontFamily: {
        display: ['-serif', 'Georgia', 'Cambria', 'serif'],
        body: ['sans-serif'],
      },
    },
  },
  plugins: [
    require('tailwindcss-animate'),
    // Add custom plugin for gold gradient
    function ({ addUtilities }) {
      addUtilities({
        '.bg-gold-gradient': {
          'background': 'linear-gradient(135deg, #d4a017 0%, #f5e067 100%)',
        },
        '.text-gold-gradient': {
          'background': 'linear-gradient(135deg, #d4a017 0%, #f5e067 100%)',
          '-webkit-background-clip': 'text',
          '-webkit-text-fill-color': 'transparent',
        },
      }, ['gold-gradient']);
    },
  ],
}