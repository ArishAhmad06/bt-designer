/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
    './src/components/**/*.{js,jsx,ts,tsx}',
    './src/pages/**/*.{js,jsx,ts,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: 'var(--color-background)',
        surface: 'var(--color-surface)',
        raised: 'var(--color-raised)',
        text: 'var(--color-text)',
        muted: 'var(--color-muted)',
        border: 'var(--color-border)',
        accent: 'var(--color-accent)',

        gold: {
          DEFAULT: '#C9A227',
          hover: '#E3C566',
          muted: '#8A6D16',
          10: 'rgba(201, 162, 39, 0.10)',
          20: 'rgba(201, 162, 39, 0.20)',
          30: 'rgba(201, 162, 39, 0.30)',
          50: 'rgba(201, 162, 39, 0.50)',
        },
        zinc: {
          950: '#0A0A0A',
          900: '#111111',
          800: '#1A1A1A',
          700: '#242424',
          600: '#343434',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'Cambria', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      spacing: {
        14: '3.5rem',
        18: '4.5rem',
        20: '5rem',
        24: '6rem',
        28: '7rem',
      },
    },
  },
  plugins: [
    require('tailwindcss-animate'),
    // Add custom plugin for gold gradient
    function ({ addUtilities }) {
      addUtilities({
        '.bg-gold-gradient': {
          'background': 'linear-gradient(135deg, #C9A227 0%, #E3C566 100%)',
        },
        '.text-gold-gradient': {
          'background': 'linear-gradient(135deg, #C9A227 0%, #E3C566 100%)',
          '-webkit-background-clip': 'text',
          '-webkit-text-fill-color': 'transparent',
          'background-clip': 'text',
        },
      }, ['gold-gradient']);
    },
  ],
}