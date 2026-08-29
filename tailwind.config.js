/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'desktop-bg': '#0b0818',
        'purple-900': '#1a0a2e',
        'purple-800': '#2d1b4e',
        'purple-700': '#4a2c7a',
        'purple-600': '#6b3fa0',
        'purple-500': '#8b5cf6',
        'purple-400': '#a78bfa',
        'purple-300': '#c4b5fd',
        'indigo-900': '#1e1b4b',
        'glass-bg': 'rgba(15, 10, 30, 0.75)',
        'glass-border': 'rgba(139, 92, 246, 0.15)',
        'glass-border-light': 'rgba(167, 139, 250, 0.25)',
        'text-primary': '#e2e0ff',
        'text-secondary': '#a0a0b8',
        'text-muted': '#6b6b88',
        'accent-purple': '#8b5cf6',
        'accent-indigo': '#6366f1',
        'accent-pink': '#ec4899',
        'glow-purple': 'rgba(139, 92, 246, 0.4)',
        'glow-indigo': 'rgba(99, 102, 241, 0.4)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'glass': '0 8px 32px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
        'glass-lg': '0 25px 50px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
        'glow-sm': '0 0 15px rgba(139, 92, 246, 0.3)',
        'glow': '0 0 30px rgba(139, 92, 246, 0.4)',
        'glow-lg': '0 0 60px rgba(139, 92, 246, 0.3)',
        'dock': '0 8px 40px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(139, 92, 246, 0.15)',
        'window': '0 32px 80px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(139, 92, 246, 0.1)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'gradient-shift': 'gradientShift 15s ease infinite',
        'wave': 'wave 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        wave: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}
