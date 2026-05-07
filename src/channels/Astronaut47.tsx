import { Box, Typography, Container } from '@mui/material';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { copy } from '../content/copy';
import { MultilineTypewriter } from '../components/TypewriterText';

export default function Astronaut47() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-200px' });

  return (
    <Box
      ref={ref}
      sx={{
        minHeight: '100vh',
        backgroundColor: '#0E0B08',
        py: 12,
        position: 'relative',
        '&::before': {
          content: '""',
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'radial-gradient(ellipse at center, rgba(156, 255, 181, 0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        },
        '&::after': {
          content: '""',
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'repeating-linear-gradient(0deg, rgba(156,255,181,0.05) 0px, rgba(156,255,181,0.05) 1px, transparent 1px, transparent 4px)',
          pointerEvents: 'none',
        },
      }}
    >
      <Container maxWidth="md" sx={{ position: 'relative' }}>
        <Typography
          sx={{
            fontFamily: '"Orbitron", system-ui, sans-serif',
            fontWeight: 700,
            color: '#9CFFB5',
            fontSize: 11,
            letterSpacing: '0.4em',
            display: 'block',
            mb: 5,
          }}
        >
          CHANNEL 04  ·  TRANSMISSION
        </Typography>
        <Box
          sx={{
            fontFamily: '"VT323", "IBM Plex Mono", monospace',
            color: '#9CFFB5',
            fontSize: { xs: 20, md: 28 },
            lineHeight: 1.5,
            textShadow: '0 0 12px rgba(156, 255, 181, 0.6)',
          }}
        >
          <Typography
            sx={{
              fontFamily: 'inherit',
              color: 'inherit',
              fontSize: 'inherit',
              mb: 3,
              opacity: 0.7,
              lineHeight: 'inherit',
            }}
          >
            &gt; {copy.astronaut.header}
          </Typography>
          {isInView && (
            <MultilineTypewriter
              lines={copy.astronaut.body}
              speed={32}
              pause={420}
              startDelay={300}
            />
          )}
        </Box>
      </Container>
    </Box>
  );
}
