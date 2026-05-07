import { Box, Typography, Container } from '@mui/material';
import { motion } from 'framer-motion';
import { copy } from '../content/copy';
import CRTFrame from '../components/CRTFrame';

export default function TuneIn() {
  return (
    <CRTFrame
      scanlines
      sx={{
        backgroundColor: '#0E0B08',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        position: 'relative',
      }}
    >
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at center, rgba(91,168,196,0.15) 0%, transparent 65%)',
          pointerEvents: 'none',
        }}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.04, filter: 'blur(8px)' }}
        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        transition={{ duration: 1.6, ease: [0.4, 0, 0.2, 1] }}
        style={{ width: '100%', position: 'relative' }}
      >
        <Container maxWidth="md">
          <Typography
            sx={{
              fontFamily: '"Orbitron", system-ui, sans-serif',
              fontWeight: 700,
              color: '#5BA8C4',
              fontSize: 12,
              letterSpacing: '0.45em',
              display: 'block',
              mb: 5,
            }}
          >
            ◆  NOW BROADCASTING  ◆
          </Typography>
          <Typography
            sx={{
              fontFamily: '"Monoton", "Orbitron", system-ui, sans-serif',
              fontWeight: 400,
              fontSize: { xs: 64, sm: 96, md: 168 },
              lineHeight: 0.92,
              letterSpacing: '0.02em',
              mb: 5,
              background:
                'linear-gradient(180deg, #F4EBD9 0%, #C4C4C4 45%, #5e5e5e 50%, #F4EBD9 62%, #C4C4C4 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              filter: 'drop-shadow(0 0 38px rgba(91, 168, 196, 0.4))',
            }}
          >
            BETWEEN
            <br />
            STATIONS
          </Typography>
          <Typography
            sx={{
              fontFamily: '"IBM Plex Mono", monospace',
              color: '#C4C4C4',
              fontSize: 13,
              letterSpacing: '0.18em',
              mt: 6,
            }}
          >
            {copy.tuneIn.subtitle}
          </Typography>
          <motion.div
            animate={{ opacity: [0.3, 0.9, 0.3] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Typography
              sx={{
                fontFamily: '"Orbitron", system-ui, sans-serif',
                color: '#C8964A',
                letterSpacing: '0.5em',
                fontSize: 10,
                display: 'block',
                mt: 10,
              }}
            >
              ↓  SCROLL  ↓
            </Typography>
          </motion.div>
        </Container>
      </motion.div>
    </CRTFrame>
  );
}
