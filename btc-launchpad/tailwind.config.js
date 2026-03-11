export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        btc: '#F7931A',
        dark: '#080808',
        card: '#0F0F0F',
        border: '#1A1A1A',
        muted: '#666666',
      },
      fontFamily: {
        sans: ['Syne', 'sans-serif'],
        mono: ['IBM Plex Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
