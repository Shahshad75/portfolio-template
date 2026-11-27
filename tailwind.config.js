/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#f5f3ed',
          card: '#faf8f2',
          surface: '#fdfcf9',
          dark: '#e8e5db',
        },
        ink: {
          DEFAULT: '#181511',
          light: '#524d44',
          muted: '#8f887a',
          faint: '#d1cbc0',
        },
        crayon: {
          // Bolder creator palette (was softer pastels in the original)
          yellow: '#ffd60a',
          yellowLight: '#fff1a8',
          pink: '#ff2e88',
          pinkSoft: '#ffb3d4',
          blue: '#3a5bff',
          cyan: '#5cc8ff',
          mint: '#3ddc97',
          orange: '#ff7a1a',
          purple: '#9b5cff',
          tan: '#ffd9a8',
        }
      },
      fontFamily: {
        sans: ['"Space Grotesk"', 'sans-serif'],
        handwriting: ['"Caveat"', '"Kalam"', 'cursive'],
        mono: ['"Space Mono"', 'monospace'],
        display: ['"Bowlby One"', '"Space Grotesk"', 'sans-serif'],
      },
      backgroundImage: {
        // Instagram-style gradient accent
        'insta-gradient': 'linear-gradient(45deg, #feda75 0%, #fa7e1e 25%, #d62976 55%, #962fbf 80%, #4f5bd5 100%)',
      },
      boxShadow: {
        'brutal-sm': '2px 2px 0px #181511',
        'brutal': '4px 4px 0px #181511',
        'brutal-md': '6px 6px 0px #181511',
        'brutal-lg': '8px 8px 0px #181511',
        'brutal-xl': '12px 12px 0px #181511',
        'paper': '0 2px 6px rgba(24, 21, 17, 0.05), 0 10px 24px rgba(24, 21, 17, 0.07)',
        'polaroid': '0 4px 14px rgba(24, 21, 17, 0.12), 2px 8px 20px rgba(24, 21, 17, 0.08)',
        'tape': '0 1px 3px rgba(24, 21, 17, 0.16)',
      },
      keyframes: {
        wobble: {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '25%': { transform: 'rotate(-1.5deg)' },
          '75%': { transform: 'rotate(1.5deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        spinSlow: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      },
      animation: {
        wobble: 'wobble 0.6s ease-in-out',
        float: 'float 4s ease-in-out infinite',
        'spin-slow': 'spinSlow 20s linear infinite',
        marquee: 'marquee 28s linear infinite',
      }
    },
  },
  plugins: [],
}

