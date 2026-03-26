/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        body: ['Nunito', 'sans-serif'],
        label: ['Nunito', 'sans-serif'],
      },
      colors: {
        // Surface layers — "Garage Dark"
        'surface-lowest':   '#0E0E0E',
        'surface':          '#131313',
        'surface-low':      '#1C1B1B',
        'surface-base':     '#201F1F',
        'surface-high':     '#2A2A2A',
        'surface-highest':  '#353534',
        'surface-bright':   '#393939',
        // Primary — Racing Red
        primary:            '#FFB4A8',
        'primary-dark':     '#E62117',
        'primary-container':'#93000A',
        'on-primary':       '#690001',
        // Secondary — Electric Blue
        secondary:          '#9ECAFF',
        'secondary-dark':   '#1E95F2',
        'secondary-container': '#003258',
        'on-secondary':     '#003258',
        // Tertiary — Nitro Orange
        tertiary:           '#FFB77A',
        'tertiary-dark':    '#B16200',
        // Text
        'on-surface':       '#E5E2E1',
        'on-surface-var':   '#E7BDB6',
        'outline':          '#AE8882',
        'outline-var':      '#5E3F3B',
      },
      backgroundImage: {
        'red-gradient':  'linear-gradient(135deg, #FFB4A8 0%, #E62117 100%)',
        'blue-gradient': 'linear-gradient(135deg, #9ECAFF 0%, #1E95F2 100%)',
        'gold-gradient': 'linear-gradient(135deg, #FFB77A 0%, #B16200 100%)',
      },
      boxShadow: {
        'red-glow':  '0 0 32px 0 rgba(230,33,23,0.15)',
        'blue-glow': '0 0 24px 0 rgba(30,149,242,0.25)',
        'card':      '0 4px 24px 0 rgba(0,0,0,0.4)',
      },
      backdropBlur: {
        glass: '20px',
      },
      borderRadius: {
        'xl': '1.5rem',
        '2xl': '2rem',
      },
      keyframes: {
        'scan-line': {
          '0%, 100%': { transform: 'translateY(0%)' },
          '50%':      { transform: 'translateY(100%)' },
        },
        'pulse-ring': {
          '0%':   { transform: 'scale(1)', opacity: '1' },
          '100%': { transform: 'scale(1.6)', opacity: '0' },
        },
        'fade-up': {
          '0%':   { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'reveal': {
          '0%':   { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        'scan-line':  'scan-line 2s ease-in-out infinite',
        'pulse-ring': 'pulse-ring 1.5s ease-out infinite',
        'fade-up':    'fade-up 0.4s cubic-bezier(0.4,0,0.2,1) both',
        'reveal':     'reveal 0.5s cubic-bezier(0.4,0,0.2,1) both',
      },
    },
  },
  plugins: [],
}
