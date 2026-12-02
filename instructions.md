# PROJECT: Birthday Gift Website for a Friend: "[HER NAME]'s Desktop"

## 1. OVERVIEW
Build a personalized birthday gift website for [HER NAME], a close friend I don't get to meet often (turning [AGE] on [DATE]). The site looks like a calm, scrapbook-style desktop operating system. She "logs in", sees a desktop with icons, and opens draggable windows. Each window is a page of the gift: a letter, memories, songs, things I appreciate about her, and a look ahead to when we next meet.

Tone: warm, sincere, thoughtful, gently nostalgic. This is a friendship gift. It should feel caring and personal, never romantic, never over the top, and not jokey or gimmicky. Light humor is fine only where it comes from real shared memories. Copy should be simple and genuine, like a friend writing by hand.

Primary target: desktop/laptop/iPad landscape. Must remain usable on mobile (see Responsive).

## 2. TECH STACK
- Vite + React 18
- Tailwind CSS plus a small custom CSS file for paper textures and tape
- Framer Motion for animation
- react-rnd for draggable/resizable windows
- Zustand for global state
- Howler.js for audio
- canvas-confetti used once, at the very end (see Motion)
- No backend. All content lives in `src/data/content.js`. localStorage only for small things (bucket list ticks, which "open when" letters were opened).
- Static deploy to Vercel/Netlify.

## 3. DESIGN SYSTEM

### Colors (CSS variables)
- --paper: #F7F0E1 (cream)
- --paper-dark: #EBDDC4
- --pink: #E3B1B8 (dusty pink, primary accent)
- --pink-soft: #F3DADD
- --sage: #A9BBA0 (secondary accent)
- --mustard: #DDB35C (small highlights)
- --ink: #4A3A33 (warm dark brown for all text, never pure black)
- --ink-soft: #7A675D
- --shadow: 3px 3px 0 rgba(74,58,51,0.2) (soft hard-offset shadow, no blur)
Wallpaper: a gentle pink-to-cream gradient with a faint paper-grain overlay and a few small, low-opacity doodles (stars, leaves, dots). Allow replacing it with a photo via content.js.

### Typography
- Titles: "Caveat Brush" or "Gaegu" (handwritten)
- Body text, letters, captions: "Caveat" at 20–22px for readability
- OS interface text (title bars, taskbar, buttons): "VT323" used sparingly for a light retro feel
- Small typewriter labels: "Special Elite"
- Google Fonts with fallbacks and font-display: swap

### Shapes and textures
- 12px rounded windows with 2px ink borders
- Polaroid frames with a slight random tilt (-3° to 3°)
- Washi tape pieces (pastel, semi-transparent) on photos and notes, via CSS pseudo-elements
- Lined-paper and grid-paper card backgrounds
- Small tasteful stickers (stars, leaves, flowers, sparkles) as inline SVG. Keep them sparse, not cluttered.
- Whitespace matters: calm and uncrowded, not busy.

## 4. MOTION AND ANIMATION (Framer Motion)
Keep motion soft and understated.
- Boot screen (~3–4s): a simple loading bar with gentle messages: "Loading memories…", "Gathering good moments…", "Almost ready…". Then fade to login.
- Login screen: her name in handwriting, a "Welcome back" line, and a single "Open" button. Clicking it starts the background music (soft chime or the chosen song).
- Desktop entrance: icons fade and rise in with a light stagger (60ms).
- Window open: scale 0.95→1 with opacity fade, spring (stiffness ~260, damping ~24). Close and minimize are quick fades.
- Icon hover: lift 3px. Click: slight press.
- Polaroids: on hover straighten to 0° and lift. On click, a gentle 3D flip to show the caption or story.
- Letter text: paragraphs fade in one after another as she scrolls.
- Subtle float on a few background stickers only (±4px, slow). No wiggle or bounce effects.
- Notifications: slide in from the top right, auto-dismiss after 4s. Use sparingly (e.g., one welcome message).
- Confetti: only once, softly, on the final "Happy Birthday" moment. Nowhere else.
- Respect `prefers-reduced-motion`.

## 5. USER FLOW
1. Boot screen → 2. Login screen → 3. Desktop. README (welcome note) opens automatically after ~1.5s → 4. She explores apps in any order → 5. Optional "Shut down" leads to a closing screen with a final heartfelt line ("Until we meet again, [NAME]") and a soft confetti moment.

## 6. OS SHELL FEATURES
- Desktop icon grid on the left with custom sticker/pixel-style icons and handwritten labels.
- Double-click (desktop) or single tap (touch) opens an app.
- Window manager (Zustand): open, close, minimize, focus, z-index. Clicking brings a window to front. New windows cascade with a small offset.
- Window title bar: small icon, title, minimize and close. Draggable by the title bar, resizable from corners, min/max size, kept inside the viewport.
- Taskbar at the bottom: Start button, open window buttons, a music play/pause control, and a live clock with date.
- Start menu: list of all apps and a footer "Made for you by [MY NAME]", plus Shut Down.
- Settings: wallpaper switcher (3 presets) and music volume.

