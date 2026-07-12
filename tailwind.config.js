/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: { navy: { 50: '#f3f6fa', 100: '#e4eaf2', 600: '#1e4f82', 700: '#173f69', 800: '#123352', 900: '#0c243b' } },
      boxShadow: { card: '0 12px 32px rgba(12, 36, 59, 0.07)' }
    }
  },
  plugins: []
}
