# 3D Royal Wedding Invitation

An interactive, scroll-driven 3D wedding invitation built with **Three.js** and **Vite** — no Blender required.

Scrolling smoothly flies the camera along a 3D spline through a South Indian royal temple courtyard:
1. **Royal Gates** — Ornate maroon & gold doors, flickering brass *Kuthu Vilakku* lamps, starry twilight sky & falling rose/jasmine petals.
2. **The Blessing** — Doors swing open as the camera glides through a reflective water channel & garland colonnade.
3. **Muhurtham** — Domed Mandapam with a procedural Kolam dais and floating interlocked 3D golden wedding rings + diamond solitaire.
4. **Celebrations** — Lotus pond, floating diyas, and rising sky lanterns with event schedule.
5. **Venue** — Illuminated palace pavilion (*Sri Lakshmi Mahal*).
6. **Grand Finale & RSVP** — Starry lantern sky with illuminated couple crest, gentle golden fireworks, and interactive RSVP modal.

## Features
- Smooth scroll-driven 3D camera fly-through (`CatmullRomCurve3` + damped scroll lerp)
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
Edit `src/config.js` to change the couple names, Tamil names, parents' details, date, timings, venue, map link, and events timeline.
