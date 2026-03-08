import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FFF9F0',
        oshi: {
          pink:     '#FFB7C5',
          red:      '#FF6B6B',
          orange:   '#FFB347',
          yellow:   '#FFD700',
          green:    '#98D8C8',
          mint:     '#B5EAD7',
          blue:     '#87CEEB',
          navy:     '#6B7FD4',
          purple:   '#C3A8D1',
          lavender: '#C7CEEA',
          white:    '#F5F5F5',
          black:    '#2C2C2C',
        },
      },
      fontFamily: {
        sans: ['"Noto Sans JP"', '"Hiragino Kaku Gothic ProN"', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
      },
      boxShadow: {
        card: '0 2px 12px rgba(0,0,0,0.08)',
        'card-hover': '0 4px 20px rgba(0,0,0,0.14)',
      },
    },
  },
  plugins: [],
}

export default config
