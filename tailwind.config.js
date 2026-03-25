/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#0f0f1a',
        panel: '#1a1a2e',
        accent: '#6366f1',
        'text-primary': '#e2e8f0',
        'text-secondary': '#94a3b8',
        border: '#2d2d44',
      },
    },
  },
  plugins: [],
};
