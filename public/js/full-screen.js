// Full screen, and the real height of the page.
import { IK } from './pictures.js'; import { izin } from './sound.js';
const dok = document, akar = dok.documentElement, layarnya = () => dok.fullscreenElement || dok.webkitFullscreenElement, minta = () => { const r = (akar.requestFullscreen || akar.webkitRequestFullscreen).call(akar); return r?.catch ? r.catch(() => {}) : 0; };
// where the browser allows it and the app is not already installed (then it has no browser bars)
const bisa = () => !!(dok.fullscreenEnabled || dok.webkitFullscreenEnabled) && !navigator.standalone && !matchMedia('(display-mode: standalone)').matches; export const penuhKini = () => !!layarnya(), tblPenuh = () => bisa() ? `<button class="bulat pnh" aria-label="Full screen">${penuhKini() ? IK.ciut : IK.penuh}</button>` : '';
// On an iPad the system closes full screen for its own windows: the microphone question, the keyboard, another app. Then it comes back with the next tap.
// Someone who closes it by hand is left alone.
let mau = false, pulih = false, pergi = 0; const isian = () => dok.activeElement?.matches?.('input,textarea'), sistem = () => izin.tanya || Date.now() - izin.t < 2500 || isian() || dok.hidden || Date.now() - pergi < 2500;
dok.addEventListener('click', e => { const t = e.target; if (t.closest?.('.pnh')) { pulih = false; if (penuhKini()) { mau = false; (dok.exitFullscreen || dok.webkitExitFullscreen).call(dok); } else { mau = true; minta(); } return; } if (!pulih || penuhKini() || izin.tanya || isian() || t.closest?.('input,#bagi,#bgi,.bgt')) return; pulih = false; minta(); }, true);
const berubah = () => { dok.querySelectorAll('.pnh').forEach(b => b.innerHTML = penuhKini() ? IK.ciut : IK.penuh); if (penuhKini()) pulih = false; else if (mau) { if (sistem()) pulih = true; else mau = false; } nanti(); };
['fullscreenchange', 'webkitfullscreenchange'].forEach(n => dok.addEventListener(n, berubah)); addEventListener('blur', () => pergi = Date.now()); dok.addEventListener('visibilitychange', () => { pergi = Date.now(); nanti(); });
// Browsers on the iPad report a height that is too large for a while after full screen or when their bars come back, which pushes the bottom of the page out of sight.
// So the height that can really be seen is measured, now and once more when everything has settled. With the keyboard open nothing moves.
const ukur = () => { if (isian()) return; const v = window.visualViewport, h = Math.round(Math.min(innerHeight, v && Math.abs(v.scale - 1) < .02 ? v.height : innerHeight)); if (h < 200) return; const s = h + 'px'; if (akar.style.getPropertyValue('--tg') !== s) akar.style.setProperty('--tg', s); if (scrollY || scrollX) scrollTo(0, 0); };
let jam = []; const nanti = () => { jam.forEach(clearTimeout); ukur(); jam = [150, 500, 1200].map(t => setTimeout(ukur, t)); }; for (const n of ['resize', 'orientationchange', 'pageshow', 'focusout']) addEventListener(n, nanti); window.visualViewport?.addEventListener('resize', nanti); nanti();
