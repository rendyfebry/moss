// What the app teaches. Three levels; each unit has words [english, indonesian, picture] and, for SD, sentences.
// Pictures: an emoji (drawn from the picture atlas), 'w:#hex' a paint splash, 'n:3' a number, 'in:x' 'on:x' 'under:x' x and a box, 'big:x' 'small:x', '3:x' three of x.
// Sentences: [english with [key], other choices split by |, indonesian, picture].
const k = s => s.trim().split('\n').map(l => l.split('|').map(x => x.trim()));
export const JENJANG = [
  { id: 'benih', n: 'Benih', usia: 'PAUD, 3–4 tahun', ket: 'Mendengar dan mengenal kata. Belum perlu bisa membaca.' },
  { id: 'tunas', n: 'Tunas', usia: 'TK, 4–6 tahun', ket: 'Huruf, bunyi, dan lebih banyak kata.' },
  { id: 'pohon', n: 'Pohon', usia: 'SD, 7–12 tahun', ket: 'Membaca, mengeja, dan menyusun kalimat.' }];
export const UNIT = [
  { id: 'hewan', j: 'benih', n: 'Hewan di rumah', w: k(`cat|kucing|🐈
dog|anjing|🐕
fish|ikan|🐟
bird|burung|🐦
chicken|ayam|🐔
duck|bebek|🦆
goat|kambing|🐐
cow|sapi|🐄`) },
  { id: 'warna', j: 'benih', n: 'Warna', w: k(`red|merah|w:#e5383b
blue|biru|w:#2176d2
yellow|kuning|w:#ffd000
green|hijau|w:#2fa84f
orange|jingga|w:#ff8a1f
pink|merah muda|w:#ff7fb0
black|hitam|w:#26242b
white|putih|w:#ffffff`) },
  { id: 'buah', j: 'benih', n: 'Buah segar', makan: 1, w: k(`banana|pisang|🍌
apple|apel|🍎
mango|mangga|🥭
grapes|anggur|🍇
watermelon|semangka|🍉
pineapple|nanas|🍍
coconut|kelapa|🥥
strawberry|stroberi|🍓`) },
  { id: 'keluarga', j: 'benih', n: 'Keluargaku', w: k(`mom|ibu|👩🏽
dad|ayah|👨🏽
baby|bayi|👶🏽
grandma|nenek|👵🏽
grandpa|kakek|👴🏽
brother|saudara laki-laki|👦🏽
sister|saudara perempuan|👧🏽
family|keluarga|fam:👨🏽`) },
  { id: 'angka', j: 'benih', n: 'Satu sampai sepuluh', w: k(`one|satu|n:1
two|dua|n:2
three|tiga|n:3
four|empat|n:4
five|lima|n:5
six|enam|n:6
seven|tujuh|n:7
eight|delapan|n:8
nine|sembilan|n:9
ten|sepuluh|n:10`) },
  { id: 'tubuh', j: 'benih', n: 'Tubuhku', w: k(`eye|mata|👁️
ear|telinga|👂🏽
nose|hidung|👃🏽
mouth|mulut|👄
hand|tangan|✋🏽
foot|telapak kaki|🦶🏽
leg|kaki|🦵🏽
tooth|gigi|🦷`) },
  { id: 'mainan', j: 'benih', n: 'Ayo main', w: k(`ball|bola|⚽
doll|boneka|🪆
kite|layang-layang|🪁
teddy bear|boneka beruang|🧸
car|mobil|🚗
bike|sepeda|🚲
balloon|balon|🎈
drum|drum|🥁`) },
  { id: 'makan', j: 'benih', n: 'Aku lapar', makan: 1, w: k(`rice|nasi|🍚
egg|telur|🥚
bread|roti|🍞
milk|susu|🥛
water|air|💧
cake|kue|🍰
ice cream|es krim|🍦
noodles|mi|🍜`) },

  { id: 'huruf1', j: 'tunas', n: 'Huruf S A T P I N', huruf: k(`s|sun|matahari|☀️
a|apple|apel|🍎
t|tiger|harimau|🐅
p|pineapple|nanas|🍍
i|insect|serangga|🐞
n|nose|hidung|👃🏽`), eja: ['ant', 'sun', 'pin'] },
  { id: 'hutan', j: 'tunas', n: 'Teman di hutan', w: k(`elephant|gajah|🐘
tiger|harimau|🐅
monkey|monyet|🐒
snake|ular|🐍
crocodile|buaya|🐊
turtle|kura-kura|🐢
butterfly|kupu-kupu|🦋
frog|katak|🐸`) },
  { id: 'huruf2', j: 'tunas', n: 'Huruf C E H R M D', huruf: k(`c|cat|kucing|🐈
e|egg|telur|🥚
h|hat|topi|🎩
r|rabbit|kelinci|🐇
m|moon|bulan|🌙
d|dog|anjing|🐕`), eja: ['cat', 'hat', 'egg'] },
  { id: 'kendaraan', j: 'tunas', n: 'Brum brum', w: k(`bus|bus|🚌
train|kereta|🚆
plane|pesawat|✈️
ship|kapal|🚢
motorcycle|sepeda motor|🏍️
truck|truk|🚚
helicopter|helikopter|🚁
rocket|roket|🚀`) },
  { id: 'huruf3', j: 'tunas', n: 'Huruf G O U L F B', huruf: k(`g|goat|kambing|🐐
o|octopus|gurita|🐙
u|umbrella|payung|☂️
l|lion|singa|🦁
f|fish|ikan|🐟
b|ball|bola|⚽`), eja: ['dog', 'bus', 'bed'] },
  { id: 'cuaca', j: 'tunas', n: 'Lihat ke langit', w: k(`sun|matahari|☀️
rain|hujan|🌧️
cloud|awan|☁️
rainbow|pelangi|🌈
star|bintang|⭐
moon|bulan|🌙
wind|angin|🌬️
snow|salju|❄️`) },
  { id: 'huruf4', j: 'tunas', n: 'Huruf J K W V', huruf: k(`j|juice|jus|🧃
k|key|kunci|🔑
w|watch|jam tangan|⌚
v|violin|biola|🎻`), eja: ['key', 'cow', 'pen'] },
  { id: 'baju', j: 'tunas', n: 'Pakai baju apa?', w: k(`shirt|kaus|👕
dress|gaun|👗
shoes|sepatu|👟
cap|topi|🧢
socks|kaus kaki|🧦
jacket|jaket|🧥
pants|celana|👖
glasses|kacamata|👓`) },
  { id: 'huruf5', j: 'tunas', n: 'Huruf Y Z Q X', huruf: k(`y|yo-yo|yo-yo|🪀
z|zebra|zebra|🦓
q|queen|ratu|👸🏽
x|fox|rubah|🦊`), eja: ['fox', 'box', 'bee'] },
  { id: 'gerak', j: 'tunas', n: 'Bergerak!', w: k(`run|berlari|🏃🏽
walk|berjalan|🚶🏽
swim|berenang|🏊🏽
sleep|tidur|🛌🏽
dance|menari|💃🏽
climb|memanjat|🧗🏽
write|menulis|✍🏽
sing|bernyanyi|👩🏽‍🎤`) },
  { id: 'rasa', j: 'tunas', n: 'Perasaanku', w: k(`happy|senang|😊
sad|sedih|😢
angry|marah|😠
sleepy|mengantuk|🥱
scared|takut|😨
surprised|kaget|😲
sick|sakit|🤒
hungry|lapar|🤤`) },

  { id: 'salam', j: 'pohon', n: 'Hello, friend!', rahasia: ['Menyapa itu gampang', 'Orang Inggris bertanya <b>How are you?</b> saat bertemu. Jawab saja: <b>I am fine, thank you.</b>'], s: k(`Good [morning], mom!|night|sorry|Selamat pagi, Bu!|🌅
Good [night], dad.|morning|hello|Selamat tidur, Ayah.|🌙
How [are] you?|is|am|Apa kabar?|👋🏽
I am [fine], thank you.|morning|name|Aku baik, terima kasih.|😊
What is your [name]?|night|fine|Siapa namamu?|🤔
My [name] is Budi.|you|are|Namaku Budi.|👦🏽
Nice to [meet] you.|name|are|Senang bertemu kamu.|🤝
[Please] help me.|Goodbye|Morning|Tolong bantu aku.|🙏🏽
I am [sorry].|please|you|Maaf, ya.|😢
[Goodbye]! See you tomorrow.|Hello|Please|Dadah! Sampai besok.|👋🏽`) },
  { id: 'sekolah', j: 'pohon', n: 'Di sekolah', w: k(`book|buku|📕
pencil|pensil|✏️
pen|pulpen|🖊️
ruler|penggaris|📏
scissors|gunting|✂️
school|sekolah|🏫
teacher|guru|👩🏽‍🏫
computer|komputer|💻`), rahasia: ['a atau an?', '<b>a</b> dan <b>an</b> artinya "sebuah". Kalau kata berikutnya berawalan bunyi <b>a, i, u, e, o</b>, pakai <b>an</b>: <b>an</b> apple. Selain itu <b>a</b>: <b>a</b> book.'], s: k(`This is [a] book.|an|Ini sebuah buku.|📕
This is [an] apple.|a|Ini sebuah apel.|🍎
I have [a] pencil.|an|Aku punya sebuah pensil.|✏️
She is [a] teacher.|an|Dia seorang guru.|👩🏽‍🏫
I see [an] elephant.|a|Aku melihat seekor gajah.|🐘
He has [an] umbrella.|a|Dia punya sebuah payung.|☂️
This is [an] egg.|a|Ini sebutir telur.|🥚
That is [a] school.|an|Itu sebuah sekolah.|🏫`) },
  { id: 'jamak', j: 'pohon', n: 'Satu, dua, banyak', rahasia: ['Banyak? Tambah s!', 'Dalam bahasa Indonesia kita bilang "dua kucing". Dalam bahasa Inggris, kalau lebih dari satu, ujungnya ditambah <b>s</b>: one cat, two cat<b>s</b>.'], s: k(`I see two [cats].|cat|Aku melihat dua kucing.|2:🐈
There is one [duck].|ducks|Ada satu bebek.|🦆
She has three [apples].|apple|Dia punya tiga apel.|3:🍎
I have one [ball].|balls|Aku punya satu bola.|⚽
Look at the four [stars]!|star|Lihat empat bintang itu!|4:⭐
We have two [hands].|hand|Kita punya dua tangan.|2:✋🏽
There are three [fish].|fishes|Ada tiga ikan.|3:🐟
He has five [books].|book|Dia punya lima buku.|5:📕
I want one [banana].|bananas|Aku mau satu pisang.|🍌`) },
  { id: 'sifat', j: 'pohon', n: 'Mobil merah besar', w: k(`big|besar|big:🐘
small|kecil|small:🐘
hot|panas|🔥
cold|dingin|🧊
fast|cepat|🐆
slow|lambat|🐌
new|baru|🎁
old|tua|👴🏽`), rahasia: ['Dibalik, yuk!', 'Kita bilang <b>mobil merah</b>. Bahasa Inggris membaliknya: <b>red car</b>. Sifat dan warna selalu di depan bendanya.'], s: k(`I have a red [car].|red|Aku punya mobil merah.|🚗
That is a [big] elephant.|elephant|Itu gajah besar.|🐘
She has a [new] bag.|bag|Dia punya tas baru.|🎒
I see a [small] ant.|ant|Aku melihat semut kecil.|🐜
We eat [hot] noodles.|noodles|Kami makan mi panas.|🍜
He drinks [cold] milk.|milk|Dia minum susu dingin.|🥛
The turtle is [slow].|fast|Kura-kura itu lambat.|🐢
It is a yellow [banana].|yellow|Itu pisang kuning.|🍌`) },
  { id: 'tobe', j: 'pohon', n: 'I am, you are, she is', rahasia: ['Tiga sahabat: am, is, are', 'Kita bilang "Aku lapar". Bahasa Inggris butuh penghubung: I <b>am</b> hungry. <b>I am</b>, <b>you/we/they are</b>, <b>he/she/it is</b>.'], s: k(`I [am] hungry.|is|are|Aku lapar.|🤤
She [is] happy.|am|are|Dia senang.|😊
They [are] sad.|is|am|Mereka sedih.|2:😢
You [are] my friend.|is|am|Kamu temanku.|🤝
He [is] sick.|are|am|Dia sakit.|🤒
We [are] sleepy.|is|am|Kami mengantuk.|2:🥱
It [is] a rabbit.|are|am|Itu seekor kelinci.|🐇
The cat [is] small.|are|am|Kucing itu kecil.|🐈
I [am] a student.|is|are|Aku seorang murid.|👧🏽`) },
  { id: 'rumah', j: 'pohon', n: 'Di mana kucingku?', w: k(`house|rumah|🏠
bed|tempat tidur|🛏️
door|pintu|🚪
window|jendela|🪟
chair|kursi|🪑
clock|jam|⏰
key|kunci|🔑
box|kotak|📦`), rahasia: ['in, on, under', '<b>in</b> = di dalam, <b>on</b> = di atas, <b>under</b> = di bawah. The cat is <b>in</b> the box: kucingnya di dalam kotak.'], s: k(`The cat is [in] the box.|on|under|Kucing itu di dalam kotak.|in:🐈
The cat is [on] the box.|in|under|Kucing itu di atas kotak.|on:🐈
The cat is [under] the box.|in|on|Kucing itu di bawah kotak.|under:🐈
The ball is [in] the box.|on|under|Bola itu di dalam kotak.|in:⚽
The book is [on] the box.|in|under|Buku itu di atas kotak.|on:📕
The key is [under] the box.|in|on|Kunci itu di bawah kotak.|under:🔑
The duck is [on] the box.|in|under|Bebek itu di atas kotak.|on:🦆
Where [is] my key?|are|am|Di mana kunciku?|🔑`) },
  { id: 'sedang', j: 'pohon', n: 'Sedang apa?', rahasia: ['Sedang = is + ing', 'Kalau sedang terjadi sekarang, pakai <b>am/is/are</b> dan tambah <b>ing</b>: He <b>is</b> run<b>ning</b>. Dia sedang berlari.'], s: k(`He is [running].|run|Dia sedang berlari.|🏃🏽
She is [dancing].|dance|Dia sedang menari.|💃🏽
I am [swimming].|swim|Aku sedang berenang.|🏊🏽
The baby is [sleeping].|sleep|Bayi itu sedang tidur.|👶🏽
They are [singing].|sing|Mereka sedang bernyanyi.|👩🏽‍🎤
He [is] climbing.|am|are|Dia sedang memanjat.|🧗🏽
We are [playing].|play|Kami sedang bermain.|⚽
Dad is [cooking].|cook|Ayah sedang memasak.|👨🏽‍🍳
It is [raining].|rain|Sedang hujan.|🌧️`) },
  { id: 'suka', j: 'pohon', n: 'Aku suka, aku punya', rahasia: ['like, have, dan has', '<b>I like</b> = aku suka. <b>I do not like</b> = aku tidak suka. Untuk punya: <b>I have</b>, tetapi <b>he/she has</b>.'], s: k(`I [like] mangoes.|has|is|Aku suka mangga.|🥭
I do [not] like snakes.|no|is|Aku tidak suka ular.|🐍
She [has] a kite.|have|am|Dia punya layang-layang.|🪁
We [have] a dog.|has|is|Kami punya seekor anjing.|🐕
Do you [like] ice cream?|has|are|Apakah kamu suka es krim?|🍦
He [has] a bike.|have|are|Dia punya sepeda.|🚲
They [like] music.|has|is|Mereka suka musik.|🎵
I [have] two sisters.|has|am|Aku punya dua saudara perempuan.|2:👧🏽
I like [rice] and eggs.|like|has|Aku suka nasi dan telur.|🍚`) },
  { id: 'kerja', j: 'pohon', n: 'Kalau sudah besar', w: k(`doctor|dokter|👩🏽‍⚕️
farmer|petani|👨🏽‍🌾
police officer|polisi|👮🏽
firefighter|pemadam kebakaran|👨🏽‍🚒
chef|koki|👨🏽‍🍳
pilot|pilot|👩🏽‍✈️
singer|penyanyi|👩🏽‍🎤
painter|pelukis|👨🏽‍🎨`), rahasia: ['Mau jadi apa?', '<b>I want to be a doctor.</b> = Aku mau jadi dokter. Jangan lupa <b>a</b> sebelum nama pekerjaan!'], s: k(`I want to [be] a doctor.|is|am|Aku mau jadi dokter.|👩🏽‍⚕️
She is [a] pilot.|an|are|Dia seorang pilot.|👩🏽‍✈️
He wants to be a [chef].|cook|cooking|Dia mau jadi koki.|👨🏽‍🍳
A [farmer] grows rice.|pilot|painter|Petani menanam padi.|👨🏽‍🌾
A doctor [helps] people.|help|helping|Dokter menolong orang.|👩🏽‍⚕️
My dad is a [firefighter].|fire|fighting|Ayahku pemadam kebakaran.|👨🏽‍🚒
The singer [sings] a song.|sing|singing|Penyanyi itu menyanyikan lagu.|👩🏽‍🎤
What do you want to [be]?|is|are|Kamu mau jadi apa?|🤔`) },
  { id: 'harian', j: 'pohon', n: 'Setiap hari', rahasia: ['Huruf s yang suka hilang', 'Untuk kebiasaan: I <b>eat</b>, you <b>eat</b>, they <b>eat</b>. Tetapi he/she/it mendapat <b>s</b>: She <b>eats</b>. Kecil, tapi penting!'], s: k(`I [wake] up at six.|wakes|waking|Aku bangun jam enam.|⏰
She [eats] rice every day.|eat|eating|Dia makan nasi setiap hari.|🍚
He [drinks] milk every morning.|drink|drinking|Dia minum susu setiap pagi.|🥛
We [go] to school by bus.|goes|going|Kami ke sekolah naik bus.|🚌
My cat [sleeps] on my bed.|sleep|sleeping|Kucingku tidur di kasurku.|🛏️
They [play] ball every Sunday.|plays|playing|Mereka main bola tiap Minggu.|⚽
Mom [reads] a book at night.|read|reading|Ibu membaca buku pada malam hari.|📖
I [brush] my teeth.|brushes|brushing|Aku menggosok gigi.|🪥
The sun [rises] in the east.|rise|rising|Matahari terbit di timur.|🌅`) },
  { id: 'kemarin', j: 'pohon', n: 'Kemarin seru!', rahasia: ['Kata kerja yang berubah', 'Kalau sudah lewat, kata kerjanya berubah. Banyak yang ditambah <b>ed</b>: play, play<b>ed</b>. Ada juga yang jahil: go jadi <b>went</b>, eat jadi <b>ate</b>, see jadi <b>saw</b>.'], s: k(`I [went] to the beach yesterday.|go|goes|Kemarin aku pergi ke pantai.|🏖️
We [played] in the sand.|play|plays|Kami bermain pasir.|🏖️
She [saw] a dolphin.|see|sees|Dia melihat lumba-lumba.|🐬
He [ate] three bananas.|eat|eats|Dia makan tiga pisang.|3:🍌
It [was] very hot.|is|be|Cuacanya panas sekali.|☀️
They [were] happy.|was|are|Mereka senang.|2:😊
Dad [cooked] fish for dinner.|cook|cooks|Ayah memasak ikan untuk makan malam.|🐟
I [slept] at nine.|sleep|sleeps|Aku tidur jam sembilan.|🛌🏽`) },
  { id: 'tanya', j: 'pohon', n: 'Anak penasaran', rahasia: ['Kata tanya', '<b>What</b> = apa, <b>Who</b> = siapa, <b>Where</b> = di mana, <b>When</b> = kapan, <b>Why</b> = mengapa, <b>How many</b> = berapa banyak.'], s: k(`[What] is this?|Who|When|Apa ini?|🎁
[Who] is she?|What|Where|Siapa dia?|👧🏽
[Where] is the bus?|Who|When|Di mana busnya?|🚌
[When] is your birthday?|Where|Who|Kapan ulang tahunmu?|🎂
[Why] are you sad?|Who|Where|Mengapa kamu sedih?|😢
How [many] cats do you have?|much|old|Berapa banyak kucingmu?|3:🐈
How [old] are you?|many|much|Berapa umurmu?|🎂
What [color] is the car?|who|many|Apa warna mobil itu?|🚗
Can you [swim]?|swimming|swims|Bisakah kamu berenang?|🏊🏽`) }];
export const EJA = { ant: ['semut', '🐜'], sun: ['matahari', '☀️'], pin: ['paku payung', '📌'], cat: ['kucing', '🐈'], hat: ['topi', '🎩'], egg: ['telur', '🥚'], dog: ['anjing', '🐕'], bus: ['bus', '🚌'], bed: ['tempat tidur', '🛏️'], key: ['kunci', '🔑'], cow: ['sapi', '🐄'], pen: ['pulpen', '🖊️'], fox: ['rubah', '🦊'], box: ['kotak', '📦'], bee: ['lebah', '🐝'] };
// animals that hatch: [english, indonesian, picture, what it says]
export const SATWA = k(`tiger|harimau|🐅|I am a tiger. Roar!
elephant|gajah|🐘|I am an elephant. I have a long nose.
parrot|burung nuri|🦜|I am a parrot. Hello, hello, hello!
turtle|kura-kura|🐢|I am a turtle. I am slow, and that is okay.
orangutan|orang utan|🦧|I am an orangutan. I love bananas.
butterfly|kupu-kupu|🦋|I am a butterfly. Look at my wings!
dolphin|lumba-lumba|🐬|I am a dolphin. I can jump high.
peacock|burung merak|🦚|I am a peacock. Am I beautiful?
penguin|penguin|🐧|I am a penguin. It is hot here!
crab|kepiting|🦀|I am a crab. I walk sideways.
lion|singa|🦁|I am a lion. I sleep all day.
owl|burung hantu|🦉|I am an owl. Good night!
giraffe|jerapah|🦒|I am a giraffe. I can see your house.
octopus|gurita|🐙|I am an octopus. I have eight arms.
kangaroo|kanguru|🦘|I am a kangaroo. Jump, jump, jump!
panda|panda|🐼|I am a panda. I am always hungry.
flamingo|flamingo|🦩|I am a flamingo. I stand on one leg.
whale|paus|🐳|I am a whale. I am very, very big.
koala|koala|🐨|I am a koala. I want to sleep.
lizard|kadal|🦎|I am a lizard. I like the sun.
hedgehog|landak mini|🦔|I am a hedgehog. Do not hug me!
shark|hiu|🦈|I am a shark. I brush my teeth.
unicorn|kuda bertanduk|🦄|I am a unicorn. Believe in magic!
dinosaur|dinosaurus|🦖|I am a dinosaur. I have small hands.
dragon|naga|🐉|I am a dragon. I like hot noodles.
sloth|kukang|🦥|I am a sloth. Wait for me!
seal|anjing laut|🦭|I am a seal. Clap your hands!
bee|lebah|🐝|I am a bee. I make honey.`);
export const HIAS = k(`palm tree|pohon palem|🌴|5
flower|bunga|🌺|5
mushroom|jamur|🍄|8
tent|tenda|⛺|15
boat|perahu|⛵|15
fountain|air mancur|⛲|20
train|kereta|🚂|25
rainbow|pelangi|🌈|30
house|rumah|🏡|35
carousel|komidi putar|🎠|45
ferris wheel|bianglala|🎡|60
castle|istana|🏰|80`);
// stories: page = [scene, english, indonesian, things [picture, x%, y%, size%, flip]]; K is Kancil, B a crocodile
export const CERITA = [
  { id: 'telur', n: 'Where Is My Egg?', id_: 'Di mana telurku?', j: 'benih', sampul: '🥚', h: [
    ['desa', 'This is Hen.', 'Ini Ibu Ayam.', [['🐔', 50, 74, 38]]],
    ['desa', 'Hen has an egg.', 'Ibu Ayam punya sebutir telur.', [['🐔', 34, 74, 36], ['🥚', 68, 80, 18]]],
    ['desa', 'Oh no! Where is the egg?', 'Aduh! Di mana telurnya?', [['🐔', 50, 74, 38], ['❓', 74, 46, 16]]],
    ['desa', 'Is it under the hat? No!', 'Di bawah topi? Bukan!', [['🐔', 26, 76, 32], ['🎩', 68, 78, 28]]],
    ['sungai', 'Is it in the water? No!', 'Di dalam air? Bukan!', [['🐔', 24, 52, 28], ['🐟', 64, 82, 22]]],
    ['hutan', 'Look! The egg can walk!', 'Lihat! Telurnya bisa berjalan!', [['🐔', 26, 78, 32], ['🐣', 70, 80, 24]]],
    ['desa', 'Hello, baby bird!', 'Halo, anak burung!', [['🐔', 34, 74, 36], ['🐥', 70, 80, 22], ['❤️', 54, 44, 13]]]] },
  { id: 'buaya', n: 'Kancil and the Crocodiles', id_: 'Kancil dan buaya', j: 'tunas', sampul: 'K', h: [
    ['sungai', 'Kancil is hungry. He sees mangoes across the river.', 'Kancil lapar. Dia melihat mangga di seberang sungai.', [['K', 26, 50, 30], ['🥭', 78, 32, 13], ['🥭', 88, 36, 13]]],
    ['sungai', 'But the river is full of crocodiles!', 'Tetapi sungainya penuh buaya!', [['K', 22, 48, 26], ['B', 56, 74, 38], ['B', 70, 92, 38]]],
    ['sungai', '"Hello, crocodiles!" says Kancil. "The king wants to count you."', '"Halo, para buaya!" kata Kancil. "Raja ingin menghitung kalian."', [['K', 22, 48, 28], ['B', 62, 80, 42], ['👑', 40, 26, 14]]],
    ['sungai', 'The crocodiles make a line.', 'Buaya-buaya itu berbaris.', [['B', 20, 74, 34], ['B', 50, 78, 34], ['B', 80, 74, 34]]],
    ['sungai', 'One, two, three! Kancil jumps on their backs.', 'Satu, dua, tiga! Kancil melompat di punggung mereka.', [['B', 20, 78, 34], ['B', 50, 82, 34], ['B', 80, 78, 34], ['K', 50, 58, 26]]],
    ['sungai', 'Kancil is across the river. "Thank you, my friends!"', 'Kancil sampai di seberang. "Terima kasih, teman-teman!"', [['K', 76, 48, 28], ['B', 34, 80, 40]]],
    ['hutan', 'Kancil says sorry, and he shares the mangoes.', 'Kancil minta maaf, lalu berbagi mangga.', [['K', 26, 74, 30], ['B', 70, 84, 42], ['🥭', 46, 86, 12], ['🥭', 56, 88, 12]]]] },
  { id: 'layang', n: 'The Red Kite', id_: 'Layang-layang merah', j: 'pohon', sampul: '🪁', h: [
    ['desa', 'Sari has a new red kite.', 'Sari punya layang-layang merah baru.', [['👧🏽', 34, 74, 30], ['🪁', 68, 44, 26]]],
    ['desa', 'The wind is strong today. The kite flies very high.', 'Angin kencang hari ini. Layang-layangnya terbang tinggi sekali.', [['👧🏽', 28, 78, 26], ['🪁', 66, 24, 20], ['🌬️', 88, 30, 18]]],
    ['hutan', 'Oh no! The kite is in a tall tree.', 'Aduh! Layang-layangnya tersangkut di pohon tinggi.', [['👧🏽', 24, 80, 24], ['🌳', 64, 60, 62], ['🪁', 66, 32, 15]]],
    ['hutan', 'Sari is sad. She cannot climb the tree.', 'Sari sedih. Dia tidak bisa memanjat pohon itu.', [['👧🏽', 40, 76, 32], ['😢', 64, 48, 16]]],
    ['hutan', '"Do not worry," says a monkey. "I can help you."', '"Jangan khawatir," kata seekor monyet. "Aku bisa membantumu."', [['👧🏽', 28, 78, 28], ['🐒', 68, 74, 34]]],
    ['hutan', 'The monkey climbs fast and brings the kite down.', 'Monyet itu memanjat dengan cepat dan membawa turun layang-layangnya.', [['🌳', 60, 60, 60], ['🐒', 48, 46, 20], ['🪁', 34, 36, 15]]],
    ['desa', 'Sari gives him a banana. Now they fly the kite together.', 'Sari memberinya pisang. Sekarang mereka bermain layang-layang bersama.', [['👧🏽', 26, 78, 26], ['🐒', 54, 78, 26], ['🍌', 70, 84, 12], ['🪁', 72, 28, 20]]]] }];
