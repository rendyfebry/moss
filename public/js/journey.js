// The journey: ten units for every level of ages 3-12, ten steps in every unit. Each unit has its own theme and its own map (valley-map.js, tools/maps.mjs).
// Steps are deliberately not equally long: a video or a story is one sitting, a short game is two or three questions, a lesson is a whole round.
//   film:kata          a video that shows the words of the unit          film:halo      things that introduce themselves
//   film:kalimat[:t]   a video with the sentences of topic t              film:gerak     move along with Moss
//   film:cerita:id     a story to watch                                   cerita:id      a story to read, with small questions
//   belajar:t:r        round r of topic t (a topic is a UNIT in curriculum.js)
//   main:x             a short game of one kind (latihan in lesson-builder.js)
//   suara | bicara     a few sounds | say the words                       obrol:id       a talk with a friend
//   juara              the big challenge at the end
// The text of a step is also its name in the saved progress (p.lkh['farm/main:balon']), so do not rename steps that are already in use; order and new steps are free.
// At most one video (film:…) a unit, and never as its first step: a unit starts with doing, not watching. test-journey.mjs checks it.
import * as K from './curriculum.js';
const U = (id, n, g, t, l, h) => ({ id, n, g, t: t.split(' '), langkah: l.trim().split(/\s+/), halo: h ? h.split(',') : null });
export const PERJALANAN = {
  benih: [
    U('farm', 'On the farm', '🐄', 'hewan', 'belajar:hewan:0 main:balon cerita:cari-pip belajar:hewan:1 film:gerak main:kartu suara main:hilang bicara juara'),
    U('paint', 'Paint town', 'w:#e5383b', 'warna', 'belajar:warna:0 cerita:cat main:cocok belajar:warna:1 film:gerak main:balon bicara suara main:kartu juara'),
    U('fruit', 'Fruit garden', '🍎', 'buah', 'belajar:buah:0 main:suap belajar:buah:1 cerita:makan-siang film:gerak main:kartu bicara suara main:balon juara'),
    U('family', 'My family', 'p:mom', 'keluarga', 'belajar:keluarga:0 main:hilang belajar:keluarga:1 cerita:bayi suara main:kartu film:cerita:malam bicara main:balon juara'),
    U('numbers', 'The number fair', 'n:3', 'angka', 'belajar:angka:0 film:gerak main:kartu belajar:angka:1 cerita:bebek main:cocok suara bicara main:balon juara'),
    U('body', 'My body', '👃🏽', 'tubuh', 'belajar:tubuh:0 film:gerak main:hilang cerita:monster belajar:tubuh:1 main:balon suara bicara main:kartu juara'),
    U('toys', 'Toy land', '🧸', 'mainan', 'belajar:mainan:0 main:kemas belajar:mainan:1 cerita:mainan-bangun main:kartu film:gerak bicara suara main:balon juara'),
    U('picnic', 'The big picnic', '🍰', 'makan', 'belajar:makan:0 main:suap film:gerak belajar:makan:1 cerita:terima-kasih main:kemas suara bicara main:kartu juara'),
    U('sea', 'In the sea', '🐬', 'laut', 'belajar:laut:0 film:halo main:balon belajar:laut:1 main:hilang cerita:kotak suara main:kartu bicara juara', 'dolphin,octopus,crab,whale,seal,jellyfish,shark'),
    U('garden', 'In the garden', '🌺', 'kebun', 'belajar:kebun:0 main:kartu cerita:telur belajar:kebun:1 film:halo main:balon bicara suara main:hilang juara', 'flower,bee,butterfly,mushroom,rainbow,house')],
  tunas: [
    U('jungle', 'In the jungle', '🐘', 'hutan huruf1', 'belajar:huruf1:0 belajar:hutan:0 main:balon belajar:huruf1:1 cerita:lomba belajar:hutan:1 film:gerak suara main:kartu juara'),
    U('road', 'Vroom, vroom', '🚌', 'kendaraan huruf1', 'belajar:kendaraan:0 main:kemas belajar:huruf1:2 belajar:kendaraan:1 film:gerak cerita:rumah-owl main:kartu bicara suara juara'),
    U('sky', 'Up in the clouds', '🌈', 'cuaca huruf2', 'belajar:huruf2:0 belajar:cuaca:0 main:hilang cerita:hujan belajar:huruf2:1 belajar:cuaca:1 film:gerak obrol:cuaca main:balon juara'),
    U('snow', 'Snow mountain', '🧥', 'baju huruf2', 'belajar:baju:0 main:kemas belajar:huruf2:2 belajar:baju:1 cerita:topi film:gerak main:kartu suara main:balon juara'),
    U('sport', 'Move!', 'p:run', 'gerak huruf3', 'belajar:huruf3:0 belajar:gerak:0 film:gerak main:urut cerita:aku-bisa belajar:huruf3:1 belajar:gerak:1 main:kartu bicara juara'),
    U('feelings', 'How I feel', 'p:happy', 'rasa huruf3', 'belajar:rasa:0 main:hilang belajar:huruf3:2 belajar:rasa:1 cerita:pesta film:gerak bicara suara main:kartu juara'),
    U('zoo', 'At the zoo', '🦒', 'safari huruf4', 'belajar:huruf4:0 belajar:safari:0 film:halo main:balon belajar:huruf4:1 belajar:safari:1 obrol:hewan main:kartu suara juara', 'giraffe,kangaroo,panda,koala,penguin,lion,owl'),
    U('beach', 'At the beach', '🐚', 'pantai huruf4', 'belajar:pantai:0 film:halo main:hilang belajar:huruf4:2 belajar:pantai:1 cerita:balon main:kartu bicara suara juara', 'seashell,bucket,crab,palm tree,beach umbrella,fishing rod,island'),
    U('kitchen', 'In the kitchen', '🧀', 'dapur huruf5', 'belajar:huruf5:0 belajar:dapur:0 film:kata main:kartu cerita:apel belajar:huruf5:1 belajar:dapur:1 obrol:makan suara juara'),
    U('space', 'Up in space', '🚀', 'angkasa huruf5', 'belajar:angkasa:0 film:halo main:balon belajar:huruf5:2 belajar:angkasa:1 main:kartu bicara suara main:hilang juara', 'astronaut,alien,planet,comet,telescope,space robot,Earth,spaceship')],
  pohon: [
    U('hello', 'Hello harbor', 'c:juno-dadah', 'salam tobe', 'belajar:salam:0 obrol:kenalan belajar:tobe:0 main:susun belajar:salam:1 film:gerak belajar:tobe:1 suara main:isi juara'),
    U('school', 'At school', '📕', 'sekolah', 'belajar:sekolah:0 main:eja cerita:moss-sekolah belajar:sekolah:1 film:kalimat obrol:sekolah main:kemas suara bicara juara'),
    U('market', 'Market day', '3:🍎', 'jamak', 'belajar:jamak:0 main:isi film:gerak belajar:jamak:1 cerita:kue main:susun suara bicara obrol:makan juara'),
    U('desert', 'Big red desert', '🐢', 'sifat', 'belajar:sifat:0 main:cocok cerita:siput belajar:sifat:1 film:kalimat main:isi suara bicara main:eja juara'),
    U('home', 'Night town', '🏠', 'rumah', 'belajar:rumah:0 main:eja belajar:rumah:1 cerita:kunci film:kalimat main:susun suara bicara main:isi juara'),
    U('camp', 'Summer camp', '⛺', 'sedang', 'belajar:sedang:0 main:isi film:gerak belajar:sedang:1 cerita:layang main:susun suara bicara obrol:cuaca juara'),
    U('candy', 'Candy land', '🍦', 'suka', 'belajar:suka:0 main:isi obrol:makan belajar:suka:1 film:cerita:pesta main:susun suara bicara cerita:kue juara'),
    U('city', 'Big city jobs', 'p:firefighter', 'kerja', 'belajar:kerja:0 main:kartu cerita:pekerjaan belajar:kerja:1 film:gerak main:isi suara bicara main:susun juara'),
    U('clock', 'Every day', '⏰', 'harian tanya', 'belajar:harian:0 main:susun belajar:tanya:0 obrol:umur belajar:harian:1 film:kalimat:tanya belajar:tanya:1 main:isi suara juara'),
    U('dino', 'Long, long ago', '🦖', 'kemarin', 'belajar:kemarin:0 main:isi cerita:kereta belajar:kemarin:1 main:susun film:cerita:lomba suara bicara cerita:telur juara')] };
