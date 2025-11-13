## Romantis Estetik Cinematic — Interactive Short Movie

Built with Next.js 16 (App Router), Tailwind CSS v4, Framer Motion, and Howler.js.

This app is an interactive scroll-based story with 7 main scenes (+ optional ending), designed to feel like a soft, cinematic love short movie.

### Tech

- Next.js 16 (React 19)
- Tailwind CSS v4 (@import mode)
- Framer Motion for animations and scroll effects
- Howler.js for background music (autoplay on first interaction, fade between moods)
- react-simple-typewriter for typing effects

### Structure

```
/app
 ├─ layout.tsx                  # Fonts, global styles
 ├─ page.tsx                    # Scene wrapper
 └─ components/
	 ├─ BackgroundMusic.tsx     # Music controller (Howler)
	 ├─ FloatingPetals.tsx      # Global petals canvas (falling/rising)
	 ├─ ScrollHint.tsx          # "Scroll untuk lanjut" hint
	 ├─ Scene1.tsx .. Scene7.tsx
	 └─ Scene8.tsx              # Optional ending (WhatsApp + Restart)
```

### Run locally

```bash
npm run dev
```

Open http://localhost:3000.

### Background music

Place your audio files in:

- `public/music/lofi.mp3` (calm)
- `public/music/lofi_emotional.mp3` (emotional)

BackgroundMusic will start the calm track on first scroll/click. It listens for custom window events to change mood or fade out (already dispatched by scenes):

- `music:play` — ensure playback begins (Scene 1)
- `music:emotional` — crossfade to emotional (Scene 5)
- `music:fadeout` — fade out at the end (Scene 7)

If the files are missing, playback is gracefully ignored.

### Customize WhatsApp link

In `app/page.tsx`, set the `whatsappLink` prop of `Scene8` to your own wa.me URL.

### Notes

- All scenes are min-h-screen, with grain, soft gradients, and scroll-triggered animations.
- Petals and rain use Canvas for performance. Bokeh and fog are lightweight overlays.
- Fonts: Playfair Display (titles) and Inter (body) via `next/font`.

