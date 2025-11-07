/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'primary': '#1e40af', // bleu Tailwind
        'accent': '#f59e42'   // orange accent
      }
    },
  },
  plugins: [require('@tailwindcss/forms')],
}
