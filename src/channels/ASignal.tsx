import { Box, Typography, Container } from '@mui/material';
import { motion } from 'framer-motion';
import { copy } from '../content/copy';

export default function ASignal() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundColor: '#0E0B08',
        py: 14,
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <motion.div
        aria-hidden
        initial={{ opacity: 0.15 }}
        animate={{ opacity: [0.15, 0.5, 0.15] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(ellipse at center, rgba(91, 168, 196, 0.32), transparent 60%)',
        }}
      />
      <Container maxWidth="sm" sx={{ position: 'relative', textAlign: 'center' }}>
        <Typography
          sx={{
            fontFamily: '"Orbitron", system-ui, sans-serif',
            fontWeight: 700,
            color: '#5BA8C4',
            fontSize: 11,
            letterSpacing: '0.5em',
            mb: 6,
            display: 'block',
          }}
        >
          {copy.signal.label}  ·  {copy.signal.incoming}
        </Typography>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 2.5 }}
        >
          <Typography
            sx={{
              fontFamily: '"Playfair Display", Georgia, serif',
              fontStyle: 'italic',
              fontSize: { xs: 36, md: 60 },
              color: '#F4EBD9',
              lineHeight: 1.2,
              mb: 3,
              filter: 'drop-shadow(0 0 24px rgba(91,168,196,0.45))',
            }}
          >
            {copy.signal.line1}
          </Typography>
          <Typography
            sx={{
              fontFamily: '"Playfair Display", Georgia, serif',
              fontSize: { xs: 22, md: 32 },
              color: '#C8964A',
              lineHeight: 1.4,
              mb: 1,
            }}
          >
            {copy.signal.line2}
          </Typography>
          <Typography
            sx={{
              fontFamily: '"Playfair Display", Georgia, serif',
              fontStyle: 'italic',
              fontSize: { xs: 26, md: 38 },
              color: '#F4EBD9',
              lineHeight: 1.4,
              mb: 8,
            }}
          >
            {copy.signal.line3}
          </Typography>

          <Typography
            sx={{
              fontFamily: '"Orbitron", system-ui, sans-serif',
              color: '#5BA8C4',
              display: 'block',
              letterSpacing: '0.25em',
              opacity: 0.85,
              fontSize: 11,
            }}
          >
            {copy.signal.footer}
          </Typography>
        </motion.div>
      </Container>
    </Box>
  );
}
