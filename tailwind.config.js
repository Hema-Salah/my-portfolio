/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          blue: '#00f0ff',
          green: '#00ff88',
          purple: '#8a2be2',
          dark: '#0a0a0a',
          gray: '#1a1a1a'
        }
      },
      fontFamily: {
        'cyber': ['Share Tech Mono', 'monospace'],
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          'from': { textShadow: '0 0 5px #00f0ff, 0 0 10px #00f0ff' },
          'to': { textShadow: '0 0 10px #00ff88, 0 0 20px #00ff88' }
        }
      }
    },
  },
  plugins: [],
}