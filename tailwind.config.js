/** @type {import('tailwindcss').Config} */
const accent = { 50:'#eefaf4',100:'#d5f2e3',200:'#ade4c9',300:'#78cfaa',400:'#43b389',500:'#229770',600:'#147a5a',700:'#11614a',800:'#104d3c',900:'#0d3f32' };
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        indigo: accent, blue: accent,
        gray: { 50:'#f7f5ef',100:'#eeebe2',200:'#ddd8cb',300:'#c4beae',400:'#989384',500:'#716d62',600:'#555248',700:'#34362f',800:'#1e211c',900:'#131511' },
      },
      fontFamily: {
        sans: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
