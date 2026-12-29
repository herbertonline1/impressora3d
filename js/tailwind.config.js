tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        display: ['Fredoka', 'sans-serif'],
        sans: ['Nunito', 'sans-serif'],
      },
      colors: {
        kawaii: {
          bg: '#F8F1F6',
          surface: '#FFFFFF',
          border: '#E6D5E2',
          plum: '#241B2B',
          plumSoft: '#5C4D68',
          pink: '#D9468F',
          lilac: '#7C5DFA',
          mint: '#16A34A',
        }
      },
      boxShadow: {
        card: '0 14px 36px rgba(36, 27, 43, 0.08)',
        pill: '0 10px 24px rgba(217, 70, 143, 0.25)',
        soft: '0 8px 20px rgba(36, 27, 43, 0.06)',
      }
    }
  }
};
