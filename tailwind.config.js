/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Greycliff CF"', '"Greycliff CF Figma 001"', 'sans-serif'],
      },
      colors: {
        brand: {
          DEFAULT: '#3956E8',
          hover: '#2D45C9',
        },
        gray: {
          50:  '#F8FAFC',
          100: '#F3F6F9',
          200: '#E0E6ED',
          300: '#BCCCDE',
          400: '#94A3B8',
          500: '#64748B',
          600: '#475569',
          700: '#334155',
          800: '#001D3D',
        },
        blue: {
          50:  '#EFF6FF',
          600: '#2563EB',
          700: '#1D4ED8',
        },
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '20px',
      },
      boxShadow: {
        card: '0px 8px 18px rgba(0, 29, 61, 0.05)',
        modal: '0px 20px 60px rgba(0, 29, 61, 0.15)',
      },
      fontSize: {
        '2xs': ['10px', { lineHeight: '12px', letterSpacing: '0.5px' }],
        xs:   ['12px', { lineHeight: '16px' }],
        sm:   ['14px', { lineHeight: '18px' }],
        base: ['16px', { lineHeight: '22px' }],
      },
    },
  },
  plugins: [],
}
