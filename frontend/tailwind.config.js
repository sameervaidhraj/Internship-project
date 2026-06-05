/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#020617'
        }
      },
      boxShadow: {
        glow: '0 20px 80px rgba(59, 130, 246, 0.25)'
      }
    }
  },
  plugins: []
};
