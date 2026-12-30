/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-green': {
          DEFAULT: '#28a745', // Primary brand color
          dark: '#218838',   // For hover states
        },
        'heading-color': '#333333',
        'body-text-color': '#555555',
        'light-background': '#f8f8f8',
      },
      fontFamily: {
        // Sets 'Poppins' as the default sans-serif font
        sans: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}