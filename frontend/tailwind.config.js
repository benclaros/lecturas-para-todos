/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        tinta: {
          50: '#f4f7f4',
          100: '#e3ebe4',
          700: '#1f4d45',
          800: '#163832',
          900: '#0f2824',
        },
        papel: '#f6f1e7',
        oro: '#c4a35a',
        cobre: '#b85c38',
      },
      fontFamily: {
        serif: ['"Libre Baskerville"', 'Georgia', 'serif'],
        sans: ['"Source Sans 3"', 'Segoe UI', 'sans-serif'],
      },
      boxShadow: {
        libro: '0 12px 30px rgba(15, 40, 36, 0.12)',
      },
    },
  },
  plugins: [],
};
