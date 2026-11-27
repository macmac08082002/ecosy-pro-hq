/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#090A0F',
        surface: '#11131A',
        elevated: '#161922',
        accent: {
          cyan: '#22D3EE',
          emerald: '#10B981',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', '"Be Vietnam Pro"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', '"Be Vietnam Pro"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.035em',
      },
    },
  },
  plugins: [],
};
