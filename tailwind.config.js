/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'bg':           '#151922',
        'surface':      '#1C2230',
        'elevated':     '#242B3B',
        'border-dim':   '#2A3140',
        'border-base':  '#3A4254',
        'rec':          '#FF4D2E',
        'cyan-accent':  '#4FD8E8',
        'violet':       '#9B7BFF',
        'text-primary': '#EEEBE5',
        'text-muted':   '#9CA5B4',
        'text-faint':   '#667089',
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
