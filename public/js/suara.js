// Voices (recorded clips), small synthesised effects, and the "say it" echo.
let ac, I = null, src = null, giliran = 0; const buf = {}, S = { efek: true, bhs: 'en' };
export const setelSuara = o => Object.assign(S, o);
const LAJU = location.search.includes('cepat') ? .03 : 1, jeda = ms => new Promise(r => setTimeout(r, ms * LAJU));
export async function daftarSuara() { for (let i = 0; i < 4 && !I; i++) try { I = await (await fetch('suara/daftar.json')).json(); } catch { await jeda(800); } }
export function buka() { try { ac ||= new (window.AudioContext || window.webkitAudioContext)(); if (ac.state !== 'running') ac.resume(); } catch {} }
const muat = g => buf[g] ||= (async () => { for (let i = 0; i < 3; i++) try { const r = await fetch(`suara/${g}.mp3`); if (!r.ok) throw 0; return await ac.decodeAudioData(await r.arrayBuffer()); } catch { await jeda(700); } delete buf[g]; return null; })();
export const siapkan = gs => { buka(); if (ac) return Promise.race([Promise.all(gs.map(muat)), jeda(9000)]); };
export function diam() { giliran++; if (src) try { src.stop(); } catch {} src = null; }
async function main(key) { diam(); const n = giliran, k = I?.[key]; if (!k || !ac) { await jeda(700); return true; }
  const b = await Promise.race([muat(k[0]), jeda(6000)]); if (n !== giliran) return false; if (!b || ac.state !== 'running') { await jeda(k[2] * 1000); return n === giliran; }
  const s = src = ac.createBufferSource(); s.buffer = b; s.connect(ac.destination); s.start(0, k[1], k[2]); await jeda(k[2] * 1000 + 30); return n === giliran; }
export const ucap = t => main('en:' + t), ucapId = k => main(`${S.bhs}:?${k}`), lama = t => I?.['en:' + t]?.[2] || 2;
function nada(f, t, d, v = .16, type = 'sine', f2) { const o = ac.createOscillator(), g = ac.createGain(), a = ac.currentTime + t; o.type = type; o.frequency.setValueAtTime(f, a); if (f2) o.frequency.exponentialRampToValueAtTime(f2, a + d); g.gain.setValueAtTime(0, a); g.gain.linearRampToValueAtTime(v, a + .012); g.gain.exponentialRampToValueAtTime(.0008, a + d); o.connect(g).connect(ac.destination); o.start(a); o.stop(a + d + .02); }
const E = { benar: n => [523, 659, 784].forEach((f, i) => nada(f * 2 ** (Math.min(n || 0, 7) / 12), i * .075, .34, .13, 'triangle')), salah: () => nada(300, 0, .22, .1, 'sine', 210), pop: () => nada(420, 0, .09, .2, 'triangle', 1100), tik: () => nada(660, 0, .06, .08, 'triangle'), lompat: () => nada(260, 0, .2, .13, 'sine', 620), kunyah: () => [0, .13, .26].forEach(t => nada(170, t, .09, .2, 'square', 90)), retak: () => [0, .05, .09].forEach((t, i) => nada(1500 + i * 400, t, .04, .1, 'square', 500)), menang: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => nada(f, i * .11, .42, .13, 'triangle')), bintang: () => nada(1319, 0, .25, .09, 'triangle', 1760) };
export const efek = (n, a) => { if (ac?.state === 'running' && S.efek) E[n](a); };
// records two and a half seconds and plays it back higher; nothing is kept or sent
export async function gema(saatRekam) { let st; try { st = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch { return false; }
  try { const r = new MediaRecorder(st), p = []; r.ondataavailable = e => p.push(e.data); const usai = new Promise(s => r.onstop = s); r.start(); saatRekam(true); await jeda(2500); r.stop(); await usai; st.getTracks().forEach(t => t.stop()); saatRekam(false);
    const b = await ac.decodeAudioData(await new Blob(p, { type: r.mimeType }).arrayBuffer()), s = ac.createBufferSource(), g = ac.createGain(); let m = .05; for (const x of b.getChannelData(0)) m = Math.max(m, Math.abs(x)); g.gain.value = Math.min(6, .8 / m); s.buffer = b; s.playbackRate.value = 1.4; s.connect(g).connect(ac.destination); s.start(); await jeda(b.duration / 1.4 * 1000 + 150); return true; } catch { st.getTracks().forEach(t => t.stop()); saatRekam(false); return false; } }
