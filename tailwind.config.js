/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#C9A227',
          light: '#E5C76B',
          deep: '#A88418',
          soft: '#F6EED3',
        },
        ivory: '#FAFAF8',
        obsidian: '#151515',
        muted: '#777777',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        luxury: '0 24px 60px -24px rgba(21, 21, 21, 0.10)',
        goldGlow: '0 18px 42px -16px rgba(201, 162, 39, 0.35)',
        card: '0 10px 30px -15px rgba(21, 21, 21, 0.08)',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #C9A227 0%, #E5C76B 52%, #B58E1E 100%)',
        'gold-sheen': 'linear-gradient(120deg, rgba(201,162,39,0.12) 0%, rgba(229,199,107,0.04) 50%, rgba(255,255,255,0) 100%)',
      },
    },
  },
  plugins: [],
};
