import { useEffect, useState } from 'react';
import { Box } from '@mui/material';
import type { BoxProps } from '@mui/material';

interface TypewriterTextProps extends Omit<BoxProps, 'children'> {
  text: string;
  speed?: number;
  delay?: number;
  cursor?: boolean;
}

export default function TypewriterText({
  text,
  speed = 35,
  delay = 0,
  cursor = true,
  sx,
  ...rest
}: TypewriterTextProps) {
  const [shown, setShown] = useState('');

  useEffect(() => {
    let i = 0;
    let tickId: ReturnType<typeof setTimeout>;
    const startId = setTimeout(() => {
      const tick = () => {
        if (i <= text.length) {
          setShown(text.slice(0, i));
          i++;
          tickId = setTimeout(tick, speed);
        }
      };
      tick();
    }, delay);
    return () => {
      clearTimeout(startId);
      clearTimeout(tickId);
    };
  }, [text, speed, delay]);

  return (
    <Box component="span" sx={sx} {...rest}>
      {shown || '​'}
      {cursor && (
        <Box
          component="span"
          aria-hidden
          sx={{
            display: 'inline-block',
            width: '0.55em',
            height: '1em',
            ml: '2px',
            verticalAlign: '-0.1em',
            backgroundColor: 'currentColor',
            animation: 'blink 1s steps(2) infinite',
          }}
        />
      )}
    </Box>
  );
}

interface MultilineTypewriterProps {
  lines: string[];
  speed?: number;
  pause?: number;
  startDelay?: number;
  lineSx?: BoxProps['sx'];
}

export function MultilineTypewriter({
  lines,
  speed = 30,
  pause = 350,
  startDelay = 0,
  lineSx,
}: MultilineTypewriterProps) {
  const [completed, setCompleted] = useState<string[]>([]);
  const [currentIdx, setCurrentIdx] = useState(-1);
  const [currentText, setCurrentText] = useState('');

  useEffect(() => {
    const t = setTimeout(() => setCurrentIdx(0), startDelay);
    return () => clearTimeout(t);
  }, [startDelay]);

  useEffect(() => {
    if (currentIdx < 0 || currentIdx >= lines.length) return;
    const line = lines[currentIdx];
    if (currentText.length < line.length) {
      const t = setTimeout(
        () => setCurrentText(line.slice(0, currentText.length + 1)),
        line[currentText.length] === ' ' ? speed / 2 : speed
      );
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setCompleted(c => [...c, line]);
        setCurrentText('');
        setCurrentIdx(i => i + 1);
      }, pause);
      return () => clearTimeout(t);
    }
  }, [currentIdx, currentText, lines, speed, pause]);

  return (
    <>
      {completed.map((l, i) => (
        <Box key={`done-${i}`} sx={{ minHeight: '1.7em', ...lineSx }}>
          {l || ' '}
        </Box>
      ))}
      {currentIdx >= 0 && currentIdx < lines.length && (
        <Box sx={{ minHeight: '1.7em', ...lineSx }}>
          {currentText}
          <Box
            component="span"
            aria-hidden
            sx={{
              display: 'inline-block',
              width: '0.55em',
              height: '1em',
              ml: '2px',
              verticalAlign: '-0.1em',
              backgroundColor: 'currentColor',
              animation: 'blink 1s steps(2) infinite',
            }}
          />
        </Box>
      )}
    </>
  );
}
