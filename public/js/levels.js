// Every game grows with the child: two games played well make it a level harder, a game that went badly takes half a level back.
// Kept per player, age group and game in p.lvl as points; two points are one level.
let X; export const pasang = x => X = x; export const PUNCAK = 8; const TITIK = (PUNCAK - 1) * 2, kunci = id => X.P().j + '-' + id, titik = id => Math.min(TITIK, Math.max(0, +X.P().lvl?.[kunci(id)] || 0));
export const level = id => X.UJI?.level || 1 + (titik(id) >> 1);
// r = the part that was right at the first try; tells what to show at the end
export function catat(id, r) { const p = X.P(), l0 = level(id), t = Math.min(TITIK, Math.max(0, titik(id) + (r >= .6 ? 1 : r < .3 ? -1 : 0))); (p.lvl ||= {})[kunci(id)] = t; const l = level(id); return { l, naik: l > l0, isi: l >= PUNCAK ? 2 : t % 2 }; }
