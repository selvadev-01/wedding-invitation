# Invitation video (Remotion)

Cinematic, love-themed 22-second vertical (1080×1920) invitation video for Prasanth & Hajira's wedding reception,
built with [Remotion](https://www.remotion.dev/) (React).

## Edit

Everything you'd normally change is in **`src/config.ts`**:

- `TEXT` – names, date, time, venue, all lines on screen
- `SHOTS` – camera moves over the photo (centre point and zoom, start → end)
- `CUTS` – when each scene changes
- `PHOTO` / `MUSIC` – files in `public/` (update `width`/`height` if you swap## Edit plan

Cuts land on the music (≈89 BPM; the beat drops at 7.15 s). The video ends on the couple's faces, not on black.

| # | Shot | On screen | Transition out |
| --- | --- | --- | --- |
| 1 | Blurred photo, heart bokeh | *Every love story is beautiful…* | heart iris |
| 2 | Groom close-up | *…but ours is our favourite* | whip pan + flash + lens flare (beat drop) |
| 3 | Bride close-up | *Two hearts* (script, written in gold) | rack focus |
| 4 | His hand & ring on her shoulder | *one promise, forever* | zoom-through |
| 5 | Full portrait, rose petals start | Wedding Reception · names | bloom |
| 6 | Mehendi hands | date on a glass card | dreamy dissolve |
| 7 | Both faces (final frame) | venue, closing line, names | — |

| File | What it does |
| --- | --- |
| `src/Invitation.tsx` | Edit plan: scenes, `TransitionSeries`, light-leak bursts, music |
| `src/transitions.tsx` | Custom transitions: heart iris, whip pan, rack focus, zoom-through, bloom, dreamy dissolve |
| `src/Photo.tsx` | Camera move over the photo, hand-held drift, colour grade |
| `src/Atmosphere.tsx` | Rose petals with depth of field, heart bokeh, bokeh, gold dust, anamorphic flare, vignette, grain |
| `src/Title.tsx` | Word-by-word focus reveal, gold script write-on with shimmer, glass card |

d divider |

## Run

```bash
npm install
npm run studio   # live preview in the browser
npm run render   # writes out/invitation-video.mp4
```

The light leaks use WebGL. On a headless machine without a GPU, render with `--gl=swangle`:
`npm run render -- --gl=swangle`

If Remotion can't download its own Chrome, point it at an installed one with `--browser-executable=/path/to/chrome`.
