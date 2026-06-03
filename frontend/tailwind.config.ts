import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Warna brand Del-FraudShield — terinspirasi IT Del (biru tua & emas)
        'del-blue': {
          50:  '#EEF2FF',
          100: '#E0E7FF',
          500: '#1E40AF',
          600: '#1D3E9E',
          700: '#1E3A8A',
          800: '#1E306F',
          900: '#1A2551',
        },
        'del-gold': {
          400: '#F59E0B',
          500: '#D97706',
        },
        danger:  '#EF4444',
        warning: '#F59E0B',
        safe:    '#10B981',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow':  'spin 8s linear infinite',
      },
    },
  },
  plugins: [],
}

export default config
