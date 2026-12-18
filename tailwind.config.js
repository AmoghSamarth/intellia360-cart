/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          navy: '#141928',
          blue: '#2563EB',
          indigo: '#5B6CF9',
          violet: '#7C3AED',
          mint: '#10B981',
          mintBg: '#E7F8F1',
          canvas: '#F4F6FB',
          border: '#E6EAF2',
        },
      },
      boxShadow: {
        card: '0 2px 12px rgba(20, 25, 40, 0.04)',
        dropdown: '0 10px 25px -5px rgba(20, 25, 40, 0.14), 0 4px 10px -4px rgba(20, 25, 40, 0.08)',
      },
    },
  },
  plugins: [],
};
