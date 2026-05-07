import { Box, Typography, Container } from '@mui/material';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { copy } from '../content/copy';

export default function TheBrochure() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const sublineOpacity = useTransform(scrollYProgress, [0.4, 0.65], [0, 1]);
  const bgFilter = useTransform(scrollYProgress, [0.3, 0.75], ['saturate(1.15)', 'saturate(0.35)']);

  return (
    <Box
      ref={ref}
      sx={{
        minHeight: '100vh',
        backgroundColor: '#C8964A',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        py: 12,
      }}
    >
      <motion.div
        aria-hidden
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          filter: bgFilter,
          backgroundImage: `
            radial-gradient(circle at 18% 28%, #5B1A18 0 78px, transparent 80px),
            radial-gradient(circle at 82% 65%, #F4EBD9 0 110px, transparent 112px),
            radial-gradient(circle at 50% 95%, #0E0B08 0 60px, transparent 62px)
          `,
          backgroundSize: '100% 100%',
          opacity: 0.85,
        }}
      />
      <Container maxWidth="md" sx={{ position: 'relative', zIndex: 2 }}>
        <Typography
          sx={{
            fontFamily: '"Orbitron", system-ui, sans-serif',
            fontWeight: 700,
            color: '#5B1A18',
            fontSize: 11,
            letterSpacing: '0.4em',
            display: 'block',
            mb: 3,
          }}
        >
          CHANNEL 01  ·  THE BROCHURE
        </Typography>
        <Typography
          sx={{
            fontFamily: '"Bungee", "Orbitron", sans-serif',
            fontSize: { xs: 56, sm: 88, md: 156 },
            color: '#F4EBD9',
            lineHeight: 0.92,
            letterSpacing: '-0.01em',
            mb: 6,
            textShadow: '5px 5px 0 #5B1A18, 8px 8px 0 #0E0B08',
          }}
        >
          {copy.brochure.headline}
        </Typography>
        <motion.div style={{ opacity: sublineOpacity }}>
          <Typography
            sx={{
              fontFamily: '"IBM Plex Mono", monospace',
              fontSize: { xs: 14, md: 18 },
              color: '#0E0B08',
              maxWidth: 540,
              lineHeight: 1.7,
              letterSpacing: '0.02em',
            }}
          >
            {copy.brochure.subline}
          </Typography>
        </motion.div>
      </Container>
    </Box>
  );
}
