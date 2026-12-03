# Invitation video (Remotion)

Cinematic 22-second vertical (1080×1920) invitation video for Prasanth & Hajira's wedding reception,
built with [Remotion](https://www.remotion.dev/) (React).

## Edit

Everything you'd normally change is in **`src/config.ts`**:

- `TEXT` – names, date, time, venue, all lines on screen
- `SHOTS` – camera moves over the photo (centre point and zoom, start → end)
- `CUTS` – when each scene changes
- `PHOTO` / `MUSIC` – files in `public/` (update `width`/`height` if you swap the photo)

| File | What it does |
| --- | --- |
| `src/Invitation.tsx` | Timeline: scenes, titles, fades, music |
| `src/Photo.tsx` | Ken Burns camera over the photo + colour grade |
| `src/Atmosphere.tsx` | Bokeh lights, gold dust, light leaks, vignette, film grain |
| `src/Title.tsx` | Text lines, reveal animation, gold divider |

## Run

```bash
npm install
npm run studio   # live preview in the browser
npm run render   # writes out/invitation-video.mp4
```

If Remotion can't download its own Chrome, point it at an installed one:
`npm run render -- --browser-executable=/path/to/chrome`
