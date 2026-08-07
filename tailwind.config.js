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
        /* Logo */
        logo: ['"Ethnocentric"', '"Orbitron"', 'sans-serif'],
        ethnocentric: ['"Ethnocentric"', '"Orbitron"', 'sans-serif'],

        /* Navigation */
        nav: ['"Orbitron"', '"Rajdhani"', 'sans-serif'],
        'font-nav': ['"Orbitron"', '"Rajdhani"', 'sans-serif'],
        orbitron: ['"Orbitron"', 'sans-serif'],
        rajdhani: ['"Rajdhani"', '"Oxanium"', 'sans-serif'],

        /* Display & Headings */
        display: ['"Orbitron"', '"Russo One"', '"Oxanium"', 'sans-serif'],
        hero: ['"Russo One"', '"Orbitron"', 'sans-serif'],
        'card-heading': ['"Oxanium"', '"Orbitron"', 'sans-serif'],
        heading: ['"Oxanium"', '"Orbitron"', 'sans-serif'],
        oxanium: ['"Oxanium"', 'sans-serif'],
        subheading: ['"Oxanium"', '"Rajdhani"', 'sans-serif'],

        /* Prices, Ratings & Stats */
        price: ['"Chakra Petch"', '"Oxanium"', 'sans-serif'],
        chakra: ['"Chakra Petch"', '"Oxanium"', 'sans-serif'],
        stats: ['"Chakra Petch"', '"Orbitron"', 'sans-serif'],

        /* Micro Labels & Tactical HUD */
        'small-label': ['"Share Tech Mono"', '"Space Grotesk"', 'monospace'],
        label:         ['"Share Tech Mono"', '"Space Grotesk"', 'monospace'],
        space:         ['"Space Grotesk"', 'sans-serif'],
        mono:          ['"Share Tech Mono"', 'monospace'],
        tech:          ['"Share Tech Mono"', '"Rajdhani"', 'monospace'],

        /* Arcade & Retro Badges */
        arcade: ['"Press Start 2P"', 'monospace'],
        pixel:  ['"Press Start 2P"', 'monospace'],

        /* Buttons & Actions */
        button: ['"Rajdhani"', '"Oxanium"', 'sans-serif'],
        btn:    ['"Rajdhani"', '"Oxanium"', 'sans-serif'],

        /* Gaming UI Default — Exo 2 & Rajdhani (Futuristic Gaming Font) */
        sans: ['"Exo 2"', '"Rajdhani"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
        card: ['"Exo 2"', 'sans-serif'],
        body: ['"Exo 2"', 'sans-serif'],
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