// what a step is: jenis for the sign on the map; `penuh` = a whole round, which also counts for eggs and games
export const baca = s => { const [a, b, c] = s.split(':'); return a === 'film' ? { a, m: b, x: c, jenis: 'film', n: b === 'cerita' ? K.CERITA.find(q => q.id === c).n : { kata: 'Watch the words', halo: 'Who am I?', kalimat: 'Watch and listen', gerak: 'Move with Moss' }[b] } : a === 'cerita' ? { a, x: b, jenis: 'cerita', n: K.CERITA.find(q => q.id === b).n } : a === 'belajar' ? { a, x: b, r: +c, jenis: 'belajar', penuh: true, n: K.unit(b).e } : a === 'main' ? { a, m: b, jenis: 'main', n: { balon: 'Pop, pop!', kartu: 'Find the pair', cocok: 'Broken cookies', hilang: 'Which one is gone?', urut: 'One after another', kemas: 'Tidy up!', suap: 'Feed Moss', eja: 'Spell it', susun: 'Build a sentence', isi: 'The missing word' }[b] } : a === 'suara' ? { a, jenis: 'suara', n: 'Sounds' } : a === 'bicara' ? { a, jenis: 'bicara', n: 'Say it!' } : a === 'obrol' ? { a, x: b, jenis: 'obrol', n: 'Let’s talk' } : { a, jenis: 'juara', penuh: true, n: 'Big challenge' }; };
// Steps that took the place of a video that was taken out: a child who had watched that video keeps the step as done. Unit: 'new step=old step …'
export const GANTI = Object.fromEntries(Object.entries({ farm: 'main:hilang=film:kata bicara=film:cerita:apel', paint: 'main:kartu=film:kata', fruit: 'main:balon=film:kata', family: 'main:balon=film:kata', numbers: 'main:balon=film:kata', body: 'main:kartu=film:kata', toys: 'suara=film:kata main:balon=film:cerita:balon', picnic: 'main:kartu=film:kata', sea: 'bicara=film:kata', garden: 'main:hilang=film:kata',
  jungle: 'main:kartu=film:kata', road: 'suara=film:kata', sky: 'main:balon=film:kata', snow: 'main:balon=film:kata', feelings: 'main:kartu=film:kata', zoo: 'suara=film:kata', beach: 'suara=film:kata', space: 'suara=film:kata main:hilang=film:cerita:kereta',
  hello: 'main:isi=film:kalimat:salam', school: 'bicara=film:kata', market: 'obrol:makan=film:kalimat', desert: 'main:eja=film:kata', home: 'main:isi=film:kata', camp: 'obrol:cuaca=film:kalimat', candy: 'cerita:kue=film:kalimat', city: 'bicara=film:kata main:susun=film:kalimat', clock: 'suara=film:kalimat:harian', dino: 'cerita:telur=film:kalimat' })
  .map(([u, g]) => [u, Object.fromEntries(g.split(' ').map(x => x.split('=')))]));
