/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          blue:    '#1B4FA8',
          dark:    '#0D2B5E',
          cyan:    '#00B4D8',
          gold:    '#FFD700',
          surface: '#070D1A',
          card:    '#0D1929',
          border:  '#1A2C4E',
        },
      },
      animation: {
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
        'shimmer':    'shimmer 2s infinite',
        'float':      'float 3s ease-in-out infinite',
      },
      keyframes: {
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(27,79,168,0.3)' },
          '50%':      { boxShadow: '0 0 50px rgba(27,79,168,0.7), 0 0 80px rgba(0,180,216,0.3)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-6px)' },
        },
      },
    },
  },
  plugins: [],
}
