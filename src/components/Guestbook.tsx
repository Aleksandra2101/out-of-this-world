import { Box, Typography, Container, TextField } from '@mui/material';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { copy } from '../content/copy';

const STORAGE_KEY = 'between-stations:transmissions';

export default function Guestbook() {
  const [input, setInput] = useState('');
  const [transmissions, setTransmissions] = useState<string[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setTransmissions(JSON.parse(stored));
    } catch {
      // ignore
    }
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    const next = [...transmissions, trimmed];
    setTransmissions(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
    setInput('');
  };

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#0E0B08', py: 12, display: 'flex', alignItems: 'center' }}>
      <Container maxWidth="sm">
        <Typography
          variant="overline"
          sx={{ color: '#C8964A', fontSize: 11, mb: 5, display: 'block', textAlign: 'center' }}
        >
          {copy.guestbook.signoff}
        </Typography>

        <Typography
          sx={{
            fontFamily: '"IBM Plex Mono", monospace',
            color: '#F4EBD9',
            fontSize: 14,
            mb: 3,
            opacity: 0.85,
          }}
        >
          &gt; {copy.guestbook.prompt}
        </Typography>

        <Box component="form" onSubmit={submit}>
          <Box sx={{ display: 'flex', alignItems: 'center', borderBottom: '1px solid #C4C4C4', mb: 4 }}>
            <Typography
              sx={{ fontFamily: '"IBM Plex Mono", monospace', color: '#9CFFB5', fontSize: 14, mr: 1 }}
            >
              &gt;
            </Typography>
            <TextField
              fullWidth
              variant="standard"
              placeholder={copy.guestbook.placeholder}
              value={input}
              onChange={e => setInput(e.target.value)}
              slotProps={{
                input: {
                  disableUnderline: true,
                  sx: {
                    fontFamily: '"IBM Plex Mono", monospace',
                    color: '#F4EBD9',
                    fontSize: 14,
                    '& input::placeholder': { color: '#C4C4C4', opacity: 0.5 },
                  },
                },
              }}
            />
          </Box>
        </Box>

        {transmissions.length > 0 && (
          <Box sx={{ mt: 4 }}>
            <Typography
              variant="caption"
              sx={{ color: '#C8964A', mb: 2, display: 'block' }}
            >
              ◆ LOG ◆
            </Typography>
            {transmissions.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Typography
                  sx={{
                    fontFamily: '"IBM Plex Mono", monospace',
                    fontSize: 13,
                    color: '#F4EBD9',
                    mb: 1,
                    pl: 2,
                    borderLeft: '1px solid #5B1A18',
                    opacity: 0.85,
                  }}
                >
                  {t}
                </Typography>
              </motion.div>
            ))}
          </Box>
        )}

        <Box
          sx={{
            mt: 12,
            height: 60,
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Box sx={{ width: '100%', height: 1, backgroundColor: '#C4C4C4', opacity: 0.2 }} />
          <Typography
            variant="caption"
            sx={{
              position: 'absolute',
              backgroundColor: '#0E0B08',
              px: 2,
              color: '#5B1A18',
              letterSpacing: '0.4em',
              fontSize: 10,
            }}
          >
            END OF TRANSMISSION
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
