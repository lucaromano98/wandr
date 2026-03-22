/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg:       '#141210',
        surface:  '#1F1A12',
        surface2: '#261e10',
        border:   '#3a2e1a',
        accent:   '#F59E0B',
        'accent-dim': '#c47d08',
        text:     '#F5F0E8',
        muted:    '#D4C9A8',
        subtle:   '#8a7a5a',
      },
      fontFamily: {
        sans:    ['DM Sans', 'sans-serif'],
        display: ['Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
}

