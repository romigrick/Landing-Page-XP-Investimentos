/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html","./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        /* Paleta oficial Valore Elbrus */
        carbon:    '#212121',
        iron:      '#474747',
        alabaster: '#E4E4E4',
        blue:      '#3021FF',
        'blue-deep':'#1A0FE0',
        'blue-mid': '#2318F0',
        yellow:    '#FAC402',
        'yellow-lt':'#FDD44A',
        /* Utilitários da LP */
        ink:       '#212121',
        ink2:      '#474747',
        muted:     '#6B6760',
        subtle:    '#9C9890',
        rule:      '#E2DFD8',
        offwhite:  '#FAFAF8',
        cream:     '#F8F6F1',
        paper:     '#F2EFE9',
        gold:      '#B8960C',
      },
      fontFamily: {
        sans:  ['Montserrat', 'sans-serif'],
        serif: ['Lora', 'serif'],
      },
    },
  },
  plugins: [],
}