// what is said in Indonesian, so that children who cannot read can play alone
export const UCAP = {
  halo: 'Halo! Aku Kancil. Ayo belajar bahasa Inggris!', dengar: 'Dengarkan, lalu ketuk gambarnya!', kenal: 'Kata baru! Dengarkan, lalu tirukan.', tirukan: 'Sekarang giliranmu!', balon: 'Pecahkan balon yang aku sebut!', suap: 'Buaya lapar! Beri makanan yang dia minta.', kartu: 'Buka kartunya. Cari yang sama!', jejak: 'Ikuti garisnya dengan jarimu.', awal: 'Gambar mana yang dimulai dengan huruf ini?', hurufmana: 'Dengarkan, lalu ketuk hurufnya!', eja: 'Susun hurufnya menjadi kata.', susun: 'Dengarkan, lalu susun kalimatnya.', isi: 'Pilih kata yang tepat.', baca: 'Baca katanya, lalu pilih gambarnya.', arti: 'Pilih gambar yang cocok dengan kalimatnya.', lagi: 'Coba lagi, ya!', telur: 'Hebat! Kamu dapat telur. Ketuk telurnya!', pulau: 'Ini pulaumu! Ketuk hewannya.', besar: 'Awas, buaya besar! Jawab semuanya, ya!', istirahat: 'Kancil mengantuk. Kita istirahat dulu, yuk!', selesai: 'Pelajaran selesai. Kamu hebat!', kado: 'Ada hadiah untukmu hari ini!', rahasia: 'Kancil punya rahasia. Baca, yuk!', cerita: 'Ayo dengarkan cerita!', siapa: 'Siapa yang mau belajar?', pilihgambar: 'Pilih gambarmu.' };
