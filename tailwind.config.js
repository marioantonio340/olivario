/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        carbon: '#0E1213',
        surface: '#151B1C',
        'surface-deep': '#101516',
        mineral: '#222C2E',
        petrol: '#38A39D',
        'petrol-hover': '#2F8F89',
        'petrol-deep': '#1E4D4B',
        'petrol-tint': '#132626',
        'petrol-border': '#214544',
        ice: '#F2F5F5',
        'slate-mineral': '#95A3A6',
      },
      fontFamily: {
        display: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
