/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Set Inter as default font
      },
      colors: {
        // Custom colors matching the Landing Page screenshot
        'dark-blue-gray': '#1a1a2e',
        'purple-accent': '#8A2BE2',
        'purple-darker': '#6A1EB2', // Darker shade for hover
        'yellow-accent': '#FFD700',
        'yellow-darker': '#E0B800', // Darker shade for hover
        'light-gray': '#d1d5db', // General light gray text
        'dark-text': '#374151',   // Dark text for light backgrounds (e.g., in cards)
        'auction-card-bg-color': '#2c2c4a', // Specific background for auction/feedback cards

        // Keeping other colors defined earlier in case other pages use them
        'royal-blue': '#4169E1',
        'pinkish-gradient-start': '#f0d9d9',
        'pinkish-gradient-end': '#e0caca',
        'light-pink': '#f7eaea',
        'dark-pink-btn': '#d1a6a6',
        'dark-pink-btn-hover': '#b88f8f',
      },
    },
  },
  plugins: [],
};
