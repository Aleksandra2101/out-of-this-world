import { Box, Typography, Container } from '@mui/material';
import { motion } from 'framer-motion';
import { copy } from '../content/copy';

const palettes = [
  { bg: '#5B1A18', fg: '#F4EBD9' },
  { bg: '#C8964A', fg: '#0E0B08' },
  { bg: '#5BA8C4', fg: '#F4EBD9' },
  { bg: '#0E0B08', fg: '#C8964A' },
  { bg: '#C4C4C4', fg: '#5B1A18' },
  { bg: '#F4EBD9', fg: '#5B1A18' },
];

export default function TheFeed() {
  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#F4EBD9', color: '#0E0B08', py: 10 }}>
      <Container maxWidth="lg">
        <Box sx={{ borderBottom: '4px double #0E0B08', pb: 2, mb: 6, textAlign: 'center' }}>
          <Typography
            sx={{
              fontFamily: '"Playfair Display", Georgia, serif',
              fontSize: { xs: 40, md: 68 },
              fontWeight: 700,
              letterSpacing: '0.04em',
              color: '#0E0B08',
            }}
          >
            {copy.feed.masthead}
          </Typography>
          <Typography
            variant="caption"
            sx={{ display: 'block', color: '#5B1A18', letterSpacing: '0.3em', mt: 1 }}
          >
            {copy.feed.sub}
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gap: 4,
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3, 1fr)' },
          }}
        >
          {copy.feed.portraits.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.12 }}
            >
              <Portrait name={p.name} caption={p.caption} index={i} />
            </motion.div>
          ))}
        </Box>
      </Container>
    </Box>
  );
}

function Portrait({ name, caption, index }: { name: string; caption: string; index: number }) {
  const p = palettes[index % palettes.length];
  return (
    <Box>
      <Box
        sx={{
          aspectRatio: '3 / 4',
          backgroundColor: p.bg,
          position: 'relative',
          overflow: 'hidden',
          mb: 1.5,
          border: '1px solid #0E0B08',
        }}
      >
        <Silhouette color={p.fg} variant={index % 3} />
      </Box>
      <Typography
        sx={{
          fontFamily: '"Playfair Display", Georgia, serif',
          fontWeight: 700,
          fontSize: 16,
          mb: 0.5,
          color: '#0E0B08',
        }}
      >
        {name}
      </Typography>
      <Typography
        sx={{
          fontFamily: '"IBM Plex Mono", monospace',
          fontSize: 12,
          color: '#5B1A18',
          lineHeight: 1.6,
        }}
      >
        {caption}
      </Typography>
    </Box>
  );
}

function Silhouette({ color, variant }: { color: string; variant: number }) {
  if (variant === 0) {
    return (
      <svg viewBox="0 0 100 130" style={{ width: '100%', height: '100%', display: 'block' }}>
        <circle cx="50" cy="40" r="22" fill={color} />
        <path d="M 16 130 Q 50 70 84 130 Z" fill={color} />
      </svg>
    );
  }
  if (variant === 1) {
    return (
      <svg viewBox="0 0 100 130" style={{ width: '100%', height: '100%', display: 'block' }}>
        <ellipse cx="50" cy="38" rx="20" ry="25" fill={color} />
        <path d="M 22 130 Q 30 88 50 80 Q 70 88 78 130 Z" fill={color} />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 100 130" style={{ width: '100%', height: '100%', display: 'block' }}>
      <circle cx="50" cy="36" r="20" fill={color} />
      <rect x="35" y="48" width="30" height="6" fill={color} />
      <path d="M 26 130 Q 26 80 50 75 Q 74 80 74 130 Z" fill={color} />
    </svg>
  );
}
