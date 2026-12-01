/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    '../../index.html',
    '../../private-events.html',
  ],
  theme: {
    extend: {
      colors: {
        wine:     '#5A0A18',
        gold:     '#E5B547',
        goldHigh: '#F5D078',
        copper:   '#C25028',
        cream:    '#F2E6C9',
        muted:    '#8A7A69',
        surface:  '#1A1410',
        site:     '#0A0A0A',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body:    ['Inter', 'sans-serif'],
      },
    }
  },
  plugins: [],
}
