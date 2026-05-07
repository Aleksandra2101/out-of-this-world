import { Box, Typography, Container } from '@mui/material';
import { motion } from 'framer-motion';
import { copy } from '../content/copy';

export default function WeatherFromElsewhere() {
  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#5BA8C4', py: 10, position: 'relative' }}>
      <Container maxWidth="md">
        <Typography
          sx={{
            fontFamily: '"Orbitron", system-ui, sans-serif',
            fontWeight: 700,
            color: '#0E0B08',
            fontSize: 11,
            letterSpacing: '0.4em',
            display: 'block',
            mb: 4,
          }}
        >
          CHANNEL 05  ·  THE WEATHER FROM ELSEWHERE
        </Typography>
        <Typography
          sx={{
            fontFamily: '"Bungee", "Orbitron", sans-serif',
            fontSize: { xs: 38, sm: 52, md: 88 },
            color: '#F4EBD9',
            mb: 1,
            lineHeight: 0.95,
            letterSpacing: '-0.01em',
            textShadow: '4px 4px 0 #0E0B08',
          }}
        >
          {copy.weather.header}
        </Typography>
        <Typography
          variant="caption"
          sx={{ color: '#0E0B08', letterSpacing: '0.25em', mb: 6, display: 'block', mt: 1 }}
        >
          {copy.weather.sub}
        </Typography>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
            gap: 4,
            alignItems: 'start',
          }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
          >
            <WeatherMap />
          </motion.div>

          <Box sx={{ backgroundColor: '#F4EBD9', color: '#0E0B08', p: 4, border: '2px solid #0E0B08' }}>
            <Typography
              sx={{
                fontFamily: '"Orbitron", system-ui, sans-serif',
                fontWeight: 700,
                fontSize: 11,
                letterSpacing: '0.3em',
                display: 'block',
                mb: 2,
                color: '#5B1A18',
              }}
            >
              ◆ FORECAST ◆
            </Typography>
            {copy.weather.forecast.map((line, i) => (
              <Typography
                key={i}
                sx={{
                  fontFamily: '"IBM Plex Mono", monospace',
                  fontSize: { xs: 14, md: 16 },
                  lineHeight: 1.8,
                  mb: line === '' ? 1.5 : 0,
                }}
              >
                {line || ' '}
              </Typography>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

function WeatherMap() {
  return (
    <svg viewBox="0 0 400 300" style={{ width: '100%', height: 'auto', display: 'block' }}>
      <defs>
        <pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="#0E0B08" opacity="0.3" />
        </pattern>
      </defs>
      <path
        d="M 50 100 Q 80 60 140 70 Q 200 50 260 80 Q 330 70 360 130 Q 370 200 320 240 Q 250 270 180 250 Q 100 260 60 200 Q 30 150 50 100 Z"
        fill="#F4EBD9"
        stroke="#0E0B08"
        strokeWidth="2"
      />
      <path
        d="M 50 100 Q 80 60 140 70 Q 200 50 260 80 Q 330 70 360 130 Q 370 200 320 240 Q 250 270 180 250 Q 100 260 60 200 Q 30 150 50 100 Z"
        fill="url(#dots)"
      />
      <text x="100" y="148" fontSize="34" fill="#5B1A18">☁</text>
      <text x="200" y="120" fontSize="32" fill="#C8964A">☼</text>
      <text x="280" y="200" fontSize="32" fill="#5B1A18">☂</text>
      <text x="160" y="220" fontSize="14" fill="#0E0B08" fontFamily="IBM Plex Mono">62°</text>
      <text x="240" y="170" fontSize="14" fill="#0E0B08" fontFamily="IBM Plex Mono">71°</text>
      <text x="80" y="178" fontSize="9" fill="#0E0B08" fontFamily="IBM Plex Mono" letterSpacing="2">WEST</text>
      <text x="280" y="240" fontSize="9" fill="#0E0B08" fontFamily="IBM Plex Mono" letterSpacing="2">EAST</text>
    </svg>
  );
}
