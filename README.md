# Hello Moss

A web game that teaches English to children and teenagers aged 3 and up whose first language is not English. Everything on screen is English; pictures and sound carry the meaning. The player's own figure (drawn at three ages by tools/player-figures.mjs) stars in lessons, talks, songs and the park.

- A journey (`public/js/journey.js`): three levels (3–4, 4–6, 7–12), 10 units a level, 10 steps a unit. Steps are not equally long on purpose: a video to watch, a story, a short game, sounds, speaking, a talk, a whole lesson, and a big challenge at the end. A unit has at most one video, and never as its first step. A unit opens when the one before it is finished; what was done before the journey had steps still counts. A step that took the place of a removed video counts as done for a child who had watched that video (`GANTI` in `journey.js`). `node tools/test-journey.mjs` checks that everything a step points to exists, recordings included
- 37 topics with 3 rounds each and 23 kinds of activity, dealt afresh every round by `public/js/lesson-builder.js` (tracing, spelling, broken cookies to match by dragging, packing things where they belong, …). A journey unit teaches one or two of them
- Videos (`public/js/film.js`) are played live from the pictures and recorded lines that are already in the app, so there are no video files
- Every unit has its own theme and map (`public/js/valley.js`): the child's figure walks a trail past its ten steps. Trail and places come from `public/js/valley-map.js`, the ground is drawn from the same numbers by `node tools/maps.mjs [unit]` (run it after a change there). A lesson's place is asleep until it is done, then the lights go on and friends from that lesson move in
- 3 games (hide and seek, Pip's flight, animal shop), 6 short talks with the characters, 26 read-along stories with small questions on the way (18 of them reuse the words of one lesson)
- Quiet by default: it speaks the question, when a speaker is tapped, and the animals in the park; "Talks along" on the parents page brings back praise and names of things touched
- Games are earned: each finished lesson gives 2 (parents choose 1, 2, 3 or no limit). Level and all settings are behind the parent gate
- Layouts for phones and for tablets in both directions; can be added to the iPad home screen
- Stickers: stars buy stickers for three places (park, beach, space; `TEMPATKU` in `curriculum.js`). The next place opens after 8 stickers in the one before. A new round earns up to 15 stars, a repeated one up to 7, a game 3 to 5
- Parents can share a picture of the progress or the park. The nickname is left off unless they turn it on
- Progress is kept on the device, and with a family code also shared between devices (see below). No account, ads, purchases or tracking. Voice recordings stay in memory: "Say it" is played back once, a talk is played back at its end, then both are gone.
- Plain HTML, CSS and JavaScript in `public/`. No build step. Works offline once saved from the parents' page.

## Run and deploy

```bash
cd public && python3 -m http.server 8000
```

`wrangler.jsonc` serves `public/` as Cloudflare Workers static assets and runs `server/index.js` for `/api/*`. The storage (a Durable Object per family) is made by the deployment itself. To try the sharing locally: `npx wrangler dev`. Change `V` in `public/sw.js` with every release so that installed copies update.

## Several devices

A family code (12 letters and digits, or its QR picture) connects devices without an account: `public/js/family.js`.

- From the code the device works out an address and a key (PBKDF2). The progress is encrypted there (AES-GCM); the server gets only the address and the locked copy, never the code. Anyone who has the code can read and change the progress
- The device always works on its own copy. After a lesson and on quiet screens it reads the shared copy, merges (`public/js/merge.js`) and writes back, only on top of the version it has seen
- Merging looks at what both sides knew last: stars and counts add up what each side did since, lists are joined, lessons keep the best round, a removed player is removed everywhere. `node tools/test-merge.mjs` plays thousands of random cases; run it after a change
- A copy that nobody uses for 400 days is deleted; parents can delete it at once

## Content

The order of units and steps: `public/js/journey.js`. Topics, sentences and tips: `public/js/curriculum.js`. Stories: `public/js/stories.js` (`u` = the lesson a story belongs to). What to act out for a word: `public/js/moves-content.js`. Games and talks (and the songs, which are switched off for now): `public/js/game-content.js`. After a change, run `node tools/manifest.mjs`, then:

- `node tools/artwork.mjs` draws all pictures (`tools/characters.mjs` holds the characters, `tools/valley-art.mjs` the valley and the garden) and `node tools/icons.mjs` the app icon and the link preview
- `python tools/record-voices.py fetch` records missing voice lines with Cartesia, `python tools/record-voices.py check 0 1` slows and checks them, `python tools/pack-audio.py` packs them. A line without a new clip is taken from the sounds already in the app, so name what is new: `fetch "the new line"`
- `node tools/stamp.mjs` always last: it stamps the addresses of sounds and pictures, so nobody hears an old recording from a cache
- `python tools/render-songs.py [song id]` renders the songs (music and chanting are made from scratch)

The tools need Playwright, ffmpeg and a data folder (`MOSS_DATA`) with the Whisper model (and Kokoro for the songs) and the npm package `@iconify-json/noto`.

## Credits

Object pictures are adapted from Noto Emoji (Google, Apache 2.0). Moss, Juno, Pip, the people and the scenes were drawn for this project. Fonts: Outfit and Andika (SIL OFL 1.1). Voices: made with Cartesia. Letter sounds: [Feed the Monster](https://github.com/curiouslearning/FeedTheMonsterJS) by Curious Learning (CC BY; trimmed and levelled) and Ramble Hollow (MIT), see `tools/letter-sounds`.

## Levels

Ages 3-4, 4-6, 7-12 and 13+. `s` in `JENJANG` (`public/js/curriculum.js`) sets the look: 0 small children, 1 school children, 2 teenagers.
Teenagers get their own app inside the app: `public/js/teen.js` (home, lessons, quick games, texts, world map), `public/js/teen-content.js` (16 units, the second half harder and open from the start, 24 cities, 6 talks) and `public/teen.css`. The map dots come from `tools/world-map.mjs` (Natural Earth, public domain).

## Players and the paid plan idea

At most three players per device; the x on the player list removes one after a confirmation. `public/js/plan.js` holds an early concept of Free and Plus with daily limits. It is off for everyone. Open the site with `?plan=1` to try it on one device and `?plan=0` to leave it. No payment is connected.

## Phonics

Every round for ages 3-12 also has steps without a right or wrong answer (`public/js/speak-and-move.js`, woven in by `sisip`). **Remember and say it**: a picture with a spoken question ("What animal is this?"), the child says the word (in lessons without words Moss first says a whole sentence, then one word of it becomes a gap and the child says it all), hears the word and can compare it with their own voice. The recording stays in memory and is never sent or judged. One word is asked for in the middle of the round and comes back near the end. **Do it with Moss**: Moss acts a word out and the child copies (always for ages 3-6, sometimes for 7-12). After the second round of a lesson the result page offers the story that uses the same words.

Phonics has no lessons of its own: every round for ages 3-12 has a few phonics steps woven in between its words and letters (`anyam` in `lesson-builder.js`, `untai` in `phonics.js`; which sounds each lesson brings is in `FONIK` in `curriculum.js`). `public/js/phonics.js`: ages 3-4 hear a sound and find what starts with it, 4-6 blend letters into words (c-a-t), 7-12 meet letter pairs (sh, ch, th, ee, oo, ai). A new sound is first shown as an example, not a question: one card with the letter and pictures of words that have it (with the words written below from 4 years on, the sound marked in colour), then the arrow. The sounds are ready-made recordings in `tools/letter-sounds`.

