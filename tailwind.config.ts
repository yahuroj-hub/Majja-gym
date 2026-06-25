import type { Config } from 'tailwindcss';
const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Barlow Condensed', 'sans-serif'],
      },
      colors: {
        brand: {
          red: '#E63946',
          dark: '#0A0A0A',
          charcoal: '#1C1C1E',
          mid: '#2C2C2E',
          light: '#F5F5F5',
          muted: '#6B6B6B',
        },
      },
    },
  },
  plugins: [],
};
export default config;
