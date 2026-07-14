/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0A0A0A',
        card: '#18181B',
        accent: '#00F5D4',
        accent2: '#F15BB5',
        highlight: '#FEE440',
        text2: '#B3B3B3',
      },
      fontFamily: {
        heading: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        btn: ['Manrope', 'sans-serif'],
      },
      borderWidth: {
        3: '3px',
      },
      borderRadius: {
        neo: '8px',
      },
      boxShadow: {
        neo: '6px 6px 0 0 #00F5D4',
        'neo-pink': '6px 6px 0 0 #F15BB5',
        'neo-yellow': '6px 6px 0 0 #FEE440',
        'neo-sm': '3px 3px 0 0 #00F5D4',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-26px) rotate(8deg)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        'blob-drift': {
          '0%, 100%': { transform: 'translate(0,0) scale(1)' },
          '33%': { transform: 'translate(40px,-30px) scale(1.1)' },
          '66%': { transform: 'translate(-30px,20px) scale(0.95)' },
        },
        'grid-pan': {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '60px 60px' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float-slow 9s ease-in-out infinite',
        blink: 'blink 1s step-end infinite',
        'blob-drift': 'blob-drift 18s ease-in-out infinite',
        'grid-pan': 'grid-pan 8s linear infinite',
      },
    },
  },
  plugins: [],
};
