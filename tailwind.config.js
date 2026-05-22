/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        nostic: {
          cream: '#FFFDD0',
          peach: '#FFD1B3',
          pink: '#FFB7B2',
          mint: '#E8F5E9',
          lavender: '#E1BEE7',
          strawberry: '#FF4081',
          obsidian: '#0B0C10',
          midnight: '#1F2833',
          neonCyan: '#00F2FE',
          neonPink: '#F35588',
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'glass-light': '0 8px 32px 0 rgba(31, 38, 135, 0.07)',
        'glass-dark': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      }
    },
  },
  plugins: [],
}
