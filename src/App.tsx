import { Box } from '@mui/material';
import TuneIn from './channels/TuneIn';
import TheBrochure from './channels/TheBrochure';
import TheFeed from './channels/TheFeed';
import Unsent from './channels/Unsent';
import Astronaut47 from './channels/Astronaut47';
import WeatherFromElsewhere from './channels/WeatherFromElsewhere';
import BreakGlass from './channels/BreakGlass';
import ASignal from './channels/ASignal';
import Guestbook from './components/Guestbook';
import ChannelDial from './components/ChannelDial';
import StaticTransition from './components/StaticTransition';

const channels = [
  { id: 'tune-in', label: 'TUNE IN', component: TuneIn },
  { id: 'ch-01', label: 'CH 01 · BROCHURE', component: TheBrochure },
  { id: 'ch-02', label: 'CH 02 · FEED', component: TheFeed },
  { id: 'ch-03', label: 'CH 03 · UNSENT', component: Unsent },
  { id: 'ch-04', label: 'CH 04 · TITAN-3', component: Astronaut47 },
  { id: 'ch-05', label: 'CH 05 · WEATHER', component: WeatherFromElsewhere },
  { id: 'ch-06', label: 'CH 06 · GLASS', component: BreakGlass },
  { id: 'ch-07', label: 'CH 07 · SIGNAL', component: ASignal },
  { id: 'sign-off', label: 'SIGN OFF', component: Guestbook },
];

export default function App() {
  return (
    <Box sx={{ position: 'relative' }}>
      {channels.map(({ id, component: C }, i) => (
        <Box key={id}>
          {i > 0 && <StaticTransition />}
          <Box id={id} component="section">
            <C />
          </Box>
        </Box>
      ))}
      <ChannelDial channels={channels.map(c => ({ id: c.id, label: c.label }))} />
    </Box>
  );
}