export const unitJ = id => Object.values(PERJALANAN).flat().find(u => u.id === id), jenjangJ = id => Object.keys(PERJALANAN).find(j => PERJALANAN[j].some(u => u.id === id));
// ---------- progress. What was finished before the journey had steps (rounds, stories, talks) still counts.
export const kunci = (u, i) => u.id + '/' + u.langkah[i];
// the step was finished here (or the video it replaced was watched)
const dicatat = (p, u, i) => p.lkh?.[kunci(u, i)] > 0 || (GANTI[u.id]?.[u.langkah[i]] && p.lkh?.[u.id + '/' + GANTI[u.id][u.langkah[i]]] > 0);
export function sudah(p, u, i) { if (dicatat(p, u, i)) return true; const s = baca(u.langkah[i]); return s.a === 'belajar' ? (p.unit[s.x] || 0) > s.r : s.a === 'cerita' ? p.cer[s.x] > 0 : s.a === 'obrol' ? p.obr[s.x] > 0 : s.a === 'juara' ? (p.unit[u.t[0]] || 0) > 2 && (!u.t[1] || u.t[1].startsWith('huruf') || (p.unit[u.t[1]] || 0) > 1) : false; }
export const jumlah = (p, u) => u.langkah.filter((_, i) => sudah(p, u, i)).length, tamat = (p, u) => jumlah(p, u) === u.langkah.length;
// a step is open when the one before it is done; a unit when the one before it is finished, or when a lesson in it was already done (a story read elsewhere opens nothing)
export const langkahBuka = (p, u, i, semua) => !!semua || !i || sudah(p, u, i - 1) || sudah(p, u, i);
export const unitBuka = (p, us, i, semua) => !!semua || !i || tamat(p, us[i - 1]) || us[i].langkah.some((s, k) => dicatat(p, us[i], k) || s.startsWith('belajar') && sudah(p, us[i], k));
export const langkahKini = (p, u) => { const i = u.langkah.findIndex((_, i) => !sudah(p, u, i)); return i < 0 ? u.langkah.length - 1 : i; };
export const unitKini = (p, us, semua) => { const i = us.findIndex((u, i) => unitBuka(p, us, i, semua) && !tamat(p, u)); return i < 0 ? us.length - 1 : i; };
