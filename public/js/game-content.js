// Content for the mini-games, the songs and the talks with Juno.
const k = s => s.trim().split('\n').map(l => l.split('|').map(x => x.trim()));
// ---------- hide and seek: animals, and two places to look. Spot: [phrase, indonesian, prop index it belongs to, dx, dy, layer] is computed from the props below
export const CARI = k(`cat|kucing|🐈
dog|anjing|🐕
bird|burung|🐦
duck|bebek|🦆
chicken|ayam|🐔
frog|katak|🐸
rabbit|kelinci|🐇
turtle|kura-kura|🐢
monkey|monyet|🐒
panda|panda|🐼`), cari = w => `Find the ${w}!`;
// props: [picture, height/width, tall-screen [x,y,width], wide-screen [x,y,width]]; x,y = centre in %, width in % of the stage's shorter side
// spots: [english, indonesian, prop, x% and y% inside that prop, 1 = behind it]
export const TEMPAT = [
  { id: 'rumah', latar: 's:ruang', alat: [['x:tirai', 1.045, [74, 21, 40], [84, 31, 46]], ['x:ranjang', .633, [31, 44, 60], [19, 52, 62]], ['x:meja', .653, [72, 63, 50], [52, 62, 54]], ['x:kardus', .774, [27, 81, 40], [80, 78, 38]]],
    spot: [['It is on the bed.', 'Di atas tempat tidur.', 1, 60, 16, 0], ['It is under the bed.', 'Di bawah tempat tidur.', 1, 48, 78, 1], ['It is on the table.', 'Di atas meja.', 2, 50, -14, 0], ['It is under the table.', 'Di bawah meja.', 2, 50, 66, 1], ['It is in the box.', 'Di dalam kotak.', 3, 50, 14, 1], ['It is behind the curtain.', 'Di balik tirai.', 0, 5, 80, 1]] },
  { id: 'taman', latar: 's:halaman', alat: [['x:pohon', 1.214, [27, 28, 50], [15, 40, 62]], ['x:semak', .647, [75, 38, 44], [47, 45, 42]], ['x:tenda', .792, [73, 60, 48], [85, 48, 50]], ['x:batu', .6, [23, 63, 38], [70, 80, 38]], ['x:kolam', .406, [55, 85, 78], [33, 86, 72]]],
    spot: [['It is in the tree.', 'Di atas pohon.', 0, 50, 34, 0], ['It is under the tree.', 'Di bawah pohon.', 0, 80, 90, 0], ['It is behind the bush.', 'Di balik semak.', 1, 50, 4, 1], ['It is on the rock.', 'Di atas batu.', 3, 48, -8, 0], ['It is in the water.', 'Di dalam air.', 4, 46, 44, 0], ['It is in the tent.', 'Di dalam tenda.', 2, 50, 72, 0]] }];
