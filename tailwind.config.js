/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        onyx: {
          DEFAULT: '#0A090C',
          50: '#262429',
          100: '#1F1D22',
          200: '#18171B',
          300: '#141316',
          400: '#0F0E12',
          500: '#0A090C',
          600: '#070608',
          700: '#050406',
          800: '#030204',
          900: '#010102',
        },
        brand: {
          red: '#FF0000',
          'red-bright': '#FF2222',
          'red-dark': '#CC0000',
          'red-glow': '#FF0000',
        },
        platinum: {
          DEFAULT: '#F0EDEE',
          light: '#F0EDEE',
          muted: 'rgba(240, 237, 238, 0.6)',
          dark: '#555555',
          border: 'rgba(240, 237, 238, 0.12)',
        }
      },
      fontFamily: {
        cygrotesk: ['CyGrotesk-GrandDark', 'sans-serif'],
        geologica: ['Geologica', 'sans-serif'],
      },
      backdropBlur: {
        xs: '2px',
        glass: '16px',
      },
      animation: {
        'rec-blink': 'recBlink 1.2s steps(1, start) infinite',
        'pulse-subtle': 'pulseSubtle 4s ease-in-out infinite',
      },
      keyframes: {
        recBlink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.05)' },
        }
      }
    },
  },
  plugins: [],
};
