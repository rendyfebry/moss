// Builds the lessons. Every round is dealt afresh: other words, another order, other activities, but only what fits the child's level.
//   3-4  : listening and pictures only, nothing to read
//   4-6  : letters and sounds; written words may be on the screen, but they are always spoken and never needed to answer
//   7-12 : reading, spelling and sentences
// Every round for these ages also has a thread of phonics (and of letters, from 3 years on) mixed in between its own steps.
// and two or three steps without a right or wrong answer: remember a word and say it, and act a word out with Moss.
// Rules: no question twice in a round, no activity or word twice in a row when it can be avoided, and what came up lately comes up last.
import * as K from './curriculum.js'; import { untai } from './phonics.js'; import { sisip, gerakan, gerakanUnit } from './speak-and-move.js'; import { buat } from './sorting.js'; import { BARANG, acak, ambil, segar, terbaik } from './activities.js';
let X; export const pasang = x => X = x;
const IDS = K.JENJANG.map(j => j.id), tk = j => IDS.indexOf(j); export const layak = u => tk(u.j) <= tk(X.P().j);
// with English-only help these topics have no pictures that settle the meaning, so fill-in questions replace the matching ones
const TEKS = ['salam', 'tanya', 'harian', 'kemarin'];
const beda = (a, n, bukan = []) => { const o = [], tabu = [...bukan]; for (const w of a) if (o.length < n && !tabu.some(x => x[0] === w[0] || x[2] === w[2])) { o.push(w); tabu.push(w); } return o; };
export const isiSoal = q => q.w?.[0] || q.s?.en || q.h?.[0] || q.k || '';
const kunci = q => q.t + ':' + isiSoal(q);

// one question about one word; `bukan` = activities to leave out
const SATUAN = { benih: ['dengar', 'benar', 'balon'], tunas: ['dengar', 'benar', 'balon'], pohon: ['dengar', 'baca', 'sebut', 'eja', 'balon'] };
export function satuan(w, W, r, st, bukan = []) { const j = X.P().j, bisa = SATUAN[j].filter(t => !bukan.includes(t) && !(t === 'eja' && !/^[a-z]{3,8}$/.test(w[0])) && !(t === 'balon' && st.balon) && !st.sudah.has(t + ':' + w[0])); const t = pilihJenis(bisa.length ? bisa : ['dengar'], st); return catatSoal({ t, ...bahan(t, w, W, r) }, st); }
function bahan(t, w, W, r) { const j = X.P().j, n = Math.min(3, (j === 'benih' ? 1 : 2) + (r > 0) + (X.kuat(w[0]) > 2)), lain = k => beda(acak(W), k, [w]); return { dengar: () => ({ w, lain: lain(n), teks: j === 'tunas' && r > 0 }), benar: () => ({ w, lain: lain(1), ya: Math.random() < .5 }), balon: () => ({ w, lain: lain(4) }), baca: () => ({ w, lain: lain(Math.max(2, n)) }), sebut: () => ({ w, lain: lain(2) }), eja: () => ({ k: w[0], id: w[1], g: w[2] }) }[t](); }
// least used activity first, with a little luck
function pilihJenis(ts, st) { const s = ts.map(t => [t, (st.jenis[t] || 0) + (t === st.akhir ? 2 : 0) + Math.random() * .9]); s.sort((a, b) => a[1] - b[1]); return s[0][0]; }
const catatSoal = (q, st) => { st.jenis[q.t] = (st.jenis[q.t] || 0) + 1; st.akhir = q.t; st.sudah.add(kunci(q)); if (q.t === 'balon') st.balon = 1; return q; };
const mulaiSt = () => ({ jenis: {}, akhir: '', sudah: new Set(), balon: 0 });

