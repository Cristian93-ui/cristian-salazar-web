/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'bg':           '#0C0C0D',
        'surface':      '#141416',
        'elevated':     '#1B1B1E',
        'border-dim':   '#1F1F23',
        'border-base':  '#2B2B30',
        'rec':          '#FF4D2E',
        'cyan-accent':  '#4FD8E8',
        'violet':       '#9B7BFF',
        'text-primary': '#EEEBE5',
        'text-muted':   '#8E8B85',
        'text-faint':   '#55534F',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'Inter', 'system-ui', 'sans-serif'],
        serif:   ['"Instrument Serif"', 'Georgia', 'serif'],
        sans:    ['Inter', 'system-ui', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        blink:   { '0%,100%': { opacity: '1' }, '50%': { opacity: '0.25' } },
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        blink:   'blink 1.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
