/**
 * ============================================================================
 * PERSONALIZATION FILE — EDIT EVERYTHING HERE
 * ============================================================================
 * All text, dates, songs, photos, and keepsakes live in this single file.
 * Search for "REPLACE:" comments to quickly swap in your real friend details,
 * photos (put .webp files in public/images/), and audio (put .mp3 in public/audio/).
 */

export const content = {
  // REPLACE: Recipient & Sender details
  recipient: {
    name: 'Somu',
    nickname: 'Somu',
    age: 22,
    birthday: 'December 12',
    initial: 'S',
    city: 'Seattle',
    timeZone: 'America/Los_Angeles',
    avatar: '/images/cafe-cups.webp',
  },

  sender: {
    name: 'Alex',
    signature: 'Always in your corner, Alex',
    city: 'Chicago',
    timeZone: 'America/Chicago',
  },

  // REPLACE: Optional background song path (e.g., '/audio/ambient.mp3').
  // Leave null to use the built-in soft lo-fi music-box loop with zero 404 errors.
  ambientAudioUrl: null,

  // REPLACE: Optional custom photo wallpaper path for Settings -> Photo preset.
  photoWallpaperUrl: '/images/sea-horizon.webp',

  wallpapers: [
    { id: 'blush', label: 'Dusty Rose & Cream', className: 'wallpaper-blush' },
    { id: 'sage', label: 'Morning Sage', className: 'wallpaper-sage' },
    { id: 'warm', label: 'Afternoon Sunlight', className: 'wallpaper-warm' },
    { id: 'photo', label: 'Evening Horizon Photo', className: 'wallpaper-photo' },
  ],

  bootMessages: [
    'Loading memories...',
    'Gathering good moments...',
    'Winding the cassette tape...',
    'Almost ready...',
  ],

  login: {
    greeting: 'Welcome back, Somu',
    subtitle: 'A quiet little corner of the internet, packed for your 22nd.',
    buttonLabel: 'Open Desktop',
  },

  // Subtle pinned sticky note sitting gently on the desktop wallpaper
  pinnedDesktopNote: {
    label: 'TODAY’S FORECAST',
    line: '100% chance of a good year ahead. Take your time exploring.',
  },

  // Quiet Easter egg unlocked by clicking the tiny star sticker in the bottom-right corner
  easterEgg: {
    title: 'Tiny P.S.',
    message:
      'If you clicked the stray star in the corner: hi. You still owe me a slow coffee catch-up where we lose track of the afternoon.',
  },

  // 1. Welcome.txt
  welcome: {
    headline: 'Happy 22nd Birthday, Somu',
    subhead: 'Made a quiet desktop just for you.',
    collageImages: [
      { src: '/images/cafe-cups.webp', alt: 'Two ceramic coffee cups on a wooden table' },
      { src: '/images/train-sunset.webp', alt: 'Golden sunset viewed from a train window' },
      { src: '/images/wildflowers-picnic.webp', alt: 'Linen picnic cloth with wildflowers and book' },
    ],
    paragraphs: [
      'Since we do not get to sit across the same table nearly often enough these days, I wanted to make a small place that feels like opening a box of old photos, mixtapes, and handwritten notes.',
      'There are only five things on this desktop—no rush, no noise. Open them in whatever order feels right, adjust the desk lamp in the bottom bar if you are reading late at night, and shut down whenever you are ready.',
    ],
  },

  // 2. Letter.doc (hidden behind a clickable wax seal envelope until opened)
  letter: {
    stamp: 'POSTMARK · DEC 12',
    salutation: 'Dear Somu,',
    // REPLACE: Write your honest, specific birthday letter paragraphs here
    paragraphs: [
      'Happy birthday. Twenty-two looks so steady and good on you, even from a few time zones away.',
      'I was thinking recently about how rare it is to have a friendship that does not need constant updates to stay warm. Months can get busy and quiet between our calls, and then five minutes into catching up it feels like we just left the same cafe table yesterday.',
      'What I admire most about you is the calm you bring into a room. You listen without rushing to fix things, you remember the tiny details people mention in passing, and you somehow make ordinary afternoons—train delays, corner bakeries, long walks with nowhere to be—feel worth remembering.',
      'I miss having you nearby for spontaneous coffee runs and debriefs that last way past closing time. Even though we are living in different cities right now, please never doubt how deeply I am cheering for everything you are building this year.',
      'For twenty-two, I hope you get slower mornings, books that keep you up just a little too late, people who look after you the way you look after everyone else, and at least one trip where we finally check half this bucket list off together.',
    ],
    closing: 'Happy birthday, my friend.',
    signature: 'Alex',
  },

  // 3. Scrapbook -> Polaroids (Memories)
  // REPLACE: Swap images (WebP in public/images/), dates, captions, and stories
  memories: [
    {
      id: 'mem-1',
      src: '/images/cafe-cups.webp',
      alt: 'Two coffee cups and an open notebook on a sunlit wooden table',
      date: 'OCT 2023',
      location: 'Corner Roasters',
      caption: 'Two hours on one iced coffee',
      story:
        'We walked in saying we only had twenty minutes before your train, ordered two mugs, and somehow solved three years of life updates before either cup went cold.',
      tilt: -2.2,
      tapeTone: 'pink',
    },
    {
      id: 'mem-2',
      src: '/images/train-sunset.webp',
      alt: 'Warm golden sunset seen through a train window',
      date: 'JUN 2024',
      location: '4:40 PM Express',
      caption: 'The sunset ride back',
      story:
        'Splitting one pair of earbuds and watching the sky turn peach over the fields while neither of us said anything for twenty straight minutes. Still one of my favorite quiet memories.',
      tilt: 1.8,
      tapeTone: 'sage',
    },
    {
      id: 'mem-3',
      src: '/images/wildflowers-picnic.webp',
      alt: 'Cream picnic cloth with wildflowers, mug, and paperback book',
      date: 'AUG 2024',
      location: 'Botanical Lawn',
      caption: 'Reading in the shade',
      story:
        'You brought way too many snacks, wildflowers tucked into a paper bag, and that paperback you insisted I borrow. I still have the bookmark you folded from a receipt.',
      tilt: -1.4,
      tapeTone: 'mustard',
    },
    {
      id: 'mem-4',
      src: '/images/vinyl-rain.webp',
      alt: 'Vintage turntable and warm lamp light on a wooden desk',
      date: 'NOV 2024',
      location: 'Rainy Sunday',
      caption: 'Records while the storm passed',
      story:
        'The whole afternoon got rained out so we stayed indoors, put on your favorite old records, and brewed three rounds of cardamom tea.',
      tilt: 2.4,
      tapeTone: 'pink',
    },
    {
      id: 'mem-5',
      src: '/images/autumn-park.webp',
      alt: 'Quiet sunlit park path with warm autumn leaves',
      date: 'OCT 2025',
      location: 'Elm Street Path',
      caption: 'The long detour walk',
      story:
        'Taking the scenic loop through the park just to keep talking for another twenty minutes before heading to the airport.',
      tilt: -2.6,
      tapeTone: 'sage',
    },
    {
      id: 'mem-6',
      src: '/images/sea-horizon.webp',
      alt: 'Calm pastel pink and cream evening sky over quiet ocean water',
      date: 'MAY 2025',
      location: 'South Pier',
      caption: 'Same sky after dusk',
      story:
        'Sent you this exact sunset photo from the water because the clouds looked painted in your favorite colors.',
      tilt: 1.3,
      tapeTone: 'mustard',
    },
  ],

  // 3b. Scrapbook -> Appreciation & Little Things (kept crisp and non-repetitive)
  appreciation: [
    {
      id: 'app-1',
      title: 'How you really listen',
      body: 'You never just wait for your turn to talk. When someone tells you something, you remember how it felt weeks later and follow up.',
      tone: 'mustard',
      tapeTone: 'sage',
      tilt: -1.8,
    },
    {
      id: 'app-2',
      title: 'Zero-pressure friendship',
      body: 'Life gets loud and busy, yet you never keep score of missed texts. Every conversation starts right back on warm ground.',
      tone: 'pink',
      tapeTone: 'cream',
      tilt: 1.5,
    },
    {
      id: 'app-3',
      title: 'Your quiet reliability',
      body: 'When something actually matters, you show up—calmly, without fanfare, with practical kindness and the right cup of tea.',
      tone: 'sage',
      tapeTone: 'pink',
      tilt: -1.1,
    },
    {
      id: 'app-4',
      title: 'Taste in small things',
      body: 'Bookshops, corner bakeries, thoughtful playlists, handwritten margins—you notice details most people walk straight past.',
      tone: 'cream',
      tapeTone: 'mustard',
      tilt: 2.0,
    },
  ],

  remindsMe: [
    {
      id: 'rem-1',
      item: 'Warm ceramic mugs',
      reason: 'Because you always wrap both hands around yours before starting a story.',
    },
    {
      id: 'rem-2',
      item: 'Golden-hour train windows',
      reason: 'You have an uncanny gift for finding the best seat right before sunset.',
    },
    {
      id: 'rem-3',
      item: 'Pressed leaves in paperbacks',
      reason: 'A quiet habit of turning ordinary walks into tiny keepsakes.',
    },
    {
      id: 'rem-4',
      item: 'Sage linen & dusty rose',
      reason: 'The calmest color combination, just like your presence on hectic days.',
    },
  ],

  moodboard: [
    {
      id: 'mood-1',
      category: 'If you were a season',
      title: 'Early October afternoon',
      caption: 'Crisp air, warm sunlight through golden leaves, and sweater weather without the chill.',
      image: '/images/autumn-park.webp',
      alt: 'Sunlit autumn park footpath',
    },
    {
      id: 'mood-2',
      category: 'If you were a drink',
      title: 'Honey oat latte in stoneware',
      caption: 'Warm, gentle, unhurried, and comforting from the very first sip.',
      image: '/images/cafe-cups.webp',
      alt: 'Ceramic coffee cups in warm morning light',
    },
    {
      id: 'mood-3',
      category: 'If you were a place',
      title: 'A quiet corner by the water',
      caption: 'Somewhere the sky softens into pastel pink and everyone breathes a little slower.',
      image: '/images/sea-horizon.webp',
      alt: 'Pastel dusk over calm water',
    },
    {
      id: 'mood-4',
      category: 'If you were a Sunday',
      title: 'Vinyl spinning while it rains',
      caption: 'Soft lamp light, warm tea, and zero alarms set for Monday morning.',
      image: '/images/vinyl-rain.webp',
      alt: 'Turntable and warm lamp on wooden desk',
    },
  ],

  // 3c. Scrapbook -> Stars & Birthstone
  astrology: {
    sign: 'Sagittarius',
    dateRange: 'Nov 22 – Dec 21',
    element: 'Fire (warm hearth, not wildfire)',
    birthstone: 'Turquoise & Blue Topaz',
    birthstoneMeaning: 'Steady honesty, safe travels across distance, and calm clarity.',
    luckyColorName: 'Sage Moss & Warm Honey',
    luckySwatches: ['#A9BBA0', '#DDB35C', '#E3B1B8'],
    personality:
      'Thoughtfully curious, quietly optimistic, and endlessly generous with your perspective. You carry a rare mix of independence and deep loyalty—always up for exploring somewhere new, while keeping the people you love firmly anchored.',
    yearAhead:
      'This year feels less like rushing and more like settling into your own rhythm. Expect honest conversations, small unexpected joys on ordinary weekdays, and more chances to travel toward the people who feel like home.',
  },

  // 3d. Scrapbook -> Wishes & Voice Notes (leave arrays empty to hide tabs cleanly)
  voiceNotes: [
    {
      id: 'vn-1',
      from: 'Alex',
      label: 'A quick birthday note from Chicago',
      durationLabel: '0:04 demo chime',
      transcript:
        'Hey Somu—just wanted to say happy birthday out loud. Hope today feels calm, warm, and full of your favorite people. Cannot wait for our next coffee catch-up.',
      // REPLACE: Drop your real .mp3/.m4a in public/audio/ and put '/audio/somu-voice.mp3'
      audioUrl: null,
    },
  ],

  wishes: [
    {
      id: 'wish-1',
      from: 'Sam',
      note: 'Happy 22nd Somu! Still thinking about how you kept our entire group calm during that missed flight. Wishing you the happiest year.',
    },
    {
      id: 'wish-2',
      from: 'Priya',
      note: 'To the best listener I know—may your coffee always be warm and your bookstore finds always be half off.',
    },
  ],

  // 4. Mixtape.app ("Songs that remind me of you")
  // REPLACE: Add real MP3 paths in public/audio/ or keep audioUrl: null for built-in soft lo-fi synth melodies
  songs: [
    {
      id: 'song-1',
      title: 'Sunday Morning Tea',
      artist: 'Mixtape Side A · Track 01',
      duration: '0:10',
      note: 'Feels exactly like those unhurried Sunday mornings where neither of us checks the clock.',
      audioUrl: null,
    },
    {
      id: 'song-2',
      title: 'Window Seat, 4:40 PM',
      artist: 'Mixtape Side A · Track 02',
      duration: '0:10',
      note: 'Reminds me of watching sunset fields blur past the train window with shared headphones.',
      audioUrl: null,
    },
    {
      id: 'song-3',
      title: 'Paperbacks & Rain',
      artist: 'Mixtape Side B · Track 03',
      duration: '0:10',
      note: 'Soft, steady, and comforting—what your voice notes sound like on a tough week.',
      audioUrl: null,
    },
    {
      id: 'song-4',
      title: 'Same Sky, Different Cities',
      artist: 'Mixtape Side B · Track 04',
      duration: '0:10',
      note: 'A calm reminder that even miles apart, we always pick right back up where we left off.',
      audioUrl: null,
    },
  ],

  // 5a. Someday.app -> Open When...
  // Note: Set unlockDate to 'YYYY-MM-DD' to lock an envelope until that local calendar date.
  // Tip for testing before her birthday: open the app with ?unlockAll=true in the URL!
  openWhen: [
    {
      id: 'ow-1',
      label: 'Open when you miss home',
      message:
        'Put the kettle on, pull on your softest sweater, and remember that home is not only a zip code—it is also the people who know your coffee order and still laugh at your stories from five years ago. Call me anytime, even just to sit on speakerphone while folding laundry.',
      unlockDate: null,
    },
    {
      id: 'ow-2',
      label: 'Open when you have had a rough day',
      message:
        'You do not have to carry everything gracefully today. You are allowed to close the laptop early, order comfort food, and let tomorrow handle tomorrow. One rough afternoon does not erase how steadily you have been showing up.',
      unlockDate: null,
    },
    {
      id: 'ow-3',
      label: 'Open when you need a small laugh',
      message:
        'Friendly reminder of the time we followed a "five-minute shortcut" through the park and ended up forty minutes across town holding melting pastries. Whenever life feels overly serious, remember our sense of direction is undefeatedly terrible.',
      unlockDate: null,
    },
    {
      id: 'ow-4',
      label: 'Open on your actual birthday',
      message:
        'Happy birthday again, Somu! Wherever you are reading this, I hope someone brought you good cake and you took at least ten quiet minutes today just to feel proud of who you are at 22.',
      // REPLACE: Set to her birthday YYYY-MM-DD (e.g. '2026-12-12'), or null to keep unlocked
      unlockDate: '2026-12-12',
    },
  ],

  // 5b. Someday.app -> Bucket List ("Things We Should Do Together")
  bucketList: [
    {
      id: 'bl-1',
      text: 'Spend a whole Saturday morning hopping between two independent bookstores and a bakery',
      tag: 'Weekend',
    },
    {
      id: 'bl-2',
      text: 'Take a scenic train ride with window seats and way too many snacks',
      tag: 'Travel',
    },
    {
      id: 'bl-3',
      text: 'Cook dinner together from scratch using a recipe neither of us has ever tried',
      tag: 'Cozy',
    },
    {
      id: 'bl-4',
      text: 'Do a real picnic with blankets, fresh fruit, and zero phone notifications for two hours',
      tag: 'Outdoors',
    },
    {
      id: 'bl-5',
      text: 'Catch up properly in person—no rushing to catch a flight or beat traffic',
      tag: 'Must-do',
    },
    {
      id: 'bl-6',
      text: 'Print actual physical copies of our favorite photos for each other’s walls',
      tag: 'Keepsake',
    },
  ],

  // 5c. Someday.app -> Next Time We Meet & "Miles Apart, Same Sky"
  nextMeet: {
    // REPLACE: Set 'YYYY-MM-DD' if you have a trip booked, or keep null for an open-ended warm note
    targetDate: null,
    fallbackHeadline: 'Whenever our calendars finally line up next',
    fallbackNote:
      'Whether it is a planned long weekend or a surprise layover, I am counting on the next catch-up being long overdue and completely unhurried.',
    distanceNote: 'Different time zones, same sky.',
    catchUpList: [
      'Every life update that was too small for a text but still matters',
      'What books or albums got you through this season',
      'Which bucket list spots we are booking first',
      'An honest review of the best coffee shop in your neighborhood',
    ],
  },

  shutdown: {
    line: 'Until we meet again, Somu',
    subtext: 'Happy 22nd birthday. Text me when you finish exploring—tell me which photo or note made you smile.',
  },
}