// activities with several words at once
function kelompok(W, r, st, u, { cocok = true, utama = [] } = {}) { const j = X.P().j, B = beda([...acak(utama), ...acak(W)], 6), o = {}; if (B.length >= 4) { o.hilang = () => { const s = acak(B.slice(0, j === 'benih' ? 3 : 4)); return { ws: s, w: ambil(s), lain: beda(acak(W), 2, s) }; }; o.urut = () => ({ ws: acak(B.slice(0, j === 'benih' ? 3 : 4)), n: j === 'benih' ? 2 : 3 }); } if (B.length >= 3) o.kartu = () => ({ ws: B.slice(0, j === 'benih' ? 3 : j === 'tunas' ? 3 + (r > 1) : 4), teks: j === 'pohon' }); if (u?.makan) o.suap = () => { const w = ambil(r > 1 ? W.filter(w => K.HITUNG.includes(w[0])) : utama.length ? utama : W); return { w, n: r > 1 ? 2 + (Math.random() * 3 | 0) : undefined, lain: beda(acak(K.makanan), 3, [w]) }; };
  { const m = buat(W); if (m) o.kemas = () => m; }
  return { ambil(n) { const h = []; for (let i = 0; i < n; i++) { const t = pilihJenis(Object.keys(o).filter(t => !h.some(q => q.t === t) && !(st.jenis[t] > 0)), st); if (!t) break; const q = o[t](); if (q.w && t === 'hilang' && q.lain.length < 2) { delete o[t]; i--; continue; } h.push(catatSoal({ t, ...q }, st)); } return h; } }; }
// the zigzag cards, always with this lesson's own words, letters, colours or numbers
function kartuCocok(u, r, ws) { const W = K.kata(u), C = (m, x) => x.length === 3 ? [{ t: 'cocok', m, ws: x }] : [], tiga = () => beda([...acak(ws), ...(r ? acak(W) : [])], 3), pil = [() => C('bunyi', tiga())];
  if (u.id === 'warna') { if (r) pil.push(() => C('warna', acak(W.filter(w => BARANG[w[0]])).slice(0, 3))); } else if (u.id === 'angka') { if (r) pil.push(() => C('jumlah', acak(W.slice(0, r === 1 ? 6 : 10).map((w, i) => [w[0], w[1], w[2], i + 1])).slice(0, 3))); } 
  if (X.P().j === 'pohon' && u.j === 'pohon') pil.push(() => C('nama', tiga()));
  if (u.id === 'sifat' && r) pil.push(() => C('lawan', acak([['big', 'small'], ['hot', 'cold'], ['fast', 'slow'], ['new', 'old']]).slice(0, 3).map(l => acak(l).map(n => W.find(w => w[0] === n))))); return segar(pil.map((f, i) => [u.id + i, f]), 1, 'cocok')[0][1](); }

