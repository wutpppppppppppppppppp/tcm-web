import type { Config } from 'tailwindcss';

export default {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  // Touch screens keep `:hover` stuck on the last thing tapped.
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      colors: {
        // The logo green (`mark`) is too light for text on white, so text and
        // buttons use the darker `brand`.
        brand: { DEFAULT: '#1A7A3D', dark: '#14602F', mark: '#25A954', bright: '#2DB55E', glow: '#4CC777' },
        ink: { DEFAULT: '#14221B', deep: '#0C1711', soft: '#4B5B53', faint: '#5F6F66' },
        line: { DEFAULT: '#D8E0DA', strong: '#75857C' },
        wash: { DEFAULT: '#F4F6F4', dark: '#E3EBE5' },
        mist: '#C9D4CD',
        sack: '#EDEBE3',
      },
    },
  },
  plugins: [],
} satisfies Config;
