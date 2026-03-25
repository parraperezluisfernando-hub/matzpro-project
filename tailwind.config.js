/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        matz: {
          bg: '#08080F',
          card: '#111119',
          elevated: '#18182A',
          copper: '#C17840',
          'copper-light': '#D4915A',
          'copper-glow': '#E8A86D',
          tan: '#D4A574',
          cream: '#F5EDE4',
          gray: '#7A7A8E',
          'gray-light': '#A0A0B2',
        },
      },
      fontFamily: {
        outfit: ['Outfit', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease forwards',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