export const PUJI = ['Great job!', 'Well done!', 'Awesome!', 'Yes!', 'You did it!', 'Perfect!', 'Super!', 'Good listening!'], AYO = ['Try again!', 'Almost!', 'Listen again.'];
export const unit = id => UNIT.find(u => u.id === id), bersih = s => s.replace(/[[\]]/g, '');
export const kata = u => u.w || (u.huruf || []).map(h => h.slice(1));
// [english, choices...(1 or 2), indonesian, picture] -> object
export const kalimat = u => (u.s || []).map(r => { const en = bersih(r[0]), m = r[0].match(/\[(.+?)\]/); return { en, benar: m[1], celah: r[0].replace(/\[.+?\]/, '___'), salah: r.slice(1, -2), id: r.at(-2), g: r.at(-1) }; });
export const makanan = UNIT.filter(u => u.makan).flatMap(u => u.w);
const an = w => /^[aeiou]/.test(w) ? 'an ' : 'a ', TAK = ['rice', 'bread', 'milk', 'water', 'cake', 'noodles', 'grapes'];
export const minta = w => `I want ${TAK.includes(w) ? 'some ' : an(w)}${w}, please.`;
export const HITUNG = ['banana', 'apple', 'mango', 'coconut', 'egg'], banyak = (w, n) => `${['', 'One', 'Two', 'Three', 'Four'][n]} ${w}${n > 1 ? (w === 'mango' ? 'es' : 's') : ''}, please.`;
export const ucapHuruf = h => h[0] === 'x' ? 'X. Fox ends with X.' : `${h[0].toUpperCase()}. ${h[0].toUpperCase()} is for ${h[1]}.`;