// what a step is really about: tracing "a" and picking the ant belong together, and so do a word and a sentence with that word
const pokok = q => q.t === 'ingat' ? q.ws.map(w => w[0]) : q.t === 'tiru' ? [q.w?.[0] || q.p] : q.t === 'bunyi' ? [q.g, ...q.ws.map(w => w[0])] : q.t === 'bunyihuruf' ? [q.g] : q.t === 'bunyiawal' ? [q.w[0], q.g] : q.h ? [q.h[0], q.h[1]] : q.w ? [q.w[0]] : q.k ? [q.k] : ['cocok', 'kartu', 'urut', 'kemas'].includes(q.t) ? (q.ws || q.hs).flatMap(x => q.hs ? [x[0], x[1]] : [x.en || x[0]]) : q.s ? [q.s.en] : [], RAMAI = ['kartu', 'hilang', 'urut', 'cocok', 'kemas'];
const memuat = (s, w) => s.includes(' ') && w.length > 2 && !w.includes('.') && new RegExp(`\\b${w}\\b`, 'i').test(s);
// 0 = different things, 1 = a card game that includes the word, 3 = the same thing again
export function mirip(a, b) { if (!a || !b) return 0; if (a.t === 'besar') a = a.qs.at(-1); if (b.t === 'besar') b = b.qs[0]; const x = pokok(a), y = pokok(b); if (!x.some(m => y.some(n => m === n || memuat(m, n) || memuat(n, m)))) return 0; return [a, b].some(q => ['kartu', 'urut', 'cocok', 'kemas'].includes(q.t)) ? 1 : 3; }
// order: of many shuffles take the one where neighbours differ most, in activity and in content; also looks one step further back
export function tata(a, sebelum = []) { let o = a, m = 1e9; for (let k = 0; k < 70 && m; k++) { const s = acak(a), l = [...sebelum.slice(-2), ...s]; let n = 0; for (let i = Math.max(1, l.length - s.length); i < l.length; i++) n += (l[i].t === l[i - 1].t) * 4 + mirip(l[i - 1], l[i]) * 4 + (RAMAI.includes(l[i].t) && RAMAI.includes(l[i - 1].t)) + (i > 1 && mirip(l[i - 2], l[i]) > 1); if (n < m) { m = n; o = s; } } return o; }
// where a missed question may come back: at least two steps later and not beside the same thing (-1 = no such place, then it waits for the next review)
export function tempat(list, i, q) { const c = []; for (let k = Math.min(i + 3, list.length - 1); k < list.length; k++) c.push([k, mirip(list[k - 1], q) + mirip(q, list[k])]); const m = Math.min(...c.map(x => x[1])); if (m > 2) return -1; return ambil(c.filter(x => x[1] === m))[0]; }
// new items one by one, practice mixed in between: at most two new ones in a row, and never a question about something not shown yet
function ajar(baru, kenal, latih) { const q = [], tunggu = []; let beruntun = 0; const b = [...baru]; while (b.length) { const siap = tunggu.filter(x => !mirip(q.at(-1), kenal(x))); if (!q.length || beruntun < 2 && (!siap.length || Math.random() < .55)) { const x = b.shift(); q.push(kenal(x)); tunggu.push(x); beruntun++; } else if (siap.length) { const x = Math.random() < .75 ? siap[0] : ambil(siap); tunggu.splice(tunggu.indexOf(x), 1); q.push(latih(x)); beruntun = 0; } else { const x = b.shift(); q.push(kenal(x)); tunggu.push(x); beruntun++; } } return [q, tunggu]; }
// the end of a round: mostly Moss's questions, sometimes one more game
const penutup = (qs, ganti) => { const g = Math.random() < .3 ? ganti() : []; return g.length ? g : [{ t: 'besar', qs: tata(qs()) }]; };

// weaves the phonics into a round: its order stays, it is spread out, and never next to the same letter or word
const LATIH = ['dengar', 'benar', 'baca', 'sebut', 'hurufmana', 'awal', 'arti', 'simak', 'isi', 'susun', 'eja'];
function anyam(l, u, r) { const [F, akhir] = untai(u, r, K.kata(u)); if (!F.length) return l; const z = l.at(-1).t === 'besar' ? l.at(-1) : null; let b = z ? l.slice(0, -1) : l;
  // so that a round does not get longer and longer: what is practised twice is practised once
  for (let n = 0; n < 2; n++) { const i = b.findLastIndex((q, i) => i > 1 && LATIH.includes(q.t) && [...b.filter(x => x !== q && !['kenal', 'jejak'].includes(x.t)), ...(z?.qs || [])].some(x => mirip(x, q))); if (i > 0) b = b.filter((q, k) => k !== i); }
  let o = null, m = 1e9; for (let k = 0; k < 60 && m; k++) { const p = acak([...b.keys()].slice(1).concat(b.length)).slice(0, F.length).sort((x, y) => x - y), s = []; let n = 0; b.forEach((q, i) => { const f = p.indexOf(i); if (f >= 0) s.push(F[f]); s.push(q); }); if (p.at(-1) === b.length) s.push(F[p.length - 1]); for (let i = 1; i < p.length; i++) n += p[i] - p[i - 1] < 2; n += dekat(s); if (n < m) { m = n; o = s; } }
  if (z && akhir) z.qs = [...z.qs.slice(0, -1), akhir]; return z ? [...o, z] : o; }
