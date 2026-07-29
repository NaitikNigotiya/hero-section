/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    screens: {
      'xs': '475px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        'void': '#0A0A0F',
        'surface': '#121218',
        'surface-2': '#1A1A22',
        'neon-pink': '#FF2E63',
        'neon-pink-soft': '#FF6B9D',
        'neon-purple': '#9D4EDD',
        'neon-purple-2': '#6C2BD9',
        'accent-cyan': '#00E5FF',
        'text-primary': '#F5F5FA',
        'text-muted': '#8B8B9A',
        'border-glow': 'rgba(255, 46, 99, 0.35)',
      },
      fontFamily: {
        rajdhani: ["Rajdhani", "sans-serif"],
        orbitron: ["Orbitron", "sans-serif"],
        chakra: ["Chakra Petch", "sans-serif"],
        mono: ["Share Tech Mono", "monospace"],
        sans: ["Inter", "system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
      },
      boxShadow: {
        'glow-pink': '0 0 20px rgba(255, 46, 99, 0.55), 0 0 60px rgba(255, 46, 99, 0.25)',
        'glow-purple': '0 0 20px rgba(157, 78, 221, 0.5), 0 0 50px rgba(157, 78, 221, 0.2)',
        'glass': '0 20px 50px rgba(0, 0, 0, 0.6)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 12s linear infinite',
        'grid-move': 'gridMove 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        gridMove: {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '40px 40px' },
        }
      }
    },
  },
  plugins: [],
}
