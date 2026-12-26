// Builds the lessons. Every round is dealt afresh: other words, another order, other activities, but only what fits the child's level.
//   3-4  : listening and pictures only, nothing to read
//   4-6  : letters; reading single words from the second round of a topic
//   7-12 : reading, spelling and sentences
// Rules: no question twice in a round, no activity or word twice in a row when it can be avoided, and what came up lately comes up last.
import * as K from './kurikulum.js'; import { BARANG, acak, ambil, segar } from './latihan.js';
let X; export const pasang = x => X = x;
const IDS = K.JENJANG.map(j => j.id), tk = j => IDS.indexOf(j); export const layak = u => tk(u.j) <= tk(X.P().j);
// with English-only help these topics have no pictures that settle the meaning, so fill-in questions replace the matching ones
const TEKS = ['salam', 'tanya', 'harian', 'kemarin'];
const beda = (a, n, bukan = []) => { const o = [], tabu = [...bukan]; for (const w of a) if (o.length < n && !tabu.some(x => x[0] === w[0] || x[2] === w[2])) { o.push(w); tabu.push(w); } return o; };
export const isiSoal = q => q.w?.[0] || q.s?.en || q.h?.[0] || q.k || '';
const kunci = q => q.t + ':' + isiSoal(q);

// one question about one word; `bukan` = activities to leave out
const SATUAN = { benih: ['dengar', 'benar', 'balon'], tunas: ['dengar', 'benar', 'balon', 'baca', 'sebut'], pohon: ['dengar', 'baca', 'sebut', 'eja', 'balon'] }, PERLU_BACA = ['baca', 'sebut'];
export function satuan(w, W, r, st, bukan = []) { const j = X.P().j, bisa = SATUAN[j].filter(t => !bukan.includes(t) && !(j === 'tunas' && r < 1 && PERLU_BACA.includes(t)) && !(t === 'eja' && !/^[a-z]{3,8}$/.test(w[0])) && !(t === 'balon' && st.balon) && !st.sudah.has(t + ':' + w[0])); const t = pilihJenis(bisa.length ? bisa : ['dengar'], st); return catatSoal({ t, ...bahan(t, w, W, r) }, st); }
function bahan(t, w, W, r) { const j = X.P().j, n = Math.min(3, (j === 'benih' ? 1 : 2) + (r > 0) + (X.kuat(w[0]) > 2)), lain = k => beda(acak(W), k, [w]); return { dengar: () => ({ w, lain: lain(n) }), benar: () => ({ w, lain: lain(1), ya: Math.random() < .5 }), balon: () => ({ w, lain: lain(4) }), baca: () => ({ w, lain: lain(Math.max(2, n)) }), sebut: () => ({ w, lain: lain(2) }), eja: () => ({ k: w[0], id: w[1], g: w[2] }) }[t](); }
// least used activity first, with a little luck
function pilihJenis(ts, st) { const s = ts.map(t => [t, (st.jenis[t] || 0) + (t === st.akhir ? 2 : 0) + Math.random() * .9]); s.sort((a, b) => a[1] - b[1]); return s[0][0]; }
const catatSoal = (q, st) => { st.jenis[q.t] = (st.jenis[q.t] || 0) + 1; st.akhir = q.t; st.sudah.add(kunci(q)); if (q.t === 'balon') st.balon = 1; return q; };
const mulaiSt = () => ({ jenis: {}, akhir: '', sudah: new Set(), balon: 0 });

