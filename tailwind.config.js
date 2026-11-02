/** @type {import('tailwindcss').Config} */
module.exports = {
  // Application shell only. The worksheet paper / export styles are built
  // separately by tailwind-export.config.js and must stay independent.
  content: [
    './index.html',
    './index.tsx',
    './App.tsx',
    './components/**/*.tsx',
    '!./components/**/__tests__/**',
  ],
  // The workspace toggles themes with <html data-theme="light|dark">.
  // Tailwind's `dark:` variants (and any future ones) follow that attribute,
  // never the OS preference, so the toggle stays in control.
  darkMode: ['selector', '[data-theme="dark"]'],
  corePlugins: {
    preflight: true,
  },
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'Noto Sans SC',
          'sans-serif',
        ],
      },
    },
  },
  plugins: [],
};
