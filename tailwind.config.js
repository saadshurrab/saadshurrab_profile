const font = ['"IBM Plex Sans"', '"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'];
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx}'],
  theme: { extend: {
    colors: { slate: {50:'rgb(var(--s50) / <alpha-value>)',100:'rgb(var(--s100) / <alpha-value>)',200:'rgb(var(--s200) / <alpha-value>)',300:'rgb(var(--s300) / <alpha-value>)',400:'rgb(var(--s400) / <alpha-value>)',500:'rgb(var(--s500) / <alpha-value>)',600:'rgb(var(--s600) / <alpha-value>)',700:'rgb(var(--s700) / <alpha-value>)',800:'rgb(var(--s800) / <alpha-value>)',900:'rgb(var(--s900) / <alpha-value>)',950:'rgb(var(--s950) / <alpha-value>)'}, cyan: {50:'rgb(var(--c50) / <alpha-value>)',100:'rgb(var(--c100) / <alpha-value>)',200:'rgb(var(--c200) / <alpha-value>)',300:'rgb(var(--c300) / <alpha-value>)',400:'rgb(var(--c400) / <alpha-value>)',500:'rgb(var(--c500) / <alpha-value>)',600:'rgb(var(--c600) / <alpha-value>)',700:'rgb(var(--c700) / <alpha-value>)',800:'rgb(var(--c800) / <alpha-value>)',900:'rgb(var(--c900) / <alpha-value>)',950:'rgb(var(--c950) / <alpha-value>)'}, blue: {50:'rgb(var(--c50) / <alpha-value>)',100:'rgb(var(--c100) / <alpha-value>)',200:'rgb(var(--c200) / <alpha-value>)',300:'rgb(var(--c300) / <alpha-value>)',400:'rgb(var(--c400) / <alpha-value>)',500:'rgb(var(--c500) / <alpha-value>)',600:'rgb(var(--c600) / <alpha-value>)',700:'rgb(var(--c700) / <alpha-value>)',800:'rgb(var(--c800) / <alpha-value>)',900:'rgb(var(--c900) / <alpha-value>)',950:'rgb(var(--c950) / <alpha-value>)'} },
    fontFamily: { sans: font, mono: font },
  } },
  plugins: [],
};
