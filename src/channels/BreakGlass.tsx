import { Box, Typography, Container } from '@mui/material';
import { motion } from 'framer-motion';
import { copy } from '../content/copy';

export default function BreakGlass() {
  return (
    <>
      <Costume />
      <Glass />
    </>
  );
}

function Costume() {
  const c = copy.breakGlass.costume;
  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundColor: '#5B1A18',
        py: 12,
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: { xs: '60%', md: '40%' },
          height: '100%',
          backgroundImage:
            'repeating-linear-gradient(90deg, transparent 0 28px, rgba(244,235,217,0.08) 28px 30px)',
          pointerEvents: 'none',
        }}
      />
      <Container maxWidth="lg" sx={{ position: 'relative' }}>
        <Typography
          sx={{
            fontFamily: '"Orbitron", system-ui, sans-serif',
            fontWeight: 700,
            fontSize: 11,
            letterSpacing: '0.4em',
            color: '#C8964A',
            mb: 1,
          }}
        >
          {c.label}
        </Typography>
        <Typography
          sx={{
            fontFamily: '"Orbitron", system-ui, sans-serif',
            fontWeight: 400,
            fontSize: 13,
            letterSpacing: '0.3em',
            color: '#F4EBD9',
            opacity: 0.6,
            mb: 5,
          }}
        >
          ◇ {c.eyebrow} ◇
        </Typography>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1 }}
        >
          <Typography
            sx={{
              fontFamily: '"Bungee", "Orbitron", sans-serif',
              fontSize: { xs: 64, sm: 96, md: 168 },
              lineHeight: 0.95,
              color: '#F4EBD9',
              letterSpacing: '-0.02em',
              mb: 2,
              textShadow: '6px 6px 0 #0E0B08, 8px 8px 0 #C8964A',
            }}
          >
            {c.headline}
          </Typography>
          <Typography
            sx={{
              fontFamily: '"IBM Plex Mono", monospace',
              fontStyle: 'italic',
              fontSize: { xs: 16, md: 22 },
              color: '#C8964A',
              letterSpacing: '0.02em',
              mb: 6,
            }}
          >
            {c.tagline}
          </Typography>

          <Box sx={{ maxWidth: 560 }}>
            {c.body.map((line, i) => (
              <Typography
                key={i}
                sx={{
                  fontFamily: '"IBM Plex Mono", monospace',
                  fontSize: { xs: 14, md: 17 },
                  lineHeight: 1.85,
                  color: '#F4EBD9',
                  mb: line === '' ? 1.5 : 0,
                }}
              >
                {line || ' '}
              </Typography>
            ))}
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
}

function Glass() {
  const g = copy.breakGlass.glass;
  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundColor: '#0E0B08',
        py: 14,
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      {/* warning stripes */}
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 14,
          backgroundImage:
            'repeating-linear-gradient(45deg, #C8964A 0 14px, #0E0B08 14px 28px)',
        }}
      />
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 14,
          backgroundImage:
            'repeating-linear-gradient(45deg, #C8964A 0 14px, #0E0B08 14px 28px)',
        }}
      />

      <Container maxWidth="md" sx={{ position: 'relative', textAlign: 'center' }}>
        <Typography
          sx={{
            fontFamily: '"Orbitron", system-ui, sans-serif',
            fontWeight: 700,
            fontSize: 11,
            letterSpacing: '0.4em',
            color: '#C8964A',
            mb: 1,
          }}
        >
          {g.label}
        </Typography>
        <Typography
          sx={{
            fontFamily: '"Orbitron", system-ui, sans-serif',
            fontSize: 12,
            letterSpacing: '0.3em',
            color: '#5BA8C4',
            mb: 6,
          }}
        >
          ⚠  {g.eyebrow}  ⚠
        </Typography>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
        >
          <Box
            sx={{
              border: '4px solid #C8964A',
              p: { xs: 4, md: 8 },
              backgroundColor: 'rgba(200, 150, 74, 0.04)',
              position: 'relative',
              boxShadow: '0 0 0 1px #0E0B08, 0 0 0 6px #5B1A18',
            }}
          >
            <Typography
              sx={{
                fontFamily: '"Monoton", "Orbitron", system-ui, sans-serif',
                fontSize: { xs: 56, sm: 84, md: 132 },
                lineHeight: 0.95,
                color: '#F4EBD9',
                letterSpacing: '0.02em',
                mb: 3,
                background:
                  'linear-gradient(180deg, #F4EBD9 0%, #C4C4C4 48%, #6e6e6e 50%, #F4EBD9 65%, #C4C4C4 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                filter: 'drop-shadow(0 0 30px rgba(91, 168, 196, 0.35))',
              }}
            >
              {g.headline}
            </Typography>
            <Typography
              sx={{
                fontFamily: '"IBM Plex Mono", monospace',
                fontStyle: 'italic',
                fontSize: { xs: 16, md: 22 },
                color: '#C8964A',
                letterSpacing: '0.05em',
                mb: 6,
              }}
            >
              {g.tagline}
            </Typography>
            <Box>
              {g.body.map((line, i) => (
                <Typography
                  key={i}
                  sx={{
                    fontFamily: '"IBM Plex Mono", monospace',
                    fontSize: { xs: 15, md: 18 },
                    lineHeight: 1.9,
                    color: '#F4EBD9',
                    mb: line === '' ? 1.5 : 0,
                    fontWeight: i === g.body.length - 1 ? 500 : 400,
                  }}
                >
                  {line || ' '}
                </Typography>
              ))}
            </Box>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
}
