/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      colors: {
        dark: {
          bg: '#1a1a2e',
          accent: '#1D9E75',
        },
        warm: {
          bg: '#FAF7F0',
          accent: '#FAC775',
          text: '#3D2B1F',
        },
        clean: {
          primary: '#185FA5',
        },
      },
    },
  },
  plugins: [],
}
