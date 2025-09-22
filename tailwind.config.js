/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'hsl(210 20% 95%)',
        accent: 'hsl(290 85% 55%)',
        primary: 'hsl(210 85% 55%)',
        surface: 'hsl(210 20% 100%)',
        'text-primary': 'hsl(210 20% 15%)',
        'text-secondary': 'hsl(210 15% 45%)',
        // Dark theme colors matching the design
        'dark-bg': '#0a0b1e',
        'dark-surface': '#1a1b2e',
        'dark-accent': '#6366f1',
        'dark-success': '#10b981',
        'dark-danger': '#ef4444',
        'dark-warning': '#f59e0b',
      },
      borderRadius: {
        'xs': '4px',
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '20px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(210, 20%, 0%, 0.1)',
        'hover': '0 6px 16px hsla(210, 20%, 0%, 0.12)',
      },
      animation: {
        'fade-in': 'fadeIn 0.2s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
  darkMode: 'class',
}