// activities with several words at once
function kelompok(W, r, st, u, { cocok = true, utama = [] } = {}) { const j = X.P().j, B = beda([...acak(utama), ...acak(W)], 6), o = {}; if (B.length >= 4) { o.hilang = () => { const s = acak(B.slice(0, j === 'benih' ? 3 : 4)); return { ws: s, w: ambil(s), lain: beda(acak(W), 2, s) }; }; o.urut = () => ({ ws: acak(B.slice(0, j === 'benih' ? 3 : 4)), n: j === 'benih' ? 2 : 3 }); } if (B.length >= 3) o.kartu = () => ({ ws: B.slice(0, j === 'benih' ? 3 : j === 'tunas' ? 3 + (r > 1) : 4), teks: j === 'pohon' || (j === 'tunas' && r > 0 && !u?.huruf) }); if (u?.makan) o.suap = () => { const w = ambil(r > 1 ? W.filter(w => K.HITUNG.includes(w[0])) : utama.length ? utama : W); return { w, n: r > 1 ? 2 + (Math.random() * 3 | 0) : undefined, lain: beda(acak(K.makanan), 3, [w]) }; };
  return { ambil(n) { const h = []; for (let i = 0; i < n; i++) { const t = pilihJenis(Object.keys(o).filter(t => !h.some(q => q.t === t) && !(st.jenis[t] > 0)), st); if (!t) break; const q = o[t](); if (q.w && t === 'hilang' && q.lain.length < 2) { delete o[t]; i--; continue; } h.push(catatSoal({ t, ...q }, st)); } return h; } }; }
// the zigzag cards, always with this lesson's own words, letters, colours or numbers
function kartuCocok(u, r, ws) { const W = K.kata(u), C = (m, x) => x.length === 3 ? [{ t: 'cocok', m, ws: x }] : [], tiga = () => beda([...acak(ws), ...(r ? acak(W) : [])], 3), pil = [() => C('bunyi', tiga())];
  if (u.id === 'warna') { pil.push(() => C('nama', tiga())); if (r) pil.push(() => C('warna', acak(W.filter(w => BARANG[w[0]])).slice(0, 3))); } else if (u.id === 'angka') { if (r) pil.push(() => C('jumlah', acak(W.slice(0, r === 1 ? 6 : 10).map((w, i) => [w[0], w[1], w[2], i + 1])).slice(0, 3))); } else if (u.j === 'pohon' || (u.j === 'tunas' && r)) pil.push(() => C('nama', tiga()));
  if (u.id === 'sifat' && r) pil.push(() => C('lawan', acak([['big', 'small'], ['hot', 'cold'], ['fast', 'slow'], ['new', 'old']]).slice(0, 3).map(l => acak(l).map(n => W.find(w => w[0] === n))))); return segar(pil.map((f, i) => [u.id + i, f]), 1, 'cocok')[0][1](); }

// order: of many shuffles take the one with the fewest repeats in a row
export function tata(a, sebelum) { let o = a, m = 1e9; for (let k = 0; k < 90 && m; k++) { const s = acak(a); let n = 0, p = sebelum; for (const q of s) { if (p) { n += (q.t === p.t) * 3 + (!!isiSoal(q) && isiSoal(q) === isiSoal(p)) * 3 + (['kartu', 'hilang', 'urut', 'cocok'].includes(q.t) && ['kartu', 'hilang', 'urut', 'cocok'].includes(p.t)); } p = q; } if (n < m) { m = n; o = s; } } return o; }
// new items one by one, practice mixed in between: at most two new ones in a row, and never a question about something not shown yet
function ajar(baru, kenal, latih) { const q = [], tunggu = []; let beruntun = 0; const b = [...baru]; while (b.length) { const siap = tunggu.filter(x => isiSoal(q.at(-1)) !== x[0]); if (!q.length || beruntun < 2 && (!siap.length || Math.random() < .55)) { const x = b.shift(); q.push(kenal(x)); tunggu.push(x); beruntun++; } else if (siap.length) { const x = ambil(siap); tunggu.splice(tunggu.indexOf(x), 1); q.push(latih(x)); beruntun = 0; } else { const x = b.shift(); q.push(kenal(x)); tunggu.push(x); beruntun++; } } return [q, tunggu]; }
// the end of a round: mostly Moss's questions, sometimes one more game
const penutup = (qs, ganti) => { const g = Math.random() < .3 ? ganti() : []; return g.length ? g : [{ t: 'besar', qs: tata(qs()) }]; };

export function soal(u, r) { const st = mulaiSt(), j = X.P().j;
  if (!u) return ulangi(st); const W = K.kata(u);
  if (u.huruf) return huruf(u, r, st, W); if (j !== 'pohon' || u.j !== 'pohon') return kata(u, r, st, W); return kalimat(u, r, st, W); }

