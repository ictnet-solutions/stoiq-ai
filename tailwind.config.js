/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#020817',
        surface: '#071528',
        card: '#0B1220',
        stoiq: {
          green: '#7CFF4D',
          'green-bright': '#95FF69',
          cyan: '#00D4FF',
          blue: '#3B82F6',
          muted: '#94A3B8',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['"Space Grotesk"', 'Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'neon': '0 0 30px rgba(124, 255, 77, 0.25)',
        'neon-strong': '0 0 45px rgba(124, 255, 77, 0.4)',
        'cyan-glow': '0 0 30px rgba(0, 212, 255, 0.2)',
      },
      backgroundImage: {
        'grid-pattern': 'linear-gradient(to right, rgba(124, 255, 77, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(124, 255, 77, 0.04) 1px, transparent 1px)',
      }
    },
  },
  plugins: [],
}

