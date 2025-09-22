/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f8fafc',
          100: '#eef2f7',
          200: '#dfe7f0',
          300: '#c9d6e5',
          400: '#9fb6cf',
          500: '#6f90b6',
          600: '#4c739f',
          700: '#385a82',
          800: '#2e4867',
          900: '#263b55'
        }
      }
    }
  },
  plugins: [require('@tailwindcss/typography')]
};


