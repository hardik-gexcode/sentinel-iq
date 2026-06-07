/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0D2137',
          50:  '#EAF2FC',
          100: '#D6E8F7',
          600: '#1E4D8C',
          700: '#163A6A',
          900: '#0D2137',
        },
        sentinel: {
          blue:    '#1E4D8C',
          teal:    '#0B5E52',
          gold:    '#92600A',
          amber:   '#B45309',
          crimson: '#7B1A28',
          purple:  '#3D2B8C',
          green:   '#1A5C2A',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4,0,0.6,1) infinite',
        'fade-in':    'fadeIn 0.4s ease-out',
        'slide-up':   'slideUp 0.4s ease-out',
      },
      keyframes: {
        fadeIn:  { from: { opacity: '0' },                           to: { opacity: '1' } },
        slideUp: { from: { opacity: '0', transform: 'translateY(12px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
      },
    },
  },
  plugins: [],
}
