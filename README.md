# Hello Moss

A web game that teaches English to children aged 3 to 12 whose first language is not English. Help text is English or Indonesian.

- 31 units with 3 rounds each, in three levels (3–4, 4–6, 7–12), 14 kinds of activity, 4 read-along stories
- Progress is kept only on the device. No account, ads, purchases or tracking. The "Say it" recording is played back once and discarded.
- Plain HTML, CSS and JavaScript in `public/`. No build step. Works offline once saved from the parents' page.

## Run and deploy

```bash
cd public && python3 -m http.server 8000
```

`wrangler.jsonc` serves `public/` as Cloudflare Workers static assets. Change `V` in `public/sw.js` with every release so that installed copies update.

## Content

Units, sentences, tips and stories: `public/js/kurikulum.js`. After a change, run `node tools/daftar.mjs`, then:

- `node tools/seni.mjs` draws all pictures (`tools/tokoh.mjs` holds the characters) and `node tools/ikon.mjs` the app icon
- `python tools/suara.py 0 1` records missing voice lines, `python tools/kemas.py` packs them

The tools need Playwright, ffmpeg and a data folder (`MOSS_DATA`) with the Kokoro and Whisper models and the npm package `@iconify-json/noto`.

## Credits

Object pictures are adapted from Noto Emoji (Google, Apache 2.0). Moss, Juno, Pip, the people and the scenes were drawn for this project. Fonts: Outfit and Andika (SIL OFL 1.1). Voices: Kokoro (Apache 2.0).