## 7. APPS (separate components in `src/apps/`)

1. **README.txt (Welcome)**: "Happy Birthday, [NAME]" with a small photo collage and a short, warm intro: this is a small corner of the internet made just for you. Button: "Start exploring".
2. **Letter.doc**: A personal letter on lined paper in handwriting font, with a simple stamp or seal. Honest and specific: what her friendship means, how I feel about not seeing each other often, and what I wish for her this year. Signed with [MY NAME].
3. **Memories (folder)**: Polaroid grid of shared photos (support 10–15). Click to open a larger viewer with date, caption, and a flip to read the short story behind the photo. Arrow keys navigate. Lazy-load images.
4. **Playlist ("Songs that remind me of you")**: Cassette/vinyl-style cards. Each has the song, artist, and a one-line note on why it reminds me of her. Includes a mini player (play/pause, next/previous, progress).
5. **Stars.app (Birthday Astrology)**: Her zodiac sign with a simple illustration, a flattering but genuine personality blurb, her birthstone and its meaning, lucky color, and a short, kind "your year ahead" note.
6. **Things I Appreciate About You**: Sticky notes with real qualities and moments: how she listens, how she shows up, etc. Calm layout, slightly rotated notes with tape.
7. **Reminds Me Of You**: A masonry collage of small things (a song, a place, a food, a color, a shared moment) each with a one-line reason.
8. **You If You Were…**: A gentle moodboard with cards like a song, a season, a drink, a place, a book/movie. Each card has an image and a thoughtful caption. Keep captions sincere rather than jokey.
9. **Bucket List ("Things We Should Do Together")**: Notebook-style checklist of plans for when we next meet (places to visit, things to try, long-overdue catch-ups). Tickable, with progress saved in localStorage.
10. **Next Time We Meet**: A small page with a countdown (if a date is set in content.js) or a line like "Whenever it is, I'm looking forward to it". Include a tiny list of "things to catch up on."
11. **Open When… (locked letters)**: A folder of short notes labeled "Open when you miss home", "Open when you need a laugh", "Open when you've had a rough day", "Open when you want to remember we're friends". Each opens as a short, caring message. Optional: one of them stays locked until her birthday (date check from content.js).
12. **Voice Note** (optional): An audio message from me, and optionally from mutual friends, with a simple player.
13. **Birthday Wishes** (optional): Short wishes from mutual friends if I collect them, displayed as cards.
14. **Settings**: wallpaper switcher, volume, and a toggle for reduced motion.

## 8. CONTENT STRUCTURE
All personalization lives in `src/data/content.js`:
- recipient: name, nickname, age, birthday, avatar
- sender: name, signature
- wallpapers[], letter paragraphs[], memories[] (image, date, caption, story), songs[] (title, artist, note, source), astrology (sign, blurb, birthstone, lucky color, forecast), appreciation[], remindsMe[] (item, reason), moodboard[] (label, image, caption), bucketList[], nextMeet (date or message, catchUpList[]), openWhen[] (label, message, unlockDate?), voiceNotes[], wishes[]
- Fill with realistic, tasteful placeholder content so every app looks complete on first run, and clearly mark where I should replace text and images.

## 9. RESPONSIVE BEHAVIOR
- ≥1024px: full desktop with draggable windows.
- 640–1023px: fewer simultaneous windows, windows open large and centered.
- <640px: launcher mode. A grid of app icons, and each app opens full-screen with a back button. No dragging.
- Test at 1440, 1024, 768, and 390px.

## 10. QUALITY REQUIREMENTS
- Animate only transform and opacity for smooth 60fps
- Images in WebP, lazy-loaded, with alt text
- Audio never autoplays before a user click (start it on the login click)
- Keyboard accessible: Esc closes the focused window, visible focus states
- Good contrast: ink text on paper backgrounds
- No console errors, no layout shift
- Reusable components: Window, Polaroid, Tape, StickyNote, PaperCard, Button
- Clean structure and brief comments where logic isn't obvious

## 11. BUILD ORDER (stop for my review after each phase)
- Phase 1: Setup, design tokens, fonts, global styles, decorative components.
- Phase 2: OS shell (boot, login, desktop, windows, taskbar, start menu).
- Phase 3: Welcome, Letter, Memories, Playlist.
- Phase 4: Stars, Appreciation, Reminds Me Of You, You If You Were…, Bucket List.
- Phase 5: Next Time We Meet, Open When…, Voice Note, Settings, shutdown screen.
- Phase 6: Responsive mobile mode, accessibility, performance pass.