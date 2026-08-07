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
        // Backgrounds
        'void':      '#090909',
        'surface':   '#111111',
        'surface-2': '#151515',
        'card':      '#181818',

        // Text
        'text-primary':   '#F5F5F5',
        'text-secondary': '#A1A1A1',
        'text-muted':     '#737373',

        // Single accent
        'accent':   '#FF3D6E',  // rose-pink — primary CTAs
        'accent-2': '#9D4EDD',  // purple — badges, secondary labels
        'accent-amber': '#F59E0B', // amber — ratings

        // Borders
        'border-subtle': 'rgba(255,255,255,0.08)',
        'border-hover':  'rgba(255,255,255,0.18)',
      },
      fontFamily: {
        // Display & Headings — Outfit / Space Grotesk: section titles, headings, cards
        display: ['"Outfit"', '"Space Grotesk"', '"Plus Jakarta Sans"', 'sans-serif'],
        heading: ['"Outfit"', '"Space Grotesk"', '"Plus Jakarta Sans"', 'sans-serif'],
        'card-heading': ['"Outfit"', '"Space Grotesk"', 'sans-serif'],

        // Hero Background & Brand Logo — Bebas Neue
        logo:    ['"Bebas Neue"', 'sans-serif'],
        hero:    ['"Bebas Neue"', 'sans-serif'],

        // UI Default — Inter: body text, inputs, navigation
        sans:          ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
        nav:           ['Inter', 'sans-serif'],
        button:        ['Inter', 'sans-serif'],
        card:          ['Inter', 'sans-serif'],
        price:         ['Inter', 'sans-serif'],
        mono:          ['Inter', 'sans-serif'],
        tech:          ['Inter', 'sans-serif'],

        // Labels — Space Grotesk: chips, badges, small labels
        'small-label': ['"Space Grotesk"', 'sans-serif'],
        label:         ['"Space Grotesk"', 'sans-serif'],
        space:         ['"Space Grotesk"', 'sans-serif'],

        // Legacy aliases
        rajdhani:    ['Inter', 'sans-serif'],
        orbitron:    ['Inter', 'sans-serif'],
        chakra:      ['Inter', 'sans-serif'],
        oxanium:     ['Inter', 'sans-serif'],
        btn:         ['Inter', 'sans-serif'],
        subheading:  ['Inter', 'sans-serif'],
        'font-nav':  ['Inter', 'sans-serif'],
      },
      boxShadow: {
        // Premium elevation shadows (no neon)
        'sm':  '0 2px 8px rgba(0,0,0,0.25)',
        'md':  '0 4px 16px rgba(0,0,0,0.30)',
        'lg':  '0 8px 30px rgba(0,0,0,0.35)',
        'xl':  '0 16px 48px rgba(0,0,0,0.45)',
        'card': '0 1px 3px rgba(0,0,0,0.3), 0 8px 24px rgba(0,0,0,0.25)',
        'card-hover': '0 4px 12px rgba(0,0,0,0.35), 0 16px 40px rgba(0,0,0,0.35)',
        'accent': '0 4px 20px rgba(255,61,110,0.25)',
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
