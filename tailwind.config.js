/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'void':          '#050508',
        'bg':            '#080810',
        'surface':       '#0E0D1A',
        'elevated':      '#151428',
        'border-dim':    '#1A1830',
        'border-base':   '#252340',
        'accent':        '#8B5CF6',
        'accent-bright': '#A78BFA',
        'cyan-accent':   '#22D3EE',
        'text-primary':  '#F1F0FF',
        'text-muted':    '#6B68A0',
        'text-faint':    '#3D3B5C',
        'amber-accent':  '#F59E0B',
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'Impact', 'sans-serif'],
        sans:    ['Inter', 'system-ui', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      backgroundImage: {
        'grad-heading': 'linear-gradient(160deg, #FFFFFF 0%, #C4B5FD 60%, #8B5CF6 100%)',
        'grad-cyan':    'linear-gradient(90deg, #22D3EE, #8B5CF6)',
        'grad-amber':   'linear-gradient(90deg, #F59E0B, #EF4444)',
      },
      boxShadow: {
        'glow-sm':   '0 0 16px rgba(139,92,246,0.2)',
        'glow':      '0 0 32px rgba(139,92,246,0.25)',
        'glow-lg':   '0 0 64px rgba(139,92,246,0.2)',
        'glow-cyan': '0 0 32px rgba(34,211,238,0.2)',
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
