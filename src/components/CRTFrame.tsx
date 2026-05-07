import { Box } from '@mui/material';
import type { BoxProps } from '@mui/material';

interface CRTFrameProps extends BoxProps {
  scanlines?: boolean;
}

export default function CRTFrame({ scanlines, children, sx, ...rest }: CRTFrameProps) {
  return (
    <Box
      sx={{
        position: 'relative',
        minHeight: '100vh',
        overflow: 'hidden',
        ...sx,
      }}
      {...rest}
    >
      {children}
      {scanlines && (
        <Box
          aria-hidden
          sx={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            backgroundImage:
              'repeating-linear-gradient(0deg, rgba(0,0,0,0.18) 0px, rgba(0,0,0,0.18) 1px, transparent 1px, transparent 3px)',
            mixBlendMode: 'multiply',
          }}
        />
      )}
    </Box>
  );
}
