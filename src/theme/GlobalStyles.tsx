import { GlobalStyles as MUIGlobalStyles } from '@mui/material';

const grainSvg = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.06 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`;

export default function GlobalStyles() {
  return (
    <MUIGlobalStyles
      styles={{
        'html, body, #root': {
          margin: 0,
          padding: 0,
          backgroundColor: '#0E0B08',
          color: '#F4EBD9',
          minHeight: '100%',
        },
        html: {
          scrollBehavior: 'smooth',
        },
        body: {
          backgroundImage: grainSvg,
          backgroundRepeat: 'repeat',
        },
        '*': { boxSizing: 'border-box' },
        '::selection': { background: '#5B1A18', color: '#F4EBD9' },
        '@keyframes blink': { '50%': { opacity: 0 } },
      }}
    />
  );
}
