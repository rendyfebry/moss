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
import * as K from './curriculum.js';
const U = (id, n, g, t, l, h) => ({ id, n, g, t: t.split(' '), langkah: l.trim().split(/\s+/), halo: h ? h.split(',') : null });
export const PERJALANAN = {
  benih: [
    U('farm', 'On the farm', '🐄', 'hewan', 'film:kata belajar:hewan:0 main:balon cerita:cari-pip belajar:hewan:1 film:gerak main:kartu suara film:cerita:apel juara'),
    U('paint', 'Paint town', 'w:#e5383b', 'warna', 'film:kata belajar:warna:0 cerita:cat main:cocok belajar:warna:1 film:gerak main:balon bicara suara juara'),
    U('fruit', 'Fruit garden', '🍎', 'buah', 'film:kata belajar:buah:0 main:suap belajar:buah:1 cerita:makan-siang film:gerak main:kartu bicara suara juara'),
    U('family', 'My family', 'p:mom', 'keluarga', 'film:kata belajar:keluarga:0 main:hilang belajar:keluarga:1 cerita:bayi suara main:kartu film:cerita:malam bicara juara'),
    U('numbers', 'The number fair', 'n:3', 'angka', 'film:kata belajar:angka:0 film:gerak main:kartu belajar:angka:1 cerita:bebek main:cocok suara bicara juara'),
    U('body', 'My body', '👃🏽', 'tubuh', 'film:kata film:gerak belajar:tubuh:0 main:hilang cerita:monster belajar:tubuh:1 main:balon suara bicara juara'),
    U('toys', 'Toy land', '🧸', 'mainan', 'film:kata belajar:mainan:0 main:kemas belajar:mainan:1 cerita:mainan-bangun main:kartu film:gerak bicara film:cerita:balon juara'),
    U('picnic', 'The big picnic', '🍰', 'makan', 'film:kata belajar:makan:0 main:suap film:gerak belajar:makan:1 cerita:terima-kasih main:kemas suara bicara juara'),
    U('sea', 'In the sea', '🐬', 'laut', 'film:kata belajar:laut:0 film:halo main:balon belajar:laut:1 main:hilang cerita:kotak suara main:kartu juara', 'dolphin,octopus,crab,whale,seal,jellyfish,shark'),
    U('garden', 'In the garden', '🌺', 'kebun', 'film:kata belajar:kebun:0 main:kartu cerita:telur belajar:kebun:1 film:halo main:balon bicara suara juara', 'flower,bee,butterfly,mushroom,rainbow,house')],
  tunas: [
    U('jungle', 'In the jungle', '🐘', 'hutan huruf1', 'film:kata belajar:huruf1:0 belajar:hutan:0 main:balon belajar:huruf1:1 cerita:lomba belajar:hutan:1 film:gerak suara juara'),
    U('road', 'Vroom, vroom', '🚌', 'kendaraan huruf1', 'film:kata belajar:kendaraan:0 main:kemas belajar:huruf1:2 belajar:kendaraan:1 film:gerak cerita:rumah-owl main:kartu bicara juara'),
    U('sky', 'Up in the clouds', '🌈', 'cuaca huruf2', 'film:kata belajar:huruf2:0 belajar:cuaca:0 main:hilang cerita:hujan belajar:huruf2:1 belajar:cuaca:1 film:gerak obrol:cuaca juara'),
    U('snow', 'Snow mountain', '🧥', 'baju huruf2', 'film:kata belajar:baju:0 main:kemas belajar:huruf2:2 belajar:baju:1 cerita:topi film:gerak main:kartu suara juara'),
    U('sport', 'Move!', 'p:run', 'gerak huruf3', 'film:gerak belajar:huruf3:0 belajar:gerak:0 main:urut cerita:aku-bisa belajar:huruf3:1 belajar:gerak:1 main:kartu bicara juara'),
    U('feelings', 'How I feel', 'p:happy', 'rasa huruf3', 'film:kata belajar:rasa:0 main:hilang belajar:huruf3:2 belajar:rasa:1 cerita:pesta film:gerak bicara suara juara'),
    U('zoo', 'At the zoo', '🦒', 'safari huruf4', 'film:kata belajar:huruf4:0 belajar:safari:0 film:halo main:balon belajar:huruf4:1 belajar:safari:1 obrol:hewan main:kartu juara', 'giraffe,kangaroo,panda,koala,penguin,lion,owl'),
    U('beach', 'At the beach', '🐚', 'pantai huruf4', 'film:kata belajar:pantai:0 film:halo main:hilang belajar:huruf4:2 belajar:pantai:1 cerita:balon main:kartu bicara juara', 'seashell,bucket,crab,palm tree,beach umbrella,fishing rod,island'),
    U('kitchen', 'In the kitchen', '🧀', 'dapur huruf5', 'film:kata belajar:huruf5:0 belajar:dapur:0 main:kartu cerita:apel belajar:huruf5:1 belajar:dapur:1 obrol:makan suara juara'),
    U('space', 'Up in space', '🚀', 'angkasa huruf5', 'film:kata belajar:angkasa:0 film:halo main:balon belajar:huruf5:2 belajar:angkasa:1 film:cerita:kereta main:kartu bicara juara', 'astronaut,alien,planet,comet,telescope,space robot,Earth,spaceship')],
  pohon: [
    U('hello', 'Hello harbor', 'c:juno-dadah', 'salam tobe', 'film:kalimat:salam belajar:salam:0 obrol:kenalan belajar:tobe:0 main:susun belajar:salam:1 film:gerak belajar:tobe:1 suara juara'),
    U('school', 'At school', '📕', 'sekolah', 'film:kata belajar:sekolah:0 main:eja cerita:moss-sekolah belajar:sekolah:1 film:kalimat obrol:sekolah main:kemas suara juara'),
    U('market', 'Market day', '3:🍎', 'jamak', 'film:kalimat belajar:jamak:0 main:isi film:gerak belajar:jamak:1 cerita:kue main:susun suara bicara juara'),
    U('desert', 'Big red desert', '🐢', 'sifat', 'film:kata belajar:sifat:0 main:cocok cerita:siput belajar:sifat:1 film:kalimat main:isi suara bicara juara'),
    U('home', 'Night town', '🏠', 'rumah', 'film:kata belajar:rumah:0 main:eja belajar:rumah:1 cerita:kunci film:kalimat main:susun suara bicara juara'),
    U('camp', 'Summer camp', '⛺', 'sedang', 'film:kalimat belajar:sedang:0 main:isi film:gerak belajar:sedang:1 cerita:layang main:susun suara bicara juara'),
    U('candy', 'Candy land', '🍦', 'suka', 'film:kalimat belajar:suka:0 main:isi obrol:makan belajar:suka:1 film:cerita:pesta main:susun suara bicara juara'),
    U('city', 'Big city jobs', 'p:firefighter', 'kerja', 'film:kata belajar:kerja:0 main:kartu cerita:pekerjaan belajar:kerja:1 film:gerak main:isi film:kalimat suara juara'),
    U('clock', 'Every day', '⏰', 'harian tanya', 'film:kalimat:harian belajar:harian:0 main:susun belajar:tanya:0 obrol:umur belajar:harian:1 film:kalimat:tanya belajar:tanya:1 main:isi juara'),
    U('dino', 'Long, long ago', '🦖', 'kemarin', 'film:kalimat belajar:kemarin:0 main:isi cerita:kereta belajar:kemarin:1 main:susun film:cerita:lomba suara bicara juara')] };
