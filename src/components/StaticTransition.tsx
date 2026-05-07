import { Box } from '@mui/material';

const noiseSvg = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='12'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.6 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`;

export default function StaticTransition() {
  return (
    <Box
      aria-hidden
      sx={{
        height: 6,
        backgroundImage: noiseSvg,
        backgroundRepeat: 'repeat',
        opacity: 0.35,
        mixBlendMode: 'screen',
      }}
    />
  );
}
