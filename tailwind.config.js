/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#0a0a0f',
        bg2: '#12121a',
        bg3: '#1a1a25',
        bg4: '#222230',
        border: 'rgba(255,255,255,0.08)',
        text: '#e0e0e0',
        text2: '#8a8a9a',
        accent: '#6366f1',
        accent2: '#818cf8',
        accent3: '#a855f7',
        gold: '#f59e0b',
        green: '#22c55e',
        red: '#ef4444',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
