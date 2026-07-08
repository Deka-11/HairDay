/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    fontFamily: {
      sans: ['Catamaran', 'sans-serif'],
    },
    extend: {
      colors: {
        // Produto (Amarelo)
        yellow: {
          light: '#DBC170',
          DEFAULT: '#B9952E',
          dark: '#846F2E',
        },
        // Base (Cinza)
        gray: {
          50: '#F5F4F5',
          100: '#B2AFB6',
          200: '#98959D',
          300: '#7A767F',
          400: '#4A4853',
          500: '#34323A',
          600: '#2A2830',
          700: '#22212A',
          800: '#1B1A22',
          900: '#15141C',
        },
      },
    },
  },
  plugins: [],
};
