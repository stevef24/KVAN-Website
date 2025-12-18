import tailwindAnimate from "tailwindcss-animate";

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx,js,jsx}",
    "./components/**/*.{ts,tsx,js,jsx}",
    "./lib/**/*.{ts,tsx,js,jsx}",
    "./*.{ts,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        // Luxury Editorial Pairing
        sans: ['"Plus Jakarta Sans"', '"Vazirmatn"', 'system-ui', 'sans-serif'],
        serif: ['"Cormorant Garamond"', '"Vazirmatn"', 'Georgia', 'serif'],
        display: ['"Syne"', '"Vazirmatn"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        // Swiss Minimalist Typography Scale - Refined & Restrained
        'micro': ['0.625rem', { lineHeight: '1rem', letterSpacing: '0.12em' }],
        'caption': ['0.75rem', { lineHeight: '1rem', letterSpacing: '0.06em' }],
        'body': ['1rem', { lineHeight: '1.7', letterSpacing: '0.01em' }],
        'body-lg': ['1.125rem', { lineHeight: '1.6', letterSpacing: '0.005em' }],
        'h3': ['1.25rem', { lineHeight: '1.35', letterSpacing: '-0.01em' }],
        'h2': ['1.5rem', { lineHeight: '1.25', letterSpacing: '-0.015em' }],
        'h1': ['2rem', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
        'display': ['clamp(2rem, 4.5vw, 3.5rem)', { lineHeight: '1.05', letterSpacing: '-0.03em' }],
        'display-xl': ['clamp(2.5rem, 6vw, 5rem)', { lineHeight: '0.95', letterSpacing: '-0.04em' }],
        'display-hero': ['clamp(3.5rem, 9vw, 7rem)', { lineHeight: '0.9', letterSpacing: '-0.045em' }],
        'display-mega': ['clamp(4rem, 12vw, 10rem)', { lineHeight: '0.85', letterSpacing: '-0.05em' }],
      },
      colors: {
        // Semantic color tokens - reference CSS variables
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        'foreground-muted': 'var(--foreground-muted)',
        'foreground-subtle': 'var(--foreground-subtle)',
        surface: 'var(--surface)',
        'surface-elevated': 'var(--surface-elevated)',
        border: 'var(--border)',
        'border-strong': 'var(--border-strong)',

        // Accent - Rebel Orange
        primary: {
          DEFAULT: '#FF4D00',
          foreground: '#FFFFFF',
          muted: 'rgba(255, 77, 0, 0.1)',
        },
        accent: {
          DEFAULT: '#FF4D00',
          foreground: '#FFFFFF',
          muted: 'rgba(255, 77, 0, 0.1)',
        },

        // Secondary - Deep Violet (for Valley of Shadows)
        secondary: {
          DEFAULT: '#2A0E64',
          foreground: '#FFFFFF',
        },

        // UI States
        muted: {
          DEFAULT: 'var(--surface)',
          foreground: 'var(--foreground-muted)',
        },
        card: {
          DEFAULT: 'var(--surface-elevated)',
          foreground: 'var(--foreground)',
        },
        popover: {
          DEFAULT: 'var(--surface-elevated)',
          foreground: 'var(--foreground)',
        },
        destructive: {
          DEFAULT: '#DC2626',
          foreground: '#FFFFFF',
        },
        input: 'var(--border)',
        ring: '#FF4D00',
      },
      spacing: {
        // 8px base unit for Swiss grid
        '18': '4.5rem',   // 72px
        '22': '5.5rem',   // 88px
        '26': '6.5rem',   // 104px
        '30': '7.5rem',   // 120px
        '34': '8.5rem',   // 136px
        '38': '9.5rem',   // 152px
        '42': '10.5rem',  // 168px
        '46': '11.5rem',  // 184px
        '50': '12.5rem',  // 200px
      },
      maxWidth: {
        'container': '1200px',
        'content': '720px',
        'narrow': '540px',
      },
      borderRadius: {
        'lg': '0.5rem',
        'md': '0.375rem',
        'sm': '0.25rem',
      },
      transitionDuration: {
        'fast': '150ms',
        'base': '250ms',
        'slow': '400ms',
        'slower': '600ms',
        'luxury': '800ms',
        'cinematic': '1200ms',
      },
      transitionTimingFunction: {
        'ease-out-expo': 'cubic-bezier(0.23, 1, 0.32, 1)',
        'ease-out-quint': 'cubic-bezier(0.22, 1, 0.36, 1)',
        'ease-in-out-smooth': 'cubic-bezier(0.65, 0, 0.35, 1)',
        'ease-luxury': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'ease-dramatic': 'cubic-bezier(0.19, 1, 0.22, 1)',
        'ease-out-cubic': 'cubic-bezier(0.215, 0.61, 0.355, 1)',
        'ease-out-quart': 'cubic-bezier(0.165, 0.84, 0.44, 1)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s var(--ease-out) forwards',
        'slide-up': 'slideUp 0.6s var(--ease-out) forwards',
        'slide-down': 'slideDown 0.6s var(--ease-out) forwards',
        'scale-in': 'scaleIn 0.4s var(--ease-out) forwards',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(24px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-24px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
    },
  },
  plugins: [tailwindAnimate],
}
