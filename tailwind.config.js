/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg': 'hsl(210 20% 98%)',
        'text': 'hsl(210 15% 20%)',
        'muted': 'hsl(210 10% 60%)',
        'accent': 'hsl(170 70% 45%)',
        'border': 'hsl(210 10% 90%)',
        'primary': 'hsl(240 90% 55%)',
        'surface': 'hsl(0 0% 100%)',
        'dark': {
          'bg': 'hsl(220 13% 9%)',
          'surface': 'hsl(220 13% 12%)',
          'border': 'hsl(220 13% 18%)',
          'text': 'hsl(210 40% 98%)',
          'muted': 'hsl(215 20% 65%)',
        }
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0, 0%, 0%, 0.08)',
        'modal': '0 16px 32px hsla(0, 0%, 0%, 0.16)',
      }
    },
  },
  plugins: [],
}