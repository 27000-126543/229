/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        primary: {
          50: '#F0F7F5',
          100: '#D1E6DF',
          200: '#A2CDC2',
          300: '#74B4A5',
          400: '#459B88',
          500: '#17826B',
          600: '#0D5D4D',
          700: '#0A4A3D',
          800: '#08382E',
          900: '#05251F',
        },
        accent: {
          50: '#FFF3EB',
          100: '#FFD9C2',
          200: '#FFBF99',
          300: '#FFA570',
          400: '#FF8A3D',
          500: '#FF7014',
          600: '#CC5A10',
          700: '#99430C',
          800: '#662D08',
          900: '#331604',
        },
        dark: {
          50: '#F5F5F7',
          100: '#E0E0E5',
          200: '#BFC0CC',
          300: '#9EA1B2',
          400: '#7E8299',
          500: '#5D627F',
          600: '#3D4366',
          700: '#1A1A2E',
          800: '#141425',
          900: '#0E0E1C',
        },
      },
      fontFamily: {
        sans: ['Noto Sans SC', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'slide-in-right': 'slideInRight 0.3s ease-out',
        'fade-in-up': 'fadeInUp 0.5s ease-out',
      },
      keyframes: {
        slideInRight: {
          '0%': { transform: 'translateX(100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        fadeInUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
