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

        // Accents
        'accent':   '#FF3D6E',  // rose-pink — primary CTAs
        'accent-2': '#9D4EDD',  // purple — badges, secondary labels
        'accent-amber': '#F59E0B', // amber — ratings
        'accent-cyan':  '#00F0FF', // electric cyan neon

        // Borders
        'border-subtle': 'rgba(255,255,255,0.08)',
        'border-hover':  'rgba(255,255,255,0.18)',
      },
      fontFamily: {
        /* CSS Variable Font Tier Mapping */
        hero:        ['var(--font-hero)', '"Michroma"', 'sans-serif'],
        michroma:    ['var(--font-hero)', '"Michroma"', 'sans-serif'],

        heading:     ['var(--font-heading)', '"Orbitron"', 'sans-serif'],
        display:     ['var(--font-heading)', '"Orbitron"', 'sans-serif'],
        'card-heading': ['var(--font-heading)', '"Orbitron"', 'sans-serif'],
        orbitron:    ['var(--font-heading)', '"Orbitron"', 'sans-serif'],
        oxanium:     ['var(--font-heading)', '"Orbitron"', 'sans-serif'],
        subheading:  ['var(--font-heading)', '"Orbitron"', 'sans-serif'],

        label:       ['var(--font-label)', '"Electrolize"', 'sans-serif'],
        nav:         ['var(--font-label)', '"Electrolize"', 'sans-serif'],
        'font-nav':  ['var(--font-label)', '"Electrolize"', 'sans-serif'],
        button:      ['var(--font-label)', '"Electrolize"', 'sans-serif'],
        btn:         ['var(--font-label)', '"Electrolize"', 'sans-serif'],
        electrolize: ['var(--font-label)', '"Electrolize"', 'sans-serif'],
        tech:        ['var(--font-label)', '"Electrolize"', 'sans-serif'],
        mono:        ['var(--font-label)', '"Electrolize"', 'sans-serif'],

        caption:     ['var(--font-caption)', '"Jura"', 'sans-serif'],
        'small-label': ['var(--font-caption)', '"Jura"', 'sans-serif'],
        jura:        ['var(--font-caption)', '"Jura"', 'sans-serif'],
        space:       ['var(--font-caption)', '"Jura"', 'sans-serif'],

        body:        ['var(--font-body)', '"Inter"', 'sans-serif'],
        sans:        ['var(--font-body)', '"Inter"', 'sans-serif'],
        card:        ['var(--font-body)', '"Inter"', 'sans-serif'],
        inter:       ['var(--font-body)', '"Inter"', 'sans-serif'],
        price:       ['var(--font-heading)', '"Orbitron"', 'sans-serif'],

        /* Brand Logo */
        logo:        ['"Ethnocentric"', 'var(--font-heading)', 'sans-serif'],
        ethnocentric: ['"Ethnocentric"', 'var(--font-heading)', 'sans-serif'],
      },
      boxShadow: {
        // Clean subtle elevation shadows (no neon glows)
        'sm':  '0 2px 8px rgba(0,0,0,0.25)',
        'md':  '0 4px 16px rgba(0,0,0,0.30)',
        'lg':  '0 8px 30px rgba(0,0,0,0.35)',
        'xl':  '0 16px 48px rgba(0,0,0,0.45)',
        'card': '0 1px 3px rgba(0,0,0,0.3), 0 8px 24px rgba(0,0,0,0.25)',
        'card-hover': '0 4px 12px rgba(0,0,0,0.35), 0 16px 40px rgba(0,0,0,0.35)',
        'accent': '0 4px 16px rgba(0,0,0,0.3)',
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