function ulangi(st) { const ws = X.jatuh().slice(0, 8), W = ws.map(x => x[0]), dari = w => { const x = K.kata(ws.find(y => y[0] === w)[1]); return x.length > 4 ? x : X.semua(); }, q = acak(W).map(w => satuan(w, dari(w), 1, st)), tiga = beda(acak(W), 3); if (tiga.length === 3) q.push({ t: 'cocok', m: j2() ? 'bunyi' : ambil(['bunyi', 'nama']), ws: tiga }); q.push(...kelompok(W, 1, st).ambil(1)); return [...tata(q), { t: 'besar', qs: tata(acak(W).slice(0, 4).map(w => satuan(w, dari(w), 1, { ...st, balon: 1 }, ['eja', 'balon']))) }]; }
const j2 = () => X.P().j === 'benih';

function kata(u, r, st, W) { const b = Math.ceil(W.length / 2), bos = w => satuan(w, W, r, st, ['balon', 'eja']);
  if (r < 2) { const ws = acak(r ? W.slice(b) : W.slice(0, b)), dari = r ? W : W.slice(0, Math.max(4, b)), G = kelompok(r ? W : ws, r, st, u, { utama: ws }); const [q, sisa] = ajar(ws, w => ({ t: 'kenal', w }), w => satuan(w, dari, r, st)); const akhir = tata([...sisa.map(w => satuan(w, dari, r, st)), ...kartuCocok(u, r, ws), ...G.ambil(1)], q.at(-1)); return [...q, ...akhir, ...penutup(() => acak(ws).slice(0, 4).map(bos), () => G.ambil(1))]; }
  const ws = segar(W, W.length, 'kata'), G = kelompok(W, r, st, u, { utama: ws.slice(4) }), lama = acak(X.jatuh().filter(([w, un]) => un !== u)).slice(0, 2), q = [...ws.slice(0, lama.length ? 4 : 5).map(w => satuan(w, W, r, st)), ...lama.map(([w, un]) => satuan(w, K.kata(un), r, st)), ...kartuCocok(u, r, ws), ...G.ambil(2)]; return [...tata(q), ...penutup(() => ws.slice(-5).map(bos), () => G.ambil(1))]; }

function huruf(u, r, st, W) { const H = u.huruf, b = Math.ceil(H.length / 2), hs = acak(r === 0 ? H.slice(0, b) : r === 1 ? H.slice(b) : H), semuaH = K.UNIT.flatMap(x => x.huruf || []), bx = h => h[0] !== 'x', n = 2 + (r > 1);
  const HM = h => ({ t: 'hurufmana', h, lain: acak(H.filter(x => x !== h)).slice(0, n) }), AW = h => ({ t: 'awal', h, w: h.slice(1), lain: beda(acak(semuaH.filter(x => x[1][0] !== h[1][0]).map(x => x.slice(1))), n, [h.slice(1)]) }), satu = (h, bukan = []) => { const t = pilihJenis(['hurufmana', 'awal', 'benar', 'dengar'].filter(t => !bukan.includes(t) && !(t === 'awal' && !bx(h)) && !st.sudah.has(t + ':' + (t === 'hurufmana' ? h[0] : h[1]))).concat(st.sudah.size > 40 ? ['hurufmana'] : []), st) || 'hurufmana'; return catatSoal(t === 'hurufmana' ? HM(h) : t === 'awal' ? AW(h) : { t, ...bahan(t, h.slice(1), W, r) }, st); };
  const h3 = m => { const a = [...new Set([...hs, ...acak(H)])].filter(h => m !== 'awal' || bx(h)); return a.slice(0, 3); }, C = () => { const m = segar(['besar', 'huruf', 'awal'].map(x => [x]), 1, 'hcocok')[0][0]; return { t: 'cocok', m, hs: h3(m) }; }, G = kelompok(W, r, st, u, { utama: hs.map(h => h.slice(1)) }), utama = h => satu(h, ['benar', 'dengar']);
  if (r < 2) { const [q, sisa] = ajar(hs, h => ({ t: 'jejak', h }), utama); return [...q, ...tata([...sisa.map(utama), { t: 'eja', k: u.eja[r] }, C(), ...G.ambil(1)], q.at(-1)), ...penutup(() => { const o = []; for (const h of [...hs, ...acak(hs)]) if (o.length < 4) o.push(satu(h)); return o; }, () => G.ambil(1))]; }
  const lama = K.UNIT.filter(x => x.huruf && (x === u || X.P().unit[x.id] > 0)).flatMap(x => x.eja), h2 = segar(H, H.length, 'huruf'); return [...tata([...h2.slice(0, 2).map(h => ({ t: 'jejak', h })), ...h2.slice(2, 6).map(h => satu(h)), ...segar(lama.map(x => [x]), 2, 'eja').map(x => ({ t: 'eja', k: x[0] })), C(), ...G.ambil(1)]), ...penutup(() => h2.slice(0, 5).map(h => satu(h)), () => G.ambil(1))]; }

