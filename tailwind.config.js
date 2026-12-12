/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'void':          '#05070B',
        'bg':            '#07090E',
        'surface':       '#111722',
        'elevated':      '#161D2A',
        'border-dim':    '#1E2730',
        'border-base':   '#26303F',
        'accent':        '#9B7BFF',
        'accent-bright': '#B8A2FF',
        'cyan-accent':   '#4FD8E8',
        'text-primary':  '#E6EDF3',
        'text-muted':    '#8693A1',
        'text-faint':    '#3A4656',
        'amber-accent':  '#F59E0B',
      },
      fontFamily: {
        display: ['"Barlow Condensed"', 'Impact', 'sans-serif'],
        sans:    ['Inter', 'system-ui', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      backgroundImage: {
        'grad-heading': 'linear-gradient(160deg, #FFFFFF 0%, #CFC2FF 60%, #9B7BFF 100%)',
        'grad-cyan':    'linear-gradient(90deg, #4FD8E8, #9B7BFF)',
        'grad-amber':   'linear-gradient(90deg, #F59E0B, #EF4444)',
      },
      boxShadow: {
        'glow-sm':   '0 0 16px rgba(155,123,255,0.2)',
        'glow':      '0 0 32px rgba(155,123,255,0.25)',
        'glow-lg':   '0 0 64px rgba(155,123,255,0.2)',
        'glow-cyan': '0 0 32px rgba(79,216,232,0.2)',
        'card':      '0 4px 24px rgba(0,0,0,0.4)',
      },
      animation: {
        'fade-up':    'fadeUp 0.6s cubic-bezier(0.2,0.6,0.2,1) both',
        'fade-up-d1': 'fadeUp 0.6s 0.1s cubic-bezier(0.2,0.6,0.2,1) both',
        'fade-up-d2': 'fadeUp 0.6s 0.2s cubic-bezier(0.2,0.6,0.2,1) both',
        'fade-up-d3': 'fadeUp 0.6s 0.3s cubic-bezier(0.2,0.6,0.2,1) both',
        'scroll-left': 'scrollLeft 28s linear infinite',
        'pulse-dot':   'pulseDot 2s ease-in-out infinite',
        'float':       'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        scrollLeft: {
          from: { transform: 'translateX(0)' },
          to:   { transform: 'translateX(-50%)' },
        },
        pulseDot: {
          '0%,100%': { opacity: '0.5', transform: 'scale(1)' },
          '50%':     { opacity: '1',   transform: 'scale(1.3)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%':     { transform: 'translateY(-12px)' },
        },
      },
    },
  },
  plugins: [],
}