// what a step is: jenis for the sign on the map; `penuh` = a whole round, which also counts for eggs and games
export const baca = s => { const [a, b, c] = s.split(':'); return a === 'film' ? { a, m: b, x: c, jenis: 'film', n: b === 'cerita' ? K.CERITA.find(q => q.id === c).n : { kata: 'Watch the words', halo: 'Who am I?', kalimat: 'Watch and listen', gerak: 'Move with Moss' }[b] } : a === 'cerita' ? { a, x: b, jenis: 'cerita', n: K.CERITA.find(q => q.id === b).n } : a === 'belajar' ? { a, x: b, r: +c, jenis: 'belajar', penuh: true, n: K.unit(b).e } : a === 'main' ? { a, m: b, jenis: 'main', n: { balon: 'Pop, pop!', kartu: 'Find the pair', cocok: 'Broken cookies', hilang: 'Which one is gone?', urut: 'One after another', kemas: 'Tidy up!', suap: 'Feed Moss', eja: 'Spell it', susun: 'Build a sentence', isi: 'The missing word' }[b] } : a === 'suara' ? { a, jenis: 'suara', n: 'Sounds' } : a === 'bicara' ? { a, jenis: 'bicara', n: 'Say it!' } : a === 'obrol' ? { a, x: b, jenis: 'obrol', n: 'Let’s talk' } : { a, jenis: 'juara', penuh: true, n: 'Big challenge' }; };
export const unitJ = id => Object.values(PERJALANAN).flat().find(u => u.id === id), jenjangJ = id => Object.keys(PERJALANAN).find(j => PERJALANAN[j].some(u => u.id === id));
// ---------- progress. What was finished before the journey had steps (rounds, stories, talks) still counts.
export const kunci = (u, i) => u.id + '/' + u.langkah[i];
export function sudah(p, u, i) { if (p.lkh?.[kunci(u, i)] > 0) return true; const s = baca(u.langkah[i]); return s.a === 'belajar' ? (p.unit[s.x] || 0) > s.r : s.a === 'cerita' ? p.cer[s.x] > 0 : s.a === 'obrol' ? p.obr[s.x] > 0 : s.a === 'juara' ? (p.unit[u.t[0]] || 0) > 2 && (!u.t[1] || u.t[1].startsWith('huruf') || (p.unit[u.t[1]] || 0) > 1) : false; }
export const jumlah = (p, u) => u.langkah.filter((_, i) => sudah(p, u, i)).length, tamat = (p, u) => jumlah(p, u) === u.langkah.length;
// a step is open when the one before it is done; a unit when the one before it is finished, or when a lesson in it was already done (a story read elsewhere opens nothing)
export const langkahBuka = (p, u, i, semua) => !!semua || !i || sudah(p, u, i - 1) || sudah(p, u, i);
export const unitBuka = (p, us, i, semua) => !!semua || !i || tamat(p, us[i - 1]) || us[i].langkah.some((s, k) => p.lkh?.[kunci(us[i], k)] > 0 || s.startsWith('belajar') && sudah(p, us[i], k));
export const langkahKini = (p, u) => { const i = u.langkah.findIndex((_, i) => !sudah(p, u, i)); return i < 0 ? u.langkah.length - 1 : i; };
export const unitKini = (p, us, semua) => { const i = us.findIndex((u, i) => unitBuka(p, us, i, semua) && !tamat(p, u)); return i < 0 ? us.length - 1 : i; };