export function soal(u, r) { return terbaik(12, () => { const l = sisip(u ? anyam(rakit(u, r), u, r) : rakit(u, r), u, r, { j: X.P().j, mirip, dekat }), z = l.at(-1); if (z?.t === 'besar') z.qs = tata(z.qs, l.slice(0, -1)); return l; }, dekat); }
// how close the same things are in a whole round; 0 = nothing comes back right away
const dekat = l => { const f = l.flatMap(q => q.t === 'besar' ? q.qs : [q]); let n = 0; for (let i = 1; i < f.length; i++) n += mirip(f[i - 1], f[i]) * 3 + (i > 1 && mirip(f[i - 2], f[i]) > 1) + (f[i].t === f[i - 1].t && !['kenal', 'jejak'].includes(f[i].t)) * 3; return n; };
function rakit(u, r) { const st = mulaiSt(), j = X.P().j;
  if (!u) return ulangi(st); const W = K.kata(u);
  if (u.huruf) return huruf(u, r, st, W); if (j !== 'pohon' || u.j !== 'pohon') return kata(u, r, st, W); return kalimat(u, r, st, W); }

function ulangi(st) { const jt = X.jatuh().slice(0, 5), ws = [...jt, ...X.nanti().slice(0, Math.max(0, 5 - jt.length))], W = ws.map(x => x[0]), dari = w => { const x = K.kata(ws.find(y => y[0] === w)[1]); return x.length > 4 ? x : X.semua(); }, q = acak(W).map(w => satuan(w, dari(w), 1, st)), tiga = beda(acak(W), 3); if (tiga.length === 3) q.push({ t: 'cocok', m: X.P().j === 'pohon' ? ambil(['bunyi', 'nama']) : 'bunyi', ws: tiga }); q.push(...kelompok(W, 1, st).ambil(1)); return [...tata(q), { t: 'besar', qs: tata(acak(W).slice(0, 3).map(w => satuan(w, dari(w), 1, { ...st, balon: 1 }, ['eja', 'balon']))) }]; }

function kata(u, r, st, W) { const b = Math.ceil(W.length / 2), bos = w => satuan(w, W, r, st, ['balon', 'eja']);
  if (r < 2) { const ws = acak(r ? W.slice(b) : W.slice(0, b)), dari = r ? W : W.slice(0, Math.max(4, b)), G = kelompok(r ? W : ws, r, st, u, { utama: ws }); const [q, sisa] = ajar(ws, w => ({ t: 'kenal', w }), w => satuan(w, dari, r, st)); const akhir = tata([...sisa.map(w => satuan(w, dari, r, st)), ...kartuCocok(u, r, ws), ...G.ambil(1)], q); return [...q, ...akhir, ...penutup(() => acak(ws).slice(0, 4).map(bos), () => G.ambil(1))]; }
  const ws = segar(W, W.length, 'kata'), G = kelompok(W, r, st, u, { utama: ws.slice(4) }), lama = acak(X.jatuh().filter(([w, un]) => un !== u)).slice(0, 2), q = [...ws.slice(0, lama.length ? 4 : 5).map(w => satuan(w, W, r, st)), ...lama.map(([w, un]) => satuan(w, K.kata(un), r, st)), ...kartuCocok(u, r, ws), ...G.ambil(2)]; return [...tata(q), ...penutup(() => ws.slice(-5).map(bos), () => G.ambil(1))]; }

