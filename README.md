# out of this world

a single-page art piece. retro-futurist broadcast, mid-century melancholy, the gap
between the image and the feeling. built in react + material ui.

the piece is titled *between stations*. the project is called *out of this world*.

## run

```sh
npm install
npm run dev
```

opens at http://localhost:5173.

## structure

```
src/
├── theme/             — mui theme override + global styles (grain, scanlines)
├── components/        — crt frame, channel dial, typewriter, static, guestbook
├── channels/          — one file per channel (vignette)
└── content/copy.ts    — all copywriting, in one editable file
```

all writing lives in `src/content/copy.ts`. edit it and vite hot-reloads.

## channels

```
00  TUNE IN              opening titlecard, crt power-on
01  THE BROCHURE         "she has everything"
02  THE FEED             1965 society page, undercut captions
03  UNSENT               the letter on hotel stationery
04  TITAN-3              astronaut transmission, green phosphor
05  WEATHER              forecast for the inside of your head
06  THE GLASS            costume, then break glass
07  A SIGNAL             the turn — faith without proof
SO  SIGN OFF             guestbook, transmission to the future
```

## stack

react · typescript · vite · material ui · framer motion ·
fontsource (monoton, bungee, orbitron, vt323, playfair display, ibm plex mono)
