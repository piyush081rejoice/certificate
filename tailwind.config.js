/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
      './src/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    darkMode: 'class',
    theme: {
      container: {
        center: true,
        padding: '1rem',
      },
      extend: {
        colors: {
          background: 'var(--background)',
          foreground: 'var(--foreground)',
          primary: {
            DEFAULT: 'var(--primary)',
            foreground: 'var(--primary-foreground)',
          },
          secondary: {
            DEFAULT: 'var(--secondary)',
            foreground: 'var(--secondary-foreground)',
          },
          accent: {
            DEFAULT: 'var(--accent)',
            foreground: 'var(--accent-foreground)',
          },
          muted: {
            DEFAULT: 'var(--muted)',
            foreground: 'var(--muted-foreground)',
          },
          card: {
            DEFAULT: 'var(--card)',
            foreground: 'var(--card-foreground)',
          },
          border: 'var(--border)',
          input: 'var(--input)',
          ring: 'var(--ring)',
          success: {
            DEFAULT: 'var(--success)',
            foreground: 'var(--success-foreground)',
          },
          warning: {
            DEFAULT: 'var(--warning)',
            foreground: 'var(--warning-foreground)',
          },
          danger: {
            DEFAULT: 'var(--danger)',
            foreground: 'var(--danger-foreground)',
          },
          info: {
            DEFAULT: 'var(--info)',
            foreground: 'var(--info-foreground)',
          },
        },
        borderRadius: {
          DEFAULT: 'var(--radius)',
          sm: 'calc(var(--radius) * 0.5)',
          md: 'var(--radius)',
          lg: 'calc(var(--radius) * 1.5)',
          xl: 'calc(var(--radius) * 2)',
        },
        fontFamily: {
          sans: ['var(--font-sans)', 'sans-serif'],
        },
        boxShadow: {
          card: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.06)',
          'card-hover': '0 4px 16px rgba(0,0,0,0.1), 0 2px 4px rgba(0,0,0,0.06)',
          modal: '0 20px 60px rgba(0,0,0,0.15), 0 8px 24px rgba(0,0,0,0.1)',
        },
        animation: {
          'fade-in': 'fadeIn 200ms ease forwards',
          'slide-up': 'slideUp 250ms ease forwards',
          'scale-in': 'scaleIn 200ms ease forwards',
        },
        keyframes: {
          fadeIn: {
            from: { opacity: '0' },
            to: { opacity: '1' },
          },
          slideUp: {
            from: { opacity: '0', transform: 'translateY(16px)' },
            to: { opacity: '1', transform: 'translateY(0)' },
          },
          scaleIn: {
            from: { opacity: '0', transform: 'scale(0.95)' },
            to: { opacity: '1', transform: 'scale(1)' },
          },
        },
      },
    },
    plugins: [require('@tailwindcss/typography')],
  };