function huruf(u, r, st, W) { const H = u.huruf, b = Math.ceil(H.length / 2), hs = acak(r === 0 ? H.slice(0, b) : r === 1 ? H.slice(b) : H), semuaH = K.UNIT.flatMap(x => x.huruf || []), bx = h => h[0] !== 'x', n = 2 + (r > 1);
  const HM = h => ({ t: 'hurufmana', h, lain: acak(H.filter(x => x !== h)).slice(0, n) }), AW = h => ({ t: 'awal', h, w: h.slice(1), lain: beda(acak(semuaH.filter(x => x[1][0] !== h[1][0]).map(x => x.slice(1))), n, [h.slice(1)]) }), satu = (h, bukan = []) => { const t = pilihJenis(['hurufmana', 'awal', 'benar', 'dengar'].filter(t => !bukan.includes(t) && !(t === 'awal' && !bx(h)) && !st.sudah.has(t + ':' + (t === 'hurufmana' ? h[0] : h[1]))).concat(st.sudah.size > 40 ? ['hurufmana'] : []), st) || 'hurufmana'; return catatSoal(t === 'hurufmana' ? HM(h) : t === 'awal' ? AW(h) : { t, ...bahan(t, h.slice(1), W, r) }, st); };
  const h3 = m => { const a = [...new Set([...hs, ...acak(H)])].filter(h => m !== 'awal' || bx(h)); return a.slice(0, 3); }, C = () => { const m = segar(['besar', 'huruf', 'awal'].map(x => [x]), 1, 'hcocok')[0][0]; return { t: 'cocok', m, hs: h3(m) }; }, G = kelompok(W, r, st, u, { utama: hs.map(h => h.slice(1)) }), utama = h => satu(h, ['benar', 'dengar']);
  if (r < 2) { const [q, sisa] = ajar(hs, h => ({ t: 'jejak', h }), utama); return [...q, ...tata([...sisa.map(utama), { t: 'eja', k: u.eja[r] }, C(), ...G.ambil(1)], q), ...penutup(() => { const o = []; for (const h of [...hs, ...acak(hs)]) if (o.length < 4) o.push(satu(h)); return o; }, () => G.ambil(1))]; }
  const lama = K.UNIT.filter(x => x.huruf && (x === u || X.P().unit[x.id] > 0)).flatMap(x => x.eja), h2 = segar(H, H.length, 'huruf'); return [...tata([...h2.slice(0, 2).map(h => ({ t: 'jejak', h })), ...h2.slice(2, 6).map(h => satu(h)), ...segar(lama.map(x => [x]), 2, 'eja').map(x => ({ t: 'eja', k: x[0] })), C(), ...G.ambil(1)]), ...penutup(() => h2.slice(0, 5).map(h => satu(h)), () => G.ambil(1))]; }

function kalimat(u, r, st, W) { const SK = K.kalimat(u), tertutup = TEKS.includes(u.id), jenis = tertutup ? (['isi', 'susun']) : ['arti', 'simak', 'isi', 'susun'], pakai = new Map();
  const antre = r === 0 ? [...acak(SK.slice(0, 5)), ...acak(SK.slice(5))] : segar(SK, SK.length, 's', s => s.en);
  // the least used sentence that still has an unused activity
  const S1 = (bukan = []) => { const boleh = jenis.filter(t => !bukan.includes(t)), sisa = s => boleh.filter(t => !st.sudah.has(t + ':' + s.en)), urut = [...antre].sort((a, b) => (pakai.get(a) || 0) - (pakai.get(b) || 0)), s = urut.find(s => sisa(s).length) || urut[0], ok = sisa(s), t = pilihJenis(ok.length ? ok : boleh, st); pakai.set(s, (pakai.get(s) || 0) + 1); return catatSoal(t === 'arti' || t === 'simak' ? { t, s, lain: beda(acak(SK).map(x => [x.id, x, x.g]), 2 + (r > 0 && t === 'arti'), [[s.id, s, s.g]]).map(x => x[1]), teks: tertutup } : { t, s }, st); }, banyak = n => Array.from({ length: n }, () => S1()), bos = () => penutup(() => Array.from({ length: r > 1 && jenis.length > 2 ? 5 : 4 }, () => S1(['susun'])), () => W.length ? G.ambil(1) : []);
  const G = kelompok(W, r, st, u, { utama: r ? W.slice(4) : W.slice(0, 4) }), kal = () => { if (tertutup) return []; const o = beda(acak(SK).map(x => [x.en, x, x.g]), 3).map(x => x[1]); return o.length === 3 ? [{ t: 'cocok', m: 'kalimat', ws: o }] : []; }, tip = { t: 'rahasia', r: u.rahasia };
  if (r < 2 && W.length) { const ws = acak(r ? W.slice(4) : W.slice(0, 4)); let n = 0; const [q, sisa] = ajar(ws, w => ({ t: 'kenal', w }), w => satuan(w, W, r, st)); return [...(r ? [] : [tip]), ...q, ...tata([...sisa.slice(0, 1).map(w => satuan(w, W, r, st)), ...banyak(3), ...kartuCocok(u, r, ws), ...G.ambil(1)], q), ...bos()]; }
  if (r < 2) return [tip, ...tata([...banyak(6), ...kal()], [tip]), ...bos()];
  return [...tata([...(W.length ? segar(W, 2, 'kata').map(w => satuan(w, W, r, st, ['balon'])) : []), ...banyak(W.length ? 4 : 7), ...(W.length ? kartuCocok(u, r, W) : kal()), ...(W.length ? G.ambil(1) : [])]), ...bos()]; }

