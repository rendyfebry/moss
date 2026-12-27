// Brings the progress of several devices together. Three versions go in: what both sides knew last time (dasar), this device (sini) and the shared one (sana).
// Counts add up what each side did since then, lists are joined, results keep the best. Nothing here touches the page, so tools/test-merge.mjs can run it.
const obj = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {}, arr = x => Array.isArray(x) ? x : [], N = x => Number.isFinite(+x) ? +x : 0, sama = (a, b) => rapi(a) === rapi(b);
// the same text for the same content, whatever the order of the keys
export const rapi = x => x === undefined ? 'null' : Array.isArray(x) ? '[' + x.map(rapi).join() + ']' : x && typeof x === 'object' ? '{' + Object.keys(x).filter(k => x[k] !== undefined).sort().map(k => JSON.stringify(k) + ':' + rapi(x[k])).join() + '}' : JSON.stringify(x);
const bulat = x => Math.round(x * 100) / 100, kunci = (...o) => [...new Set(o.flatMap(x => Object.keys(obj(x))))], satu = (...a) => [...new Set(a.flatMap(arr))], peta = (ks, f) => Object.fromEntries(ks.map(k => [k, f(k)]));
// tambah: without a common past the higher count is right for the same player, the sum for two players who become one
const hitung = (d, a, b, tambah) => d === undefined && !tambah ? Math.max(N(a), N(b)) : bulat(Math.max(0, N(a) + N(b) - N(d)));
export function pemain(d, a, b, { tambah = false, harga = {} } = {}) {
  const D = obj(d), ada = !!d, c = k => hitung(ada ? N(D[k]) : undefined, a[k], b[k], tambah), hm = k => peta(kunci(a[k], b[k]), x => hitung(ada ? N(obj(D[k])[x]) : undefined, obj(a[k])[x], obj(b[k])[x], tambah)), maks = k => peta(kunci(a[k], b[k]), x => Math.max(N(obj(a[k])[x]), N(obj(b[k])[x]))), pilih = k => ada && sama(a[k], D[k]) ? b[k] : a[k];
  const o = { ...b, id: b.id, av: pilih('av'), nama: pilih('nama'), j: pilih('j'), b: c('b'), main: c('main'), pel: c('pel'), mnt: hm('mnt'), cer: hm('cer'), obr: hm('obr'), lag: hm('lag'), unit: maks('unit'), skor: maks('skor'), hewan: satu(b.hewan, a.hewan), hias: satu(b.hias, a.hias), kota: satu(b.kota, a.kota), tahu: satu(b.tahu, a.tahu), hari: satu(b.hari, a.hari).sort().slice(-400) };
  for (const k of Object.keys(o.mnt).sort().slice(0, -40)) delete o.mnt[k];
  o.kata = peta(kunci(a.kata, b.kata), w => { const x = obj(a.kata)[w], y = obj(b.kata)[w], z = obj(D.kata)[w]; if (!x || z && sama(x, z)) return y || x; if (!y || z && sama(y, z)) return x; const m = N(x[0]) > N(y[0]) || N(x[0]) === N(y[0]) && N(x[1]) > N(y[1]) ? x : y; return [m[0], m[1], ...[2, 3].map(i => hitung(ada ? N(z?.[i]) : undefined, x[i], y[i], tambah))]; });
  for (const f of ['pos', 'peta']) o[f] = peta(kunci(a[f], b[f]), k => { const x = obj(a[f])[k], y = obj(b[f])[k]; return x === undefined ? y : y === undefined || !ada || !sama(x, obj(D[f])[k]) ? x : y; });
  const m = obj(a.misi), n = obj(b.misi); o.misi = m.d === n.d && m.d ? { ...peta(kunci(m, n).filter(k => k !== 'd'), k => Math.max(N(m[k]), N(n[k]))), d: m.d } : (m.d || '') > (n.d || '') ? m : n;
  // a sticker bought on both devices at the same time is paid for once; two different ones bought with the same stars never lead to a debt
  if (ada || tambah) { let n = N(a.b) + N(b.b) - N(D.b); for (const h of arr(a.hias)) if (arr(b.hias).includes(h) && !arr(D.hias).includes(h)) n += N(harga[h]); o.b = bulat(Math.max(0, n)); }
  return o; }
// all players, always as a fresh copy: someone removed on one side is removed, someone new on one side is added
export function gabung(dasar, sini, sana, opsi) { const cari = (l, id) => l.find(p => p.id === id); return structuredClone([...sana.filter(b => cari(sini, b.id) || !cari(dasar, b.id)).map(b => { const a = cari(sini, b.id); return a ? pemain(cari(dasar, b.id), a, b, opsi) : b; }), ...sini.filter(a => !cari(sana, a.id) && !cari(dasar, a.id))]); }
// data from outside: only plain values, nothing that could turn into markup
export function bersih(x, t = 0) { if (t > 8) return null; if (typeof x === 'number') return Number.isFinite(x) ? x : 0; if (typeof x === 'boolean') return x; if (typeof x === 'string') return x.replace(/[<>"]/g, '').slice(0, 200); if (Array.isArray(x)) return x.slice(0, 2000).map(y => bersih(y, t + 1)); if (x && typeof x === 'object') return Object.fromEntries(Object.entries(x).slice(0, 5000).filter(([k]) => !/[<>"]|^__proto__$/.test(k)).map(([k, v]) => [k, bersih(v, t + 1)])); return null; }