// ---------- the shop
export const TOKO = ['Hello!', 'Thank you!', 'No, thank you.', 'Here you are.', 'Goodbye!'], TAMU = ['🐼', '🐘', '🦁', '🐸', '🐒', '🐨', '🦉', '🐧', '🐇', '🐢'];
// ---------- flight: words to spell on the way (all have pictures and a recorded voice)
export const TERBANG = { tunas: ['s', 'a', 't', 'p', 'i', 'n'], eja: ['cat', 'dog', 'sun', 'bus', 'hat', 'egg', 'key', 'cow', 'pen', 'fox', 'box', 'bee', 'bed', 'ant'] };
// ---------- songs: line = [[beat, words], ...], indonesian, picture, move. Every line lasts 8 beats: Juno on 0-3, the children on 4-7
export const LAGU = [
  { id: 'halo', n: 'Hello, Hello!', w: '#d95c48', bpm: 108, nada: 0, b: [
    [[[0, 'Hello,'], [2, 'hello!']], 'Halo, halo!', '👋🏽', 'dadah'], [[[0, 'How are you?']], 'Apa kabar?', 'c:pip-nyanyi', 'goyang'], [[[0, 'I am fine!']], 'Aku baik!', 'p:happy', 'lompat'], [[[0, 'You are, too!']], 'Kamu juga!', '❤️', 'goyang'],
    [[[0, 'Clap'], [1, 'your'], [2, 'hands!']], 'Tepuk tanganmu!', '👏🏽', 'tepuk'], [[[0, 'Turn around!']], 'Berputar!', '🌀', 'putar'], [[[0, 'Jump'], [1, 'up'], [2, 'high!']], 'Lompat tinggi!', '⭐', 'lompat'], [[[0, 'Now'], [1, 'sit'], [2, 'down!']], 'Sekarang duduk!', '🪑', 'duduk']] },
  { id: 'tubuh', n: 'Touch Your Nose', w: '#7a5cc2', bpm: 104, nada: 1, b: [
    [[[0, 'Touch your nose!']], 'Sentuh hidungmu!', '👃🏽', 'goyang'], [[[0, 'Touch your ears!']], 'Sentuh telingamu!', '👂🏽', 'goyang'], [[[0, 'Close your eyes!']], 'Tutup matamu!', '👁️', 'duduk'], [[[0, 'Open'], [1, 'them'], [2, 'now!']], 'Sekarang buka!', '👀', 'lompat'],
    [[[0, 'Shake your hands!']], 'Goyangkan tanganmu!', '👋🏽', 'dadah'], [[[0, 'Stamp your feet!']], 'Hentakkan kakimu!', '🦶🏽', 'lompat'], [[[0, 'Touch'], [1, 'your'], [2, 'toes!']], 'Sentuh jari kakimu!', '🦶🏽', 'duduk'], [[[0, 'Say'], [1, 'hooray!']], 'Bilang hore!', '🎉', 'lompat']] },
  { id: 'warna', n: 'I See Colors', w: '#2f8fb8', bpm: 100, nada: 2, b: [
    [[[0, 'I see red!']], 'Aku melihat merah!', 'w:#e5383b', 'goyang'], [[[0, 'A red apple!']], 'Apel merah!', '🍎', 'lompat'], [[[0, 'I see yellow!']], 'Aku melihat kuning!', 'w:#ffd000', 'goyang'], [[[0, 'A yellow banana!']], 'Pisang kuning!', '🍌', 'lompat'],
    [[[0, 'I see green!']], 'Aku melihat hijau!', 'w:#2fa84f', 'goyang'], [[[0, 'A little green frog!']], 'Katak hijau kecil!', '🐸', 'lompat'], [[[0, 'I see blue!']], 'Aku melihat biru!', 'w:#2176d2', 'goyang'], [[[0, 'The big blue sky!']], 'Langit biru yang luas!', '🌈', 'dadah']] },
  { id: 'bintang', n: 'Ten Little Stars', w: '#3d4f9f', bpm: 92, nada: 3, b: [
    [[[0, 'One,'], [1, 'two,'], [2, 'three!']], 'Satu, dua, tiga!', '3:⭐', 'lompat'], [[[0, 'Little stars for me!']], 'Bintang kecil untukku!', '🌟', 'goyang'], [[[0, 'Four,'], [1, 'five,'], [2, 'six!']], 'Empat, lima, enam!', '6:⭐', 'lompat'], [[[0, 'Do some little kicks!']], 'Tendang kecil-kecil!', 'p:dance', 'lompat'],
    [[[0, 'Seven,'], [1, 'eight,'], [2, 'nine!']], 'Tujuh, delapan, sembilan!', '9:⭐', 'lompat'], [[[0, 'See the big moon shine!']], 'Lihat bulan besar bersinar!', '🌙', 'goyang'], [[[0, 'Ten!'], [2, 'The end!']], 'Sepuluh! Selesai!', 'n:10', 'lompat'], [[[0, 'Good night, my friend!']], 'Selamat malam, temanku!', 'c:moss-tidur', 'dadah']] },
  { id: 'abc', n: 'Animal ABC', w: '#12908a', bpm: 100, nada: 4, b: [
    [[[0, 'A,'], [1, 'B,'], [2, 'C,'], [3, 'D!']], 'A, B, C, D!', 'h:ABCD', 'goyang'], [[[0, 'A cat, a dog, a bee!']], 'Kucing, anjing, lebah!', '🐝', 'lompat'], [[[0, 'E,'], [1, 'F,'], [2, 'G,'], [3, 'H!']], 'E, F, G, H!', 'h:EFGH', 'goyang'], [[[0, 'A fish in a lake!']], 'Ikan di danau!', '🐟', 'lompat'],
    [[[0, 'I,'], [1, 'J,'], [2, 'K,'], [3, 'L!']], 'I, J, K, L!', 'h:IJKL', 'goyang'], [[[0, 'M,'], [1, 'N,'], [2, 'O,'], [3, 'P!']], 'M, N, O, P!', 'h:MNOP', 'goyang'], [[[0, 'Q,'], [1, 'R,'], [2, 'S,'], [3, 'T!']], 'Q, R, S, T!', 'h:QRST', 'goyang'], [[[0, 'A tiger drinks tea!']], 'Harimau minum teh!', '🐅', 'lompat'],
    [[[0, 'U,'], [1, 'V,'], [2, 'W!']], 'U, V, W!', 'h:UVW', 'goyang'], [[[0, 'X,'], [1, 'Y,'], [2, 'Z!']], 'X, Y, Z!', 'h:XYZ', 'goyang'], [[[0, 'Now sing it with me!']], 'Sekarang nyanyi bersamaku!', 'c:pip-nyanyi', 'dadah'], [[[0, 'A'], [1, 'to'], [2, 'Z!']], 'A sampai Z!', '🎉', 'lompat']] },
  { id: 'hutan', n: 'Move Like Me', w: '#458a5f', bpm: 112, nada: 5, b: [
    [[[0, 'Walk like an elephant!']], 'Berjalan seperti gajah!', '🐘', 'duduk'], [[[0, 'Boom,'], [1, 'boom,'], [2, 'boom!']], 'Bum, bum, bum!', '🐘', 'lompat'], [[[0, 'Fly like a butterfly!']], 'Terbang seperti kupu-kupu!', '🦋', 'dadah'], [[[0, 'Up,'], [1, 'up,'], [2, 'up!']], 'Naik, naik, naik!', '🦋', 'lompat'],
    [[[0, 'Jump like a frog!']], 'Lompat seperti katak!', '🐸', 'lompat'], [[[0, 'Hop,'], [1, 'hop,'], [2, 'hop!']], 'Hop, hop, hop!', '🐸', 'lompat'], [[[0, 'Sleep like a sloth!']], 'Tidur seperti kukang!', '🦥', 'duduk'], [[[0, 'Shh!'], [2, 'Good night!']], 'Sst! Selamat tidur!', '🦥', 'duduk']] }];