// ---------- the light steps of the journey: a few questions of one kind. `semua` = both halves of the words have been taught
export function latihan(u, m, semua) { const st = mulaiSt(), W0 = K.kata(u), W = semua ? W0 : W0.slice(0, Math.ceil(W0.length / 2)), SK = K.kalimat(u), pohon = X.P().j === 'pohon', baru = (n, bukan = []) => beda(acak(W), n, bukan), lain = (n, w) => beda(acak(W0), n, w), r = semua ? 1 : 0;
  const kartu = () => { const a = baru(3), b = beda(acak(W), 4, a), k = ws => ({ t: 'kartu', ws, teks: pohon }); return b.length > 2 ? [k(a), k(b.slice(0, 4))] : [k(baru(4))]; };
  const M = { balon: () => baru(2).map(w => ({ t: 'balon', w, lain: lain(4, [w]) })), kartu, hilang: () => [0, 1, 2].map(i => { const s = baru(i ? 4 : 3), w = ambil(s); return { t: 'hilang', ws: s, w, lain: lain(2, s) }; }).filter(q => q.lain.length > 1), urut: () => [2, 3, 3].map(n => ({ t: 'urut', ws: baru(4), n })), cocok: () => [...kartuCocok(u, r, W), ...kartuCocok(u, r, W)], kemas: () => { const q = [buat(W0), buat(W0)].filter(Boolean).map(q => ({ t: 'kemas', ...q })); return q.length ? q : kartu(); },
    suap: () => baru(3).map(w => ({ t: 'suap', w, n: K.HITUNG.includes(w[0]) && semua ? 2 : undefined, lain: beda(acak(K.makanan), 3, [w]) })), eja: () => acak(W0.filter(w => /^[a-z]{3,8}$/.test(w[0]))).slice(0, 3).map(w => ({ t: 'eja', k: w[0], id: w[1], g: w[2] })), susun: () => acak(SK).slice(0, 3).map(s => ({ t: 'susun', s })), isi: () => acak(SK).slice(0, 4).map(s => ({ t: 'isi', s })),
    // two rounds of sounds without the tracing in the second one, the same question never twice
    suara: () => { const a = untai(u, 0, W0)[0], b = untai(u, 1, W0)[0].filter(q => q.t !== 'jejak'), o = []; for (const q of [...a, ...b]) if (!o.some(x => x.t === q.t && (x.g || x.k) === (q.g || q.k) && x.t !== 'bunyiawal')) o.push(q); return o.slice(0, 5); },
    bicara: () => { const w = W.length ? baru(3).map(w => [w]) : acak(SK.filter(s => s.en.split(' ').length > 2)).slice(0, 3).map(s => [[s.en, '', s.g, s.celah]]), g = ambil(acak([...W.map(gerakan), ...gerakanUnit(u)].filter(Boolean)).slice(0, 4)), i = w.map(ws => ({ t: 'ingat', ws })); return g ? [i[0], i[1], g, i[2]].filter(Boolean) : i; } };
  return M[m](); }
// the big challenge at the end of a unit: the last round of its topic, or of both topics together
export function juara(us) { const [a, b] = us; if (!b) return soal(a, 2); const x = soal(a, 2).filter(q => q.t !== 'besar'), y = soal(b, 2); return [...x.slice(0, 5), ...y.filter(q => q.t !== 'besar').slice(0, 5), ...y.filter(q => q.t === 'besar')]; }

// a missed question comes back once, as another activity about the same thing where there is one
export function kembali(q, r) { if (q.w && ['dengar', 'benar', 'baca', 'sebut'].includes(q.t)) { const un = X.asal(q.w[0]), W = un ? K.kata(un) : []; if (W.length > 3) return { ...satuan(q.w, W, r, { ...mulaiSt(), balon: 1 }, [q.t, 'eja', 'balon']), lagi: true }; } if (q.s && (q.t === 'arti' || q.t === 'simak') && !q.teks) return { ...q, t: q.t === 'arti' ? 'simak' : 'arti', lagi: true }; return { ...q, lagi: true }; }
