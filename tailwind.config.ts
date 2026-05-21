import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary:       '#0A6CFF',
        secondary:     '#FF5C35',
        accent:        '#00C48C',
        purple:        '#7C3AED',
        bg:            '#FFFFFF',
        bgSoft:        '#F0F7FF',
        bgWarm:        '#FFF7ED',
        bgGray:        '#F8FAFC',
        textPrimary:   '#0F172A',
        textSecondary: '#475569',
        textTertiary:  '#94A3B8',
        border:        '#E2E8F0',
        gold:          '#C9A227',
        navy:          '#0B1628',
      },
      fontFamily: {
        heading: ['var(--font-jakarta)', 'sans-serif'],
        body:    ['var(--font-inter)', 'sans-serif'],
      },
      borderRadius: {
        card:   '16px',
        btn:    '12px',
        pill:   '999px',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #0A6CFF 0%, #7C3AED 50%, #FF5C35 100%)',
        'shimmer':       'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.4) 50%, transparent 100%)',
      },
      animation: {
        'marquee':        'marquee 30s linear infinite',
        'marquee2':       'marquee2 30s linear infinite',
        'float':          'float 6s ease-in-out infinite',
        'pulse-ring':     'pulse-ring 2s ease-out infinite',
        'gradient-shift': 'gradient-shift 8s ease infinite',
        'shimmer':        'shimmer 2s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%':   { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        marquee2: {
          '0%':   { transform: 'translateX(50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-20px)' },
        },
        'pulse-ring': {
          '0%':   { transform: 'scale(0.8)', opacity: '1' },
          '100%': { transform: 'scale(2.5)', opacity: '0' },
        },
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%':      { backgroundPosition: '100% 50%' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      boxShadow: {
        card:    '0 4px 24px rgba(10, 108, 255, 0.08)',
        'card-hover': '0 12px 40px rgba(10, 108, 255, 0.18)',
        btn:     '0 4px 16px rgba(10, 108, 255, 0.3)',
      },
    },
  },
  plugins: [],
}

export default config
