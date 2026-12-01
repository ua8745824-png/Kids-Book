/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: '#FDFCF9',
          100: '#FAF8F3',
          200: '#F3EFE4',
          300: '#E8E0CE',
        },
        emerald: {
          primary: '#047857',
          deep: '#065F46',
          soft: '#ECFDF5',
        },
        gold: {
          muted: '#D97706',
          warm: '#B45309',
          light: '#FEF3C7',
        },
        night: {
          bg: '#0B1312',
          surface: '#111D1B',
          card: '#162623',
          border: '#233B36',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
        arabic: ['"Scheherazade New"', '"Amiri"', '"Noto Naskh Arabic"', 'serif'],
        arabicNaskh: ['"Noto Naskh Arabic"', '"Amiri"', 'serif'],
        urdu: ['"Noto Nastaliq Urdu"', '"Noto Naskh Arabic"', 'serif'],
      },
      boxShadow: {
        soft: '0 4px 24px -4px rgba(4, 120, 87, 0.08)',
        gold: '0 4px 20px -4px rgba(217, 119, 6, 0.18)',
      },
    },
  },
  plugins: [],
};
