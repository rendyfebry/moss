// Lists every sound and picture the app needs -> daftar.json
import * as K from '../public/js/kurikulum.js'; import fs from 'fs';
const en = {}, add = (g, t) => { if (!Object.values(en).some(l => l.includes(t))) (en[g] ||= []).push(t); }, e = new Set(), pic = s => { if (!/^(w:|n:)/.test(s) && !'KB'.includes(s)) e.add(s.replace(/^(fam|in|on|under|big|small|\d):/, '')); };
for (const p of [...K.PUJI, ...K.AYO, 'Listen!', 'Good morning!', 'See you tomorrow!']) add('umum', p); '📦⭐🥚🎁❤️👑'.match(/./gsu); ['📦', '⭐', '🥚', '🎁', '👑', '🐣'].forEach(pic);
for (const u of K.UNIT) { for (const w of K.kata(u)) { add(u.id, w[0]); pic(w[2]); if (u.makan) add(u.id, K.minta(w[0])); } for (const h of u.huruf || []) { add(u.id, h[0].toUpperCase() + '.'); add(u.id, K.ucapHuruf(h)); } for (const w of u.eja || []) { add(u.id, w); pic(K.EJA[w][1]); } for (const s of K.kalimat(u)) { add(u.id, s.en); pic(s.g); } }
for (const w of K.HITUNG) for (const n of [2, 3, 4]) add('hitung', K.banyak(w, n)); for (const s of K.SATWA) { add('satwa', s[0]); add('satwa', s[3]); pic(s[2]); } for (const h of K.HIAS) { add('satwa', h[0]); pic(h[2]); } for (const c of K.CERITA) { add('cerita', c.n); for (const h of c.h) { add('cerita', h[1]); h[3].forEach(x => pic(x[0])); } }
for (const a of ['👦🏽', '👧🏽', '🧕🏽', '🐱', '🐰', '🐻', '🦊', '🐼', '🌱', '🌳', '🎨', '📖', '🎒', '🐊', '🐜', '🏠', '🥭', '⭐']) pic(a);
fs.writeFileSync(new URL('daftar.json', import.meta.url), JSON.stringify({ en, id: K.UCAP, gambar: [...e] })); console.log(Object.values(en).flat().length, 'clips', e.size, 'pictures', Object.keys(K.UCAP).length, 'id');
