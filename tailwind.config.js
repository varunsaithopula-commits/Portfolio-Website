/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ground: '#FFFFFF',
        titanium: '#F5F5F7',
        'titanium-elevated': '#FFFFFF',
        'titanium-hover': '#EBEBF0',
        ink: '#1D1D1F',
        'ink-muted': '#515154',
        'pro-blue': '#0066CC',
        'pro-blue-hover': '#0055B3',
        'on-pro-blue': '#FFFFFF',
        hairline: '#D2D2D7',
        'dark-ground': '#0B0B0E',
        'dark-titanium': '#151518',
        'dark-titanium-elevated': '#1E1E22',
        'dark-titanium-hover': '#26262C',
        'dark-ink': '#F5F5F7',
        'dark-ink-muted': '#A1A1A6',
        'dark-pro-blue': '#2997FF',
        'dark-pro-blue-hover': '#47A6FF',
        'dark-on-pro-blue': '#001529',
        'dark-hairline': '#2C2C32',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        bento: '24px',
        tile: '16px',
        pill: '9999px',
      },
      boxShadow: {
        apple: '0 2px 12px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.03)',
        'apple-hover': '0 10px 30px rgba(0, 0, 0, 0.07), 0 2px 6px rgba(0, 0, 0, 0.04)',
        'apple-dark': '0 4px 20px rgba(0, 0, 0, 0.35)',
      },
    },
  },
  plugins: [],
};
