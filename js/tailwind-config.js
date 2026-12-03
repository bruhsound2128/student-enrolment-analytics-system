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
