/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './content/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        mist: '#E9EEF3',
        white: '#FFFFFF',
        ink: '#0D1B2A',
        slate: '#465568',
        cobalt: '#1D3FD8',
        clipPaper: '#F1EAD8',
        clipInk: '#18140F',
        clipRust: '#C1502E',
        clipMoss: '#2F4B3C',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', '"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        serif: ['"Newsreader Variable"', '"Newsreader"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
