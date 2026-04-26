/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        github: {
          bg: '#0d1117',
          card: '#161b22',
          border: '#30363d',
          accent: '#58a6ff',
          muted: '#8b949e',
          text: '#c9d1d9',
          subtle: '#21262d',
        },
      },
      fontFamily: {
        mono: ['SFMono-Regular', 'Consolas', 'Liberation Mono', 'Menlo', 'monospace'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(88, 166, 255, 0.18), 0 20px 80px rgba(0, 0, 0, 0.35)',
      },
    },
  },
  plugins: [],
};
