# 3D Royal Wedding Invitation

An interactive, scroll-driven 3D wedding invitation built with **Three.js** and **Vite** — no Blender required.

Scrolling smoothly flies the camera along a 3D spline through a South Indian royal temple courtyard:
1. **Royal Gates** — Ornate maroon & gold doors, flickering brass *Kuthu Vilakku* lamps, live countdown timer, starry twilight sky & falling rose/jasmine petals.
2. **The Blessing** — Doors swing open as the camera glides through a reflective water channel & garland colonnade.
3. **Muhurtham** — Domed Mandapam with a procedural Kolam dais, floating interlocked 3D golden wedding rings + diamond solitaire, and `.ics` calendar export.
4. **Celebrations** — Lotus pond, floating diyas, and rising sky lanterns with event schedule.
5. **Venue** — Illuminated palace pavilion (*Sri Lakshmi Mahal*) with arched golden windows, map link, and direct call button.
6. **Grand Finale & RSVP** — Starry lantern sky with illuminated couple crest, gentle golden fireworks (double-tap for extra bursts!), interactive RSVP modal, and persistent Wishes Wall.

## Features
- Smooth scroll-driven 3D camera fly-through (`CatmullRomCurve3` + damped scroll lerp)
- **Live Countdown Timer** to the Muhurtham date/time
- **Bilingual Toggle (English / தமிழ்)** saved in `localStorage`
- **Add to Calendar (`.ics`)** download for the Muhurtham & Reception
- **Share Invite & WhatsApp Share** buttons with clipboard fallback & toast notifications
- **Interactive RSVP & Wishes Wall** (persisted locally via `localStorage`) with guest count toggle, `Escape` close & focus management
- Keyboard chapter navigation (`ArrowUp`/`ArrowDown`, `PageUp`/`PageDown`, `Home`/`End`)
- Mobile-first portrait FOV adaptation, safe-area padding & touch-friendly bottom glass cards
- Built-in **Auto Tour** mode & right-side chapter navigation dots
- Zero-dependency Web Audio API ambient drone & temple chimes toggle
- Single-file customization via `src/config.js`

## Getting Started
```bash
npm install
npm run dev
```

## Build for Production
```bash
npm run build
```

## Customize
Edit `src/config.js` to change the couple names, Tamil names, parents' details, ISO countdown date, timings, venue, contact phone, map link, share URL, and events timeline.
