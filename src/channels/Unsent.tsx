import { Box, Typography, Container } from '@mui/material';
import { motion } from 'framer-motion';
import { copy } from '../content/copy';

export default function Unsent() {
  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#0E0B08', py: 12, position: 'relative' }}>
      <Container maxWidth="sm">
        <Typography
          variant="overline"
          sx={{ color: '#C8964A', fontSize: 11, display: 'block', mb: 4, textAlign: 'center' }}
        >
          CHANNEL 03  ·  UNSENT
        </Typography>

        <motion.div
          initial={{ opacity: 0, y: 30, rotate: 0 }}
          whileInView={{ opacity: 1, y: 0, rotate: -0.4 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
        >
          <Box
            sx={{
              backgroundColor: '#F4EBD9',
              color: '#0E0B08',
              p: { xs: 4, md: 7 },
              position: 'relative',
              boxShadow: '0 30px 80px rgba(0,0,0,0.55)',
              border: '1px solid #C4C4C4',
            }}
          >
            <Box sx={{ textAlign: 'center', borderBottom: '1px solid #5B1A18', pb: 2, mb: 4 }}>
              <Typography
                sx={{
                  fontFamily: '"Playfair Display", Georgia, serif',
                  fontSize: 11,
                  letterSpacing: '0.4em',
                  color: '#5B1A18',
                  fontStyle: 'italic',
                }}
              >
                {copy.unsent.letterhead}
              </Typography>
            </Box>

            <Typography
              sx={{
                fontFamily: '"Playfair Display", Georgia, serif',
                fontStyle: 'italic',
                fontSize: 22,
                mb: 3,
              }}
            >
              <Box component="span" sx={{ textDecoration: 'line-through', opacity: 0.35, mr: 1 }}>
                Dear —
              </Box>
              You,
            </Typography>

            {copy.unsent.lines.map((line, i) => (
              <Typography
                key={i}
                sx={{
                  fontFamily: '"IBM Plex Mono", monospace',
                  fontSize: 14,
                  lineHeight: 1.95,
                  mb: line === '' ? 1.5 : 0,
                  color: '#0E0B08',
                  opacity: i === 5 ? 0.55 : 1,
                }}
              >
                {line || ' '}
              </Typography>
            ))}

            <Typography
              sx={{
                mt: 4,
                fontFamily: '"Playfair Display", Georgia, serif',
                fontStyle: 'italic',
                fontSize: 14,
                color: '#5B1A18',
                textAlign: 'right',
              }}
            >
              {copy.unsent.sign}
            </Typography>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
}
