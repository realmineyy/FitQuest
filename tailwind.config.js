/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './App.{js,jsx,ts,tsx}',
    './src/**/*.{js,jsx,ts,tsx}',  // crucial for src/screens/
    './components/**/*.{js,jsx,ts,tsx}',  // if you add later
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      // Optional: add your custom colors if needed
      colors: {
        primary: '#eab308',  // your yellow-gold
      },
    },
  },
  plugins: [],
};