function kalimat(u, r, st, W) { const SK = K.kalimat(u), tertutup = TEKS.includes(u.id), jenis = tertutup ? (X.ID() ? ['arti', 'isi', 'susun'] : ['isi', 'susun']) : ['arti', 'simak', 'isi', 'susun'], pakai = new Map();
  const antre = r === 0 ? [...acak(SK.slice(0, 5)), ...acak(SK.slice(5))] : segar(SK, SK.length, 's', s => s.en);
  // the least used sentence that still has an unused activity
  const S1 = (bukan = []) => { const boleh = jenis.filter(t => !bukan.includes(t)), sisa = s => boleh.filter(t => !st.sudah.has(t + ':' + s.en)), urut = [...antre].sort((a, b) => (pakai.get(a) || 0) - (pakai.get(b) || 0)), s = urut.find(s => sisa(s).length) || urut[0], ok = sisa(s), t = pilihJenis(ok.length ? ok : boleh, st); pakai.set(s, (pakai.get(s) || 0) + 1); return catatSoal(t === 'arti' || t === 'simak' ? { t, s, lain: beda(acak(SK).map(x => [x.id, x, x.g]), 2 + (r > 0 && t === 'arti'), [[s.id, s, s.g]]).map(x => x[1]), teks: tertutup } : { t, s }, st); }, banyak = n => Array.from({ length: n }, () => S1()), bos = () => penutup(() => Array.from({ length: r > 1 && jenis.length > 2 ? 5 : 4 }, () => S1(['susun'])), () => W.length ? G.ambil(1) : []);
  const G = kelompok(W, r, st, u, { utama: r ? W.slice(4) : W.slice(0, 4) }), kal = () => { if (tertutup) return []; const o = beda(acak(SK).map(x => [x.en, x, x.g]), 3).map(x => x[1]); return o.length === 3 ? [{ t: 'cocok', m: 'kalimat', ws: o }] : []; }, tip = { t: 'rahasia', r: u.rahasia };
  if (r < 2 && W.length) { const ws = acak(r ? W.slice(4) : W.slice(0, 4)); let n = 0; const [q, sisa] = ajar(ws, w => ({ t: 'kenal', w }), w => satuan(w, W, r, st)); return [...(r ? [] : [tip]), ...q, ...tata([...sisa.slice(0, 1).map(w => satuan(w, W, r, st)), ...banyak(3), ...kartuCocok(u, r, ws), ...G.ambil(1)], q.at(-1)), ...bos()]; }
  if (r < 2) return [tip, ...tata([...banyak(6), ...kal()], tip), ...bos()];
  return [...tata([...(W.length ? segar(W, 2, 'kata').map(w => satuan(w, W, r, st, ['balon'])) : []), ...banyak(W.length ? 4 : 7), ...(W.length ? kartuCocok(u, r, W) : kal()), ...(W.length ? G.ambil(1) : [])]), ...bos()]; }

// a missed question comes back once, as another activity about the same thing where there is one
export function kembali(q, r) { if (q.w && ['dengar', 'benar', 'baca', 'sebut'].includes(q.t)) { const un = X.asal(q.w[0]), W = un ? K.kata(un) : []; if (W.length > 3) return { ...satuan(q.w, W, r, { ...mulaiSt(), balon: 1 }, [q.t, 'eja', 'balon']), lagi: true }; } if (q.s && (q.t === 'arti' || q.t === 'simak') && !q.teks) return { ...q, t: q.t === 'arti' ? 'simak' : 'arti', lagi: true }; return { ...q, lagi: true }; }