// ---------- talks: step = [who speaks, english, indonesian, answers [english, indonesian, picture, what the friend says back, indonesian]]
export const OBROLAN = [
  { id: 'kenalan', n: 'Nice to meet you', w: '#d95c48', p: 'juno', h: [
    ['juno', 'Hello! What is your name?', 'Halo! Siapa namamu?', [['My name is...', 'Namaku ...', 'p:aku', 'Nice to meet you!', 'Senang bertemu kamu!']]],
    ['juno', 'How are you today?', 'Apa kabarmu hari ini?', [['I am happy.', 'Aku senang.', 'p:happy', 'Me too! Hooray!', 'Aku juga! Hore!'], ['I am sleepy.', 'Aku mengantuk.', 'p:sleepy', 'Let’s stretch together!', 'Ayo meregangkan badan!'], ['I am hungry.', 'Aku lapar.', 'p:hungry', 'Me too! Let’s find a snack.', 'Aku juga! Ayo cari camilan.']]],
    ['juno', 'Do you want to be my friend?', 'Maukah kamu jadi temanku?', [['Yes, please!', 'Ya, mau!', '❤️', 'Yay! We are friends now.', 'Asyik! Sekarang kita berteman.'], ['Yes, let’s play!', 'Ya, ayo main!', '⚽', 'Great! I love to play.', 'Bagus! Aku suka bermain.']]]] },
  { id: 'makan', n: 'Lunch with Moss', w: '#e88f3f', p: 'moss', h: [
    ['moss', 'I am so hungry! What do you like?', 'Aku lapar sekali! Kamu suka apa?', [['I like noodles.', 'Aku suka mi.', '🍜', 'Yum! Hot noodles!', 'Nyam! Mi panas!'], ['I like bananas.', 'Aku suka pisang.', '🍌', 'Me too! I can eat ten!', 'Aku juga! Aku bisa makan sepuluh!'], ['I like rice.', 'Aku suka nasi.', '🍚', 'Rice is my best friend.', 'Nasi itu sahabatku.']]],
    ['moss', 'What do you want to drink?', 'Kamu mau minum apa?', [['Water, please.', 'Air putih, ya.', '💧', 'Good idea! Here you are.', 'Ide bagus! Ini dia.'], ['Milk, please.', 'Susu, ya.', '🥛', 'One cup of milk for you!', 'Segelas susu untukmu!'], ['Juice, please.', 'Jus, ya.', '🧃', 'Sweet! Here is your juice.', 'Manis! Ini jusmu.']]],
    ['moss', 'Do you want some cake?', 'Mau kue?', [['Yes, please.', 'Ya, mau.', '🍰', 'A big piece for you!', 'Sepotong besar untukmu!'], ['No, thank you.', 'Tidak, terima kasih.', '✋🏽', 'Okay! More cake for me.', 'Oke! Kuenya untukku saja.']]]] },
  { id: 'hewan', n: 'Pip loves animals', w: '#2f8fb8', p: 'pip', h: [
    ['pip', 'I am a bird. What animal do you like?', 'Aku burung. Kamu suka hewan apa?', [['I like cats.', 'Aku suka kucing.', '🐈', 'Cats? Oh no, they run after me!', 'Kucing? Aduh, mereka mengejarku!'], ['I like elephants.', 'Aku suka gajah.', '🐘', 'I can sit on an elephant!', 'Aku bisa duduk di atas gajah!'], ['I like birds.', 'Aku suka burung.', '🐦', 'Thank you! You are so nice.', 'Terima kasih! Kamu baik sekali.']]],
    ['pip', 'Is it big or small?', 'Besar atau kecil?', [['It is big.', 'Besar.', 'big:🐘', 'Wow! Very, very big!', 'Wow! Besar sekali!'], ['It is small.', 'Kecil.', 'small:🐈', 'Small like me!', 'Kecil seperti aku!']]],
    ['pip', 'I can fly. What can you do?', 'Aku bisa terbang. Kamu bisa apa?', [['I can run.', 'Aku bisa berlari.', 'p:run', 'Let’s race! Ready, go!', 'Ayo balapan! Siap, mulai!'], ['I can swim.', 'Aku bisa berenang.', 'p:swim', 'I cannot swim. Teach me!', 'Aku tidak bisa berenang. Ajari aku!'], ['I can dance.', 'Aku bisa menari.', 'p:dance', 'Show me! La, la, la!', 'Tunjukkan! La, la, la!']]]] },
  { id: 'cuaca', n: 'Going outside', w: '#458a5f', p: 'juno', h: [
    ['juno', 'Look outside! How is the weather?', 'Lihat ke luar! Bagaimana cuacanya?', [['It is sunny.', 'Cerah.', '☀️', 'Great! Take your cap.', 'Bagus! Bawa topimu.'], ['It is raining.', 'Hujan.', '🌧️', 'We need an umbrella!', 'Kita perlu payung!'], ['It is windy.', 'Berangin.', '🌬️', 'Let’s fly a kite!', 'Ayo main layang-layang!']]],
    ['juno', 'What do you want to play?', 'Kamu mau main apa?', [['Let’s play ball!', 'Ayo main bola!', '⚽', 'You kick, I catch!', 'Kamu tendang, aku tangkap!'], ['Let’s ride a bike!', 'Ayo naik sepeda!', '🚲', 'Wait for me!', 'Tunggu aku!'], ['Let’s climb a tree!', 'Ayo memanjat pohon!', '🌳', 'Be careful, please!', 'Hati-hati, ya!']]],
    ['juno', 'It is late. What do we say?', 'Sudah sore. Kita bilang apa?', [['Goodbye, Juno!', 'Dadah, Juno!', 'c:teman-dadah', 'Goodbye! See you tomorrow.', 'Dadah! Sampai besok.'], ['See you soon!', 'Sampai ketemu lagi!', '👋🏽', 'See you soon, my friend!', 'Sampai ketemu lagi, temanku!']]]] },
  { id: 'umur', n: 'All about me', w: '#7a5cc2', p: 'moss', h: [
    ['moss', 'I am one hundred years old! How old are you?', 'Umurku seratus tahun! Berapa umurmu?', 'umur'],
    ['moss', 'What color do you like?', 'Kamu suka warna apa?', [['I like red.', 'Aku suka merah.', 'w:#e5383b', 'Red like an apple!', 'Merah seperti apel!'], ['I like blue.', 'Aku suka biru.', 'w:#2176d2', 'Blue like the sky!', 'Biru seperti langit!'], ['I like green.', 'Aku suka hijau.', 'w:#2fa84f', 'Green like me! Almost.', 'Hijau seperti aku! Hampir.']]],
    ['moss', 'Who is in your family?', 'Siapa saja keluargamu?', [['I have a sister.', 'Aku punya saudara perempuan.', 'p:sister', 'Say hello to her!', 'Salam untuknya!'], ['I have a brother.', 'Aku punya saudara laki-laki.', 'p:brother', 'Say hello to him!', 'Salam untuknya!'], ['My mom and my dad.', 'Ibu dan ayahku.', 'p:mom', 'They love you so much.', 'Mereka sangat menyayangimu.']]]] },
  { id: 'sekolah', n: 'The new classmate', w: '#12908a', p: 'juno', h: [
    ['juno', 'Is this your first day at school?', 'Ini hari pertamamu di sekolah?', [['Yes, it is.', 'Ya, benar.', '🏫', 'Do not worry. I will help you.', 'Jangan khawatir. Aku akan membantumu.'], ['No, it is not.', 'Bukan.', '✋🏽', 'Oh, then you can help me!', 'Oh, kalau begitu kamu bisa membantuku!']]],
    ['juno', 'I cannot find my pencil. Can you help me?', 'Pensilku hilang. Bisakah kamu membantuku?', [['It is under the chair.', 'Ada di bawah kursi.', '🪑', 'You are right! Thank you.', 'Kamu benar! Terima kasih.'], ['You can use my pencil.', 'Pakai saja pensilku.', '✏️', 'You are so kind!', 'Kamu baik sekali!']]],
    ['juno', 'What do you want to be when you grow up?', 'Kamu mau jadi apa kalau sudah besar?', [['I want to be a doctor.', 'Aku mau jadi dokter.', 'p:doctor', 'You will help many people.', 'Kamu akan menolong banyak orang.'], ['I want to be a pilot.', 'Aku mau jadi pilot.', 'p:pilot', 'Fly me to the moon!', 'Terbangkan aku ke bulan!'], ['I want to be a chef.', 'Aku mau jadi koki.', 'p:chef', 'Please cook for me!', 'Masak untukku, ya!']]]] }];
