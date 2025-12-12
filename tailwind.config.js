/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'bg-light': '#EEF8FB',
        'teal-deep': '#1F6E8C',
        'text-muted': '#4A5568',
        'bar-track': '#2F3A40',
        'panel': '#C7E6F4',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        frame: '0 20px 50px rgba(101, 200, 224, 0.35)',
        card: '0 12px 32px rgba(101, 200, 224, 0.25)',
        pill: '0 6px 18px rgba(31, 110, 140, 0.18)',
      },
      keyframes: {
        wiggle: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-6px) rotate(-2deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-4px)' },
        },
        pawpress: {
          '0%': { transform: 'scale(1) translateY(0)' },
          '25%': { transform: 'scale(0.97) translateY(2px)' },
          '50%': { transform: 'scale(1.02) translateY(-2px)' },
          '75%': { transform: 'scale(0.98) translateY(1px)' },
          '100%': { transform: 'scale(1) translateY(0)' },
        },
      },
      animation: {
        wiggle: 'wiggle 2s ease-in-out infinite',
        float: 'float 3s ease-in-out infinite',
        pawpress: 'pawpress 1.8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

