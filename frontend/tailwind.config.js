/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#1F2A44',
        ember: '#C97A2B',
        mist: '#F5F6F8',
        forest: '#2E7D5B',
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        body: ['"Inter"', 'Segoe UI', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
