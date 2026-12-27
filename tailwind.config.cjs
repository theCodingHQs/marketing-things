/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Brand red, taken from the Marketing Things logo
        brand: {
          50: '#FFF4F4',
          100: '#FFE3E4',
          200: '#FFC9CB',
          300: '#FF9EA2',
          400: '#FB5F66',
          500: '#F22B34',
          600: '#E50914', // Logo red
          700: '#B8070F',
          800: '#9B0610',
          900: '#7A0A11',
          950: '#430306',
        },
        // Neutral text and borders
        ink: {
          200: '#E5E5E5',
          600: '#595959',
          700: '#404040',
          900: '#1A1A1A',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        }
      },
      animation: {
        marquee: 'marquee 60s linear infinite',
        float: 'float 4s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}
