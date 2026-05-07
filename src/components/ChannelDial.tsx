import { Box, Typography, IconButton } from '@mui/material';
import { useState } from 'react';

interface Channel { id: string; label: string; }
interface ChannelDialProps { channels: Channel[]; }

export default function ChannelDial({ channels }: ChannelDialProps) {
  const [open, setOpen] = useState(false);

  return (
    <Box sx={{ position: 'fixed', bottom: { xs: 16, md: 32 }, right: { xs: 16, md: 32 }, zIndex: 100 }}>
      {open && (
        <Box
          sx={{
            position: 'absolute',
            bottom: 70,
            right: 0,
            backgroundColor: '#0E0B08',
            border: '1px solid #C4C4C4',
            padding: 1.5,
            minWidth: 160,
            boxShadow: '0 10px 30px rgba(0,0,0,0.6)',
          }}
        >
          {channels.map(c => (
            <Box
              key={c.id}
              component="a"
              href={`#${c.id}`}
              onClick={() => setOpen(false)}
              sx={{
                display: 'block',
                py: 0.7,
                px: 1,
                color: '#F4EBD9',
                textDecoration: 'none',
                fontFamily: '"Orbitron", system-ui, sans-serif',
                fontWeight: 500,
                fontSize: 11,
                letterSpacing: '0.18em',
                cursor: 'pointer',
                '&:hover': { color: '#C8964A', backgroundColor: 'rgba(196,196,196,0.06)' },
              }}
            >
              › {c.label}
            </Box>
          ))}
        </Box>
      )}
      <IconButton
        onClick={() => setOpen(o => !o)}
        sx={{
          width: 60,
          height: 60,
          backgroundColor: '#C4C4C4',
          color: '#0E0B08',
          borderRadius: '50%',
          border: '4px solid #5B1A18',
          boxShadow: 'inset 0 0 0 2px #0E0B08, 0 6px 18px rgba(0,0,0,0.5)',
          '&:hover': { backgroundColor: '#C8964A' },
        }}
        aria-label="channel dial"
      >
        <Typography
          sx={{
            fontFamily: '"Orbitron", system-ui, sans-serif',
            fontSize: 11,
            fontWeight: 900,
            letterSpacing: '0.12em',
            lineHeight: 1,
          }}
        >
          CH
        </Typography>
      </IconButton>
    </Box>
  );
}
