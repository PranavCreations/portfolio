/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        quantum: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
          950: '#082f49',
        },
        void: {
          50: '#fafafa',
          100: '#f4f4f5',
          200: '#e4e4e7',
          300: '#d4d4d8',
          400: '#a1a1aa',
          500: '#71717a',
          600: '#52525b',
          700: '#3f3f46',
          800: '#27272a',
          900: '#18181b',
          950: '#09090b',
        },
        plasma: {
          50: '#fdf4ff',
          100: '#fae8ff',
          200: '#f5d0fe',
          300: '#f0abfc',
          400: '#e879f9',
          500: '#d946ef',
          600: '#c026d3',
          700: '#a21caf',
          800: '#86198f',
          900: '#701a75',
          950: '#4a044e',
        }
      },
      fontFamily: {
        sans: ['Space Grotesk', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        display: ['Syne', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out infinite 2s',
        'float-slow': 'float 8s ease-in-out infinite 4s',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 20s linear infinite',
        'shimmer': 'shimmer 2.5s ease-out infinite',
        'orb-float': 'orbFloat 15s ease-in-out infinite',
        'orb-float-2': 'orbFloat 18s ease-in-out infinite -5s',
        'orb-float-3': 'orbFloat 20s ease-in-out infinite -10s',
        'quantum-tunnel': 'quantumTunnel 3s ease-in-out infinite',
        'particle-drift': 'particleDrift 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(2deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        orbFloat: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '25%': { transform: 'translate(30px, -30px) scale(1.1)' },
          '50%': { transform: 'translate(-20px, 20px) scale(0.9)' },
          '75%': { transform: 'translate(-30px, -20px) scale(1.05)' },
        },
        quantumTunnel: {
          '0%, 100%': { opacity: '0.3', transform: 'scale(1) translateX(0)' },
          '50%': { opacity: '0.8', transform: 'scale(1.2) translateX(10px)' },
        },
        particleDrift: {
          '0%': { transform: 'translateX(-100vw) translateY(0) rotate(0deg)' },
          '100%': { transform: 'translateX(100vw) translateY(-100px) rotate(360deg)' },
        },
      },
      backdropBlur: {
        xs: '2px',
        '4xl': '72px',
      },
      backgroundImage: {
        'quantum-gradient': 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 25%, #312e81 50%, #581c87 75%, #831843 100%)',
        'plasma-gradient': 'linear-gradient(135deg, #0ea5e9 0%, #d946ef 50%, #f97316 100%)',
        'void-gradient': 'radial-gradient(ellipse at center, #1e1b4b 0%, #0f172a 70%, #030712 100%)',
        'glass-shimmer': 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)',
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'glass-inset': 'inset 0 1px 0 0 rgba(255, 255, 255, 0.1), inset 0 -1px 0 0 rgba(0, 0, 0, 0.1)',
        'quantum-glow': '0 0 40px rgba(14, 165, 233, 0.3), 0 0 80px rgba(217, 70, 239, 0.2)',
        'plasma-glow': '0 0 30px rgba(217, 70, 239, 0.4), 0 0 60px rgba(14, 165, 233, 0.2)',
      },
    },
  },
  plugins: [],
}