# Hello Moss

A web game that teaches English to children aged 3 to 12 whose first language is not English. Everything on screen is English; pictures and sound carry the meaning. The player's own figure (drawn at three ages by tools/anak.mjs) stars in lessons, talks, songs and the park.

- 31 units with 3 rounds each, in three levels (3–4, 4–6, 7–12), 20 kinds of activity, dealt afresh every round by `public/js/susunan.js` (tracing, spelling, zigzag cards to match by dragging, …)
- 3 games (hide and seek, Pip's flight, animal shop), 6 short talks with the characters, 12 read-along stories
- Quiet by default: it speaks the question, when a speaker is tapped, and the animals in the park; "Talks along" on the parents page brings back praise and names of things touched
- Games are earned: each finished lesson gives 2 (parents choose 1, 2, 3 or no limit). Level and all settings are behind the parent gate
- Layouts for phones and for tablets in both directions; can be added to the iPad home screen
- Parents can share a picture of the progress or the park. The nickname is left off unless they turn it on
- Progress is kept only on the device. No account, ads, purchases or tracking. Voice recordings stay in memory: "Say it" is played back once, a talk is played back at its end, then both are gone.
- Plain HTML, CSS and JavaScript in `public/`. No build step. Works offline once saved from the parents' page.

## Run and deploy

```bash
cd public && python3 -m http.server 8000
```

`wrangler.jsonc` serves `public/` as Cloudflare Workers static assets. Change `V` in `public/sw.js` with every release so that installed copies update.

## Content

Units, sentences, tips and stories: `public/js/kurikulum.js`. Games and talks (and the songs, which are switched off for now): `public/js/bahan.js`. After a change, run `node tools/daftar.mjs`, then:

- `node tools/seni.mjs` draws all pictures (`tools/tokoh.mjs` holds the characters) and `node tools/ikon.mjs` the app icon and the link preview
- `python tools/suara.py 0 1` records missing voice lines, `python tools/kemas.py` packs them
- `python tools/lagu.py [song id]` renders the songs (music and chanting are made from scratch)

The tools need Playwright, ffmpeg and a data folder (`MOSS_DATA`) with the Kokoro and Whisper models and the npm package `@iconify-json/noto`.

## Credits

Object pictures are adapted from Noto Emoji (Google, Apache 2.0). Moss, Juno, Pip, the people and the scenes were drawn for this project. Fonts: Outfit and Andika (SIL OFL 1.1). Voices: Kokoro (Apache 2.0).
