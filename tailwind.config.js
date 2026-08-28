/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#FCF9F2',
          100: '#F7F0DF',
          200: '#EEDCB5',
          300: '#E3C585',
          400: '#D6A94F',
          500: '#C7922E', // Regal Royal Gold
          600: '#A97520',
          700: '#845716',
          800: '#633F11',
          900: '#462C0B',
        },
        marigold: {
          400: '#FFA726',
          500: '#FB8C00',
          600: '#E65100',
        },
        crimson: {
          500: '#A62438',
          600: '#8B182B',
          700: '#6E1020',
        },
        emerald: {
          800: '#0B3B2F',
          900: '#072820',
          950: '#031712',
        },
        sandstone: {
          50: '#FAF8F5',
          100: '#F3ECE2',
          200: '#E5D8C4',
          300: '#D2BFA4',
          400: '#BA9F7E',
          500: '#9D805F',
        },
        onyx: {
          800: '#1C1715',
          850: '#161210',
          900: '#110D0B',
          950: '#0A0706',
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        cinzel: ['"Cinzel Decorative"', '"Cinzel"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['"Playfair Display"', 'serif'],
      },
      backgroundImage: {
        'radial-vignette': 'radial-gradient(circle at center, transparent 0%, rgba(10, 7, 6, 0.8) 100%)',
        'gold-shimmer': 'linear-gradient(135deg, #F5E1B5 0%, #D49A32 50%, #845716 100%)',
        'jali-pattern': "radial-gradient(circle, rgba(212, 154, 50, 0.08) 1px, transparent 1px)",
      },
      boxShadow: {
        'gold-glow': '0 0 40px -10px rgba(199, 146, 46, 0.35)',
        'gold-sm': '0 0 20px -5px rgba(199, 146, 46, 0.25)',
        'royal-card': '0 20px 50px -15px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
      }
    },
  },
  plugins: [],
}
