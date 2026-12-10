/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: '#121110',
          950: '#0b0a09',
          900: '#121110',
          800: '#1c1a17',
          700: '#26231f',
          600: '#35312b',
        },
        barRed: {
          DEFAULT: '#b91c1c',
          dark: '#881313',
          light: '#dc2626',
          glow: '#ef4444',
        },
        amberGold: {
          DEFAULT: '#d97706',
          light: '#f59e0b',
          muted: '#b45309',
          pale: '#fef3c7',
        },
        warmWhite: '#f5f2eb',
        warmGray: '#a8a29e',
      },
      fontFamily: {
        display: ['"Oswald"', '"Bebas Neue"', 'Impact', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'wood-grain': "radial-gradient(rgba(217, 119, 6, 0.04) 1px, transparent 0), linear-gradient(180deg, rgba(18, 17, 16, 0.94) 0%, rgba(28, 26, 23, 0.98) 100%)",
        'scoreboard-grid': "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
      }
    },
  },
  plugins: [],
}
