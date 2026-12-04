/*
===============================================================================
FILE PURPOSE: Defines the project's shared Tailwind design tokens.

Tailwind is a utility-first CSS framework. The HTML uses classes such as bg-paper,
text-brand, font-serif and border-line. Those are not Tailwind's default names;
this configuration adds them so every page uses the same colour and typography.

HOW THE OBJECT IS STRUCTURED:
- tailwind.config is the configuration object read by the Tailwind CDN script.
- theme.extend adds to Tailwind's built-in theme rather than replacing it.
- colors maps short class-name tokens to hexadecimal colour values.
- fontFamily maps semantic names (serif, sans, mono) to ordered font fallbacks.
- The order of font names matters: the browser tries the first available font,
  then falls back to the next if it cannot load the preferred font.
===============================================================================
*/
// Shared Tailwind settings: every page loads this file, so colours and fonts stay the same everywhere.
tailwind.config = {
  theme: {
    extend: {
      colors: {
        paper: '#f6f3ec',        // page background
        card: '#fffdf8',         // table / panel background
        ink: '#1c2420',          // main text
        muted: '#5d675f',        // secondary text
        line: '#d9d3c4',         // borders
        brand: '#24493d',        // dark green: links, headings, buttons
        'brand-soft': '#e2ebe5', // light green: hover and highlights
        boys: '#2f5f8a',         // blue used for boys in every chart
        girls: '#c8732a',        // orange used for girls in every chart
      },
      fontFamily: {
        serif: ['"Source Serif 4"', 'Georgia', 'serif'],
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
    },
  },
};
