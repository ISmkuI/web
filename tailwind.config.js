/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#6366f1',
        'primary-dark': '#4f46e5',
        sidebar: '#1e293b',
        // bigscreen editor theme
        panel: '#131629',
        panelBorder: '#1e2a4a',
        canvasBg: '#0a0e27',
        inputBg: '#1a2238',
        card: '#1e2a4a',
      },
    },
  },
  plugins: [],
};
