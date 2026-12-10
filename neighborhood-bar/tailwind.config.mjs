/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dive: {
          950: '#0a0b0e', // Deepest dive bar charcoal
          900: '#111318', // Card background / dark slate
          850: '#161922', // Slightly elevated surfaces
          800: '#1e222d', // Borders & weathered frames
          700: '#2b3140', // Highlight borders
          600: '#434b5e',
          500: '#64748b',
          400: '#94a3b8',
          300: '#cbd5e1',
          200: '#e2e8f0',
          100: '#f1f5f9',
          50: '#f8fafc',
        },
        neon: {
          amber: {
            DEFAULT: '#f59e0b',
            hover: '#fbbf24',
            dim: '#b45309',
            glow: 'rgba(245, 158, 11, 0.45)',
          },
          red: {
            DEFAULT: '#ef4444',
            hover: '#f87171',
            dim: '#b91c1c',
            glow: 'rgba(239, 68, 68, 0.45)',
          },
          blue: {
            DEFAULT: '#38bdf8',
            hover: '#7dd3fc',
            dim: '#0284c7',
            glow: 'rgba(56, 189, 248, 0.45)',
          },
          green: {
            DEFAULT: '#22c55e',
            hover: '#4ade80',
            dim: '#15803d',
            glow: 'rgba(34, 197, 94, 0.45)',
          }
        },
        korean: {
          gochujang: '#dc2626',
          sesame: '#fef08a',
          kimchi: '#f97316',
          seaweed: '#064e3b',
        },
        pool: {
          felt: '#166534',
          chalk: '#0284c7',
        }
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'Impact', 'sans-serif'],
        sans: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        'neon-amber': '0 0 15px rgba(245, 158, 11, 0.45), 0 0 30px rgba(245, 158, 11, 0.2)',
        'neon-red': '0 0 15px rgba(239, 68, 68, 0.45), 0 0 30px rgba(239, 68, 68, 0.2)',
        'neon-blue': '0 0 15px rgba(56, 189, 248, 0.45), 0 0 30px rgba(56, 189, 248, 0.2)',
        'dive-card': '0 4px 20px -2px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
      },
      textShadow: {
        'neon-amber': '0 0 8px rgba(245, 158, 11, 0.8), 0 0 20px rgba(245, 158, 11, 0.5)',
        'neon-red': '0 0 8px rgba(239, 68, 68, 0.8), 0 0 20px rgba(239, 68, 68, 0.5)',
        'neon-blue': '0 0 8px rgba(56, 189, 248, 0.8), 0 0 20px rgba(56, 189, 248, 0.5)',
      },
      backgroundImage: {
        'grain-pattern': "radial-gradient(rgba(255,255,255,0.04) 1px, transparent 0)",
      }
    },
  },
  plugins: [],
};
