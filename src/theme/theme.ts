import { createTheme } from '@mui/material/styles';

export const palette = {
  cream: '#F4EBD9',
  oxblood: '#5B1A18',
  ochre: '#C8964A',
  chrome: '#C4C4C4',
  crtBlue: '#5BA8C4',
  black: '#0E0B08',
  phosphor: '#9CFFB5',
};

const theme = createTheme({
  palette: {
    mode: 'dark',
    background: { default: palette.black, paper: palette.cream },
    primary: { main: palette.oxblood },
    secondary: { main: palette.ochre },
    text: { primary: palette.cream, secondary: palette.chrome },
  },
  typography: {
    fontFamily: '"Inter", system-ui, sans-serif',
    h1: { fontFamily: '"Playfair Display", Georgia, serif', fontWeight: 400, fontStyle: 'italic', letterSpacing: '0.02em' },
    h2: { fontFamily: '"Playfair Display", Georgia, serif', fontWeight: 400, letterSpacing: '0.02em' },
    h3: { fontFamily: '"Playfair Display", Georgia, serif', fontWeight: 400 },
    h4: { fontFamily: '"Playfair Display", Georgia, serif', fontWeight: 400 },
    body1: { fontFamily: '"Inter", system-ui, sans-serif', lineHeight: 1.7 },
    body2: { fontFamily: '"Inter", system-ui, sans-serif', lineHeight: 1.7 },
    overline: { fontFamily: '"IBM Plex Mono", monospace', letterSpacing: '0.2em', fontWeight: 500 },
    caption: { fontFamily: '"IBM Plex Mono", monospace', letterSpacing: '0.1em' },
  },
});

export default theme;
