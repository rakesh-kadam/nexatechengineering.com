/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['"Space Grotesk"', 'sans-serif'],
      },
      colors: {
        background: '#121416',
        surface: '#121416',
        'surface-low': '#1a1c1e',
        'surface-high': '#282a2c',
        'surface-highest': '#333537',
        primary: '#a3c9ff',
        'primary-container': '#1493ff',
        'on-primary': '#00315d',
        secondary: '#bbc7dd',
        tertiary: '#ffb693',
        outline: '#8b90a0',
        error: '#ffb4ab',
      },
    },
  },
  plugins: [],
}
