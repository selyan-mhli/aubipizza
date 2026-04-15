import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          cream: '#FFF7EC',
          tomato: '#C1272D',
          tomatoDark: '#8E1B20',
          basil: '#3E5641',
          gold: '#E3A23C',
          charcoal: '#221F1F'
        }
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif']
      },
      keyframes: {
        fadeUp: { '0%': { opacity: '0', transform: 'translateY(16px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } }
      },
      animation: {
        'fade-up': 'fadeUp .7s ease-out both',
        float: 'float 4s ease-in-out infinite'
      }
    }
  },
  plugins: []
};
export default config;
