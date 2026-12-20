/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        reef: { 950: '#07262c', 900: '#0b3a43', 700: '#16626b', 500: '#2a9d9a', 100: '#d9f0ee', 50: '#eef8f7' },
        clown: { 500: '#f2762e', 600: '#d95f1a', 100: '#fde6d4' },
        sand: '#f7f3ea',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        body: ['Figtree', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        rise: {
          '0%': { transform: 'translateY(0) scale(0.6)', opacity: '0' },
          '15%': { opacity: '0.7' },
          '100%': { transform: 'translateY(-110vh) scale(1)', opacity: '0' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        pellet: {
          '0%': { transform: 'translateY(-16px) scale(0.8)', opacity: '0' },
          '20%': { opacity: '0.9' },
          '80%': { opacity: '0.9' },
          '100%': { transform: 'translateY(110px) scale(1)', opacity: '0' },
        },
        bob: {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px)' },
          '50%': { transform: 'translateY(-10px) translateX(4px)' },
        },
      },
      animation: {
        rise: 'rise linear infinite',
        'fade-up': 'fadeUp 0.65s cubic-bezier(0.22, 1, 0.36, 1) both',
        'float-slow': 'floatSlow 5s ease-in-out infinite',
        marquee: 'marquee 28s linear infinite',
        pellet: 'pellet 3.4s ease-in infinite',
        bob: 'bob 4.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
