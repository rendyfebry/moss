// The maps of the journey: one for every unit, with ten places on a winding trail. tools/maps.mjs draws the ground from the same numbers.
// Units: a map is 1000 wide. jalan = the trail; an entry with a third value is a bend, the others are places, in the order of the steps.
// [how many places in each row from the bottom up, seed, starts on the left (1) or the right (-1), river: 0 none, 1 from top to bottom, 2 from the top into a lake]
const POLA = {
  farm: ['3232', 11, 1, 2], paint: ['2323', 23, -1, 1], fruit: ['3223', 31, 1, 0], family: ['2332', 47, 1, 1], numbers: ['3322', 53, -1, 0], body: ['2323', 61, 1, 2], toys: ['3232', 71, -1, 0], picnic: ['2233', 83, 1, 1], sea: ['3232', 97, -1, 0], garden: ['2323', 101, 1, 2],
  jungle: ['3232', 113, -1, 1], road: ['2323', 127, 1, 0], sky: ['3223', 131, -1, 1], snow: ['2332', 149, 1, 2], sport: ['3322', 151, 1, 0], feelings: ['2323', 163, -1, 1], zoo: ['3232', 173, 1, 2], beach: ['2233', 181, -1, 2], kitchen: ['3223', 191, 1, 0], space: ['2332', 197, -1, 0],
  hello: ['2323', 211, -1, 2], school: ['3232', 223, 1, 0], market: ['2332', 227, -1, 1], desert: ['3223', 233, 1, 0], home: ['2323', 241, 1, 1], camp: ['3322', 251, -1, 2], candy: ['2233', 263, 1, 1], city: ['3232', 271, 1, 1], clock: ['3223', 281, -1, 2], dino: ['2332', 293, 1, 1] };
export const acakTetap = sd => () => (sd = (sd * 16807) % 2147483647) / 2147483647;
const BARIS = 272, ATAS = 385, BAWAH = 150;
function susun([pola, seed, arah, air]) { const R = acakTetap(seed * 7919), jit = v => (R() - .5) * 2 * v, b = [...pola].map(Number), n = b.length, h = ATAS + BARIS * (n - 1) + BAWAH, jalan = [], sela = []; let s = arah;
  b.forEach((k, r) => { const y = h - BAWAH - r * BARIS, x0 = k === 3 ? [185, 500, 815] : [285, 715], xs = x0.map((x, i) => x + jit(k === 3 ? 26 : 48)), ys = xs.map(() => y + jit(30)); if (s < 0) { xs.reverse(); ys.reverse(); }
    if (!r) jalan.push([s > 0 ? -30 : 1030, y + 42, 1], [s > 0 ? 70 : 930, y + 48, 1]);
    xs.forEach((x, i) => { jalan.push([x, ys[i]]); if (i < xs.length - 1) jalan.push([(x + xs[i + 1]) / 2 + jit(18), (ys[i] + ys[i + 1]) / 2 + (R() < .5 ? -1 : 1) * (26 + R() * 14), 1]); });
    // where the river can go through this row
    sela.push(k === 3 ? [345, 655][R() * 2 | 0] : 500);
    if (r < n - 1) { const e = s > 0 ? 940 : 60, d = s > 0 ? -1 : 1; jalan.push([e + d * (k === 3 ? 12 : 62), y - 34, 1], [e + d * 6, y - BARIS / 2 + 18, 1], [e + d * 50, y - BARIS + 62, 1]); } s = -s; });
  const bulat = p => p.map(q => q.map(v => Math.round(v))), Y = r => h - BAWAH - r * BARIS, sungai = [], danau = [], bukit = [[R() < .5 ? 170 : 830, 150, 165, 92]];
  if (air) { const p = [[sela[n - 1] + jit(60), -20], [sela[n - 1] + jit(20), 120]], sampai = air === 2 ? 2 : 0; for (let r = n - 1; r >= sampai; r--) p.push([sela[r], Y(r) - 60], [sela[r], Y(r) + 70]); if (air === 2) { const x = sela[2] < 420 ? 420 : sela[2] > 580 ? 580 : 500; p.push([x, Y(2) + 110]); danau.push([x, Y(2) + 128, 104, 42]); } else p.push([sela[0] + jit(40), h + 30]); sungai.push(bulat(p)); }
  else danau.push([bukit[0][0] < 500 ? 740 : 260, 120, 150, 58]);
  return { h, jalan: bulat(jalan), danau: bulat(danau), sungai, bukit, ladang: [] }; }
export const PETA = Object.fromEntries(Object.entries(POLA).map(([k, p]) => [k, susun(p)]));
// a smooth line through the points: [x, y, index of the point] every few steps
export function garis(p, n = 14) { const o = []; for (let i = 0; i < p.length - 1; i++) { const [a, b, c, d] = [p[i - 1] || p[i], p[i], p[i + 1], p[i + 2] || p[i + 1]]; for (let k = 0; k < n; k++) { const t = k / n, f = q => .5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t ** 3); o.push([f(0), f(1), i + t]); } } o.push([...p.at(-1).slice(0, 2), p.length - 1]); return o; }
export const tempat = m => m.jalan.map((q, i) => [q[0], q[1], i, q[2]]).filter(q => !q[3]);
