/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#080910',
        obsidian: '#0E101C',
        violet: {
          electric: '#9B5CFF',
        },
        cyan: {
          neon: '#42E8FF',
        },
        pink: {
          soft: '#FF77C8',
        },
      },
      fontFamily: {
        display: ['"Syne"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      backgroundImage: {
        'aurora-glow':
          'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(155, 92, 255, 0.25), transparent), radial-gradient(ellipse 60% 40% at 85% 20%, rgba(66, 232, 255, 0.14), transparent)',
      },
      boxShadow: {
        violet: '0 0 40px -10px rgba(155, 92, 255, 0.45)',
        cyan: '0 0 40px -10px rgba(66, 232, 255, 0.35)',
        glass: '0 20px 60px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
      },
    },
  },
  plugins: [],
};
