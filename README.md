# Birthday Scrapbook Desktop OS

A calm, scrapbook-style desktop website made as a birthday gift for a close friend.

## What's Inside (5 Curated Desktop Icons)

1. **`Welcome.txt`** — Warm birthday intro with a 3-photo washi-taped collage and quick links.
2. **`Letter.doc`** — Opens behind a clickable wax-seal envelope into lined stationery with an **Easy-Read Font** toggle and **Save PDF** print stylesheet.
3. **`Scrapbook`** — Tabbed album containing:
   - **Polaroids**: tilted photo cards that straighten on hover and open a keyboard-accessible lightbox with a **3D flip** for the story behind each photo.
   - **Little Things**: taped sticky notes (*Things I Appreciate*), everyday reminders (*Reminds Me Of You*), and a gentle *If You Were…* moodboard.
   - **Stars & Stone**: constellation illustration, birthstone, lucky palette, and year-ahead note.
   - **Voices & Wishes**: playable voice notes and friends' birthday wishes (hidden automatically if emptied).
4. **`Mixtape.app`** — Spinning vinyl/cassette deck with song liner notes, scrubber, and coordinated audio playback.
5. **`Someday.app`** — Tabbed look-ahead containing:
   - **Open When…**: envelopes with optional local-date locks (`unlockDate`).
   - **Bucket List**: tickable plans saved in `localStorage`, plus a **Copy Checked Picks** button.
   - **Next Meet**: optional trip countdown, *Miles Apart, Same Sky* live dual-city clocks, and catch-up topics.

Plus a bottom **Taskbar** with **Start Menu** (showing keepsake progress & direct jumps), **Evening Desk Lamp** warm theme toggle, **Music** control, **Settings**, and **Shut Down** (with a single soft confetti moment).

---

## How to Personalize

1. **Edit all text, dates, cities, and captions:** open [`src/data/content.js`](src/data/content.js) and search for `REPLACE:`.
2. **Swap in your real photos:** place `.webp` files in `public/images/` and update paths in `src/data/content.js`.
3. **Add your real songs or voice notes:** place `.mp3` / `.m4a` files in `public/audio/` and set `audioUrl: '/audio/your-file.mp3'` (when `null`, the site plays soft built-in lo-fi music-box tones so nothing errors out).
4. **Preview locked "Open When" letters before her birthday:** append `?unlockAll=true` to the URL.

## Scripts

```bash
npm install
npm run dev
npm run build
```
