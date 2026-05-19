/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        quest: {
          cream: '#F5EEDC',
          blue: {
            light: '#55B4D4',
            dark: '#26738E',
          },
          orange: '#FF9500',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        levitate: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        shadowPulse: {
          '0%, 100%': { transform: 'scaleX(1)', opacity: '0.2' },
          '50%': { transform: 'scaleX(0.7)', opacity: '0.1' },
        }
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'levitate': 'levitate 3s ease-in-out infinite',
        'shadow-pulse': 'shadowPulse 3s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}