export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#8B6F47',
        'primary-dark': '#6B5637',
        'secondary': '#1E6FA0',
        'secondary-light': '#3B9FCD',
        'bg-light': '#F5F5F5',
        'text-dark': '#171717',
        'text-muted': '#666666',
        'border-light': '#E0E0E0',
      },
      fontFamily: {
        'sans': ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