const ANGKA = ['', '', '', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'], INDO = ['', '', '', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'delapan', 'sembilan', 'sepuluh', 'sebelas', 'dua belas'];
export const umur = j => ({ benih: [3, 4, 5], tunas: [4, 5, 6], pohon: [7, 8, 9, 10, 11, 12] })[j].map(n => [`I am ${ANGKA[n]} years old.`, `Umurku ${INDO[n]} tahun.`, `n:${n}`, 'Wow! You are so big!', 'Wow! Kamu sudah besar!']);
// ---------- packing
// place: [what is said, picture, words that belong there]. Every picture (tools/artwork.mjs, x:k-...) already shows an example of what goes there.
// Only words that fit one place and no other: no train or plane (also toys), no teddy bear (also an animal).
const kt = s => s.split(' ').map(x => x.replace(/_/g, ' '));
export const TAS = {
  hewan: ['Animals go on the grass!', 'x:k-rumput', kt('cat dog bird chicken duck goat cow elephant tiger monkey snake crocodile turtle frog rabbit lion zebra fox butterfly giraffe kangaroo panda koala')],
  makanan: ['Food goes in the basket!', 'x:k-keranjang', kt('banana apple mango grapes watermelon pineapple coconut strawberry rice egg bread milk cake ice_cream noodles juice cheese tomato')],
  mainan: ['Toys go in the toy box!', 'x:k-mainan', kt('ball kite balloon yo-yo')],
  jalan: ['These go on the road!', 'x:k-jalan', kt('car bike bus motorcycle truck')],
  baju: ['Clothes go in the closet!', 'x:k-lemari', kt('shirt dress shoes cap socks jacket pants')],
  keluarga: ['The family goes home!', 'x:t-pondok+', kt('mom dad baby grandma grandpa brother sister')],
  sekolah: ['School things go in the backpack!', 'x:k-ransel', kt('book pencil pen ruler scissors')],
  terbang: ['These can fly!', 'x:k-langit', kt('bird butterfly bee plane helicopter rocket')], renang: ['These can swim!', 'x:k-kolam', kt('fish turtle crocodile frog octopus dolphin whale shark seal jellyfish')] };
// places that are not put side by side, and words left out when two places meet
export const BENTROK = [['mainan', 'jalan']], LEWATI = { 'hewan makanan': ['chicken', 'duck'] };
