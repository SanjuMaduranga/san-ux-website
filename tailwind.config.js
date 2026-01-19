/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Custom san UX brand colors
        darkbg: "#111112",   // Main background
        silver: "#C0C0C0",   // Silver for boxes/text
        primary: "#4F46E5",  // Indigo gradient start
        secondary: "#06B6D4",// Cyan gradient
      },
      fontFamily: {
        heading: ["Poppins", "sans-serif"],
        body: ["Open Sans", "sans-serif"],
      },
      backgroundImage: {
        'blue-purple-gradient': 'linear-gradient(90deg, #4F46E5, #A855F7)',
        'silver-gradient': 'linear-gradient(90deg, #D9D9D9, #B0B0B0)',
      },
      container: {
        center: true,
        padding: {
          DEFAULT: "1rem",
          sm: "1.5rem",
          lg: "2rem",
          xl: "3rem",
        },
      },
    },
  },
  plugins: [],
};