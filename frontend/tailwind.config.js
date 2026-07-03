/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkBg: '#030712',      
        neonBlue: '#38bdf8',    
        neonPurple: '#818cf8',  
      },
    },
  },
  plugins: [],
}
