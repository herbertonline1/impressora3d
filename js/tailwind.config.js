tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        display: ['Fredoka', 'sans-serif'],
        sans: ['Nunito', 'sans-serif'],
      },
      colors: {
        kawaii: {
          bg: '#FFF7FC',
          surface: '#FFFFFF',
          border: '#F2C9E3',
          plum: '#2E1733',
          plumSoft: '#6E536A',
          pink: '#D000C0',
          lilac: '#8125B8',
          orange: '#F07800',
          gold: '#F0C000',
          mint: '#16A34A',
        }
      },
      boxShadow: {
        card: '0 14px 36px rgba(46, 23, 51, 0.08)',
        pill: '0 10px 24px rgba(208, 0, 192, 0.25)',
        soft: '0 8px 20px rgba(46, 23, 51, 0.06)',
      }
    }
  }
};
