/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        void: {
          DEFAULT: '#05070D',
          soft: '#0A0E1A',
          raised: '#0F1425',
        },
        signal: {
          cyan: '#22D3EE',
          blue: '#3B82F6',
          violet: '#A78BFA',
        },
        ok: '#34D399',
        warn: '#FBBF24',
        danger: '#F87171',
        ink: {
          DEFAULT: '#E7ECF3',
          muted: '#8B96AB',
          faint: '#5B6478',
        },
        line: 'rgba(148,163,184,0.12)',
      },
      fontFamily: {
        display: ['"Sora"', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      backgroundImage: {
        'grid-faint':
          'linear-gradient(rgba(148,163,184,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.05) 1px, transparent 1px)',
        'signal-gradient': 'linear-gradient(135deg, #22D3EE 0%, #3B82F6 50%, #A78BFA 100%)',
        'radial-glow':
          'radial-gradient(circle at center, rgba(34,211,238,0.15) 0%, rgba(34,211,238,0) 70%)',
      },
      backgroundSize: {
        grid: '44px 44px',
      },
      animation: {
        'scan-sweep': 'scanSweep 6s linear infinite',
        blink: 'blink 1.1s steps(2, start) infinite',
        float: 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 14s linear infinite',
        'fade-up': 'fadeUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) both',
        'pulse-ring': 'pulseRing 2.4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        marquee: 'marquee 28s linear infinite',
      },
      keyframes: {
        scanSweep: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        blink: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0 },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        fadeUp: {
          from: { opacity: 0, transform: 'translateY(28px) scale(0.98)' },
          to: { opacity: 1, transform: 'translateY(0) scale(1)' },
        },
        pulseRing: {
          '0%': { boxShadow: '0 0 0 0 rgba(34,211,238,0.45)' },
          '100%': { boxShadow: '0 0 0 14px rgba(34,211,238,0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      boxShadow: {
        glow: '0 0 24px rgba(34,211,238,0.25)',
        'glow-lg': '0 0 60px rgba(34,211,238,0.18)',
        card: '0 1px 0 0 rgba(255,255,255,0.04) inset, 0 20px 40px -20px rgba(0,0,0,0.6)',
      },
    },
  },
  plugins: [],
}
