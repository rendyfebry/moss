// What the app teaches. Three levels; each unit has words [english, indonesian, picture] and, for SD, sentences.
// Pictures: an emoji (drawn from the picture atlas), 'w:#hex' a paint splash, 'n:3' a number, 'in:x' 'on:x' 'under:x' x and a box, 'big:x' 'small:x', '3:x' three of x.
// Sentences: [english with [key], other choices split by |, indonesian, picture].
const k = s => s.trim().split('\n').map(l => l.split('|').map(x => x.trim()));
export const JENJANG = [
  { id: 'benih', s: 0, u: '3–4', en: 'Listening and first words. No reading needed.' },
  { id: 'tunas', s: 0, u: '4–6', en: 'Letters, sounds and more words.' },
  { id: 'pohon', s: 1, u: '7–12', en: 'Reading, spelling and sentences.' },
  { id: 'smp', s: 2, u: '13+', en: 'Grammar, real texts and conversations.' }];
export const UNIT = [
  { id: 'hewan', e: 'Animals at home', j: 'benih', n: 'Hewan di rumah', w: k(`cat|kucing|🐈
dog|anjing|🐕
fish|ikan|🐟
bird|burung|🐦
chicken|ayam|🐔
duck|bebek|🦆
goat|kambing|🐐
cow|sapi|🐄`) },
  { id: 'warna', e: 'Colors', j: 'benih', n: 'Warna', w: k(`red|merah|w:#e5383b
blue|biru|w:#2176d2
yellow|kuning|w:#ffd000
green|hijau|w:#2fa84f
orange|jingga|w:#ff8a1f
pink|merah muda|w:#ff7fb0
black|hitam|w:#26242b
white|putih|w:#ffffff`) },
  { id: 'buah', e: 'Fruit', j: 'benih', n: 'Buah segar', makan: 1, w: k(`banana|pisang|🍌
apple|apel|🍎
mango|mangga|🥭
grapes|anggur|🍇
watermelon|semangka|🍉
pineapple|nanas|🍍
coconut|kelapa|🥥
strawberry|stroberi|🍓`) },
  { id: 'keluarga', e: 'My family', j: 'benih', n: 'Keluargaku', w: k(`mom|ibu|p:mom
dad|ayah|p:dad
baby|bayi|p:baby
grandma|nenek|p:grandma
grandpa|kakek|p:grandpa
brother|saudara laki-laki|p:brother
sister|saudara perempuan|p:sister
family|keluarga|fam`) },
  { id: 'angka', e: 'One to ten', j: 'benih', n: 'Satu sampai sepuluh', w: k(`one|satu|n:1
two|dua|n:2
three|tiga|n:3
four|empat|n:4
five|lima|n:5
six|enam|n:6
seven|tujuh|n:7
eight|delapan|n:8
nine|sembilan|n:9
ten|sepuluh|n:10`) },
  { id: 'tubuh', e: 'My body', j: 'benih', n: 'Tubuhku', w: k(`eye|mata|👁️
ear|telinga|👂🏽
nose|hidung|👃🏽
mouth|mulut|👄
hand|tangan|✋🏽
foot|telapak kaki|🦶🏽
leg|kaki|🦵🏽
tooth|gigi|🦷`) },
  { id: 'mainan', e: 'Let’s play', j: 'benih', n: 'Ayo main', w: k(`ball|bola|⚽
doll|boneka|🪆
kite|layang-layang|🪁
teddy bear|boneka beruang|🧸
car|mobil|🚗
bike|sepeda|🚲
balloon|balon|🎈
drum|drum|🥁`) },
  { id: 'makan', e: 'I’m hungry', j: 'benih', n: 'Aku lapar', makan: 1, w: k(`rice|nasi|🍚
egg|telur|🥚
bread|roti|🍞
milk|susu|🥛
water|air|💧
cake|kue|🍰
ice cream|es krim|🍦
noodles|mi|🍜`) },

  { id: 'huruf1', e: 'Letters S A T P I N', j: 'tunas', n: 'Huruf S A T P I N', huruf: k(`s|sun|matahari|☀️
a|apple|apel|🍎
t|tiger|harimau|🐅
p|pineapple|nanas|🍍
i|insect|serangga|🐞
n|nose|hidung|👃🏽`), eja: ['ant', 'sun', 'pin'] },
  { id: 'hutan', e: 'In the jungle', j: 'tunas', n: 'Teman di hutan', w: k(`elephant|gajah|🐘
tiger|harimau|🐅
monkey|monyet|🐒
snake|ular|🐍
crocodile|buaya|🐊
turtle|kura-kura|🐢
butterfly|kupu-kupu|🦋
frog|katak|🐸`) },
  { id: 'huruf2', e: 'Letters C E H R M D', j: 'tunas', n: 'Huruf C E H R M D', huruf: k(`c|cat|kucing|🐈
e|egg|telur|🥚
h|hat|topi|🎩
r|rabbit|kelinci|🐇
m|moon|bulan|🌙
d|dog|anjing|🐕`), eja: ['cat', 'hat', 'egg'] },
  { id: 'kendaraan', e: 'Vroom, vroom', j: 'tunas', n: 'Brum brum', w: k(`bus|bus|🚌
train|kereta|🚆
plane|pesawat|✈️
ship|kapal|🚢
motorcycle|sepeda motor|🏍️
truck|truk|🚚
helicopter|helikopter|🚁
rocket|roket|🚀`) },
  { id: 'huruf3', e: 'Letters G O U L F B', j: 'tunas', n: 'Huruf G O U L F B', huruf: k(`g|goat|kambing|🐐
o|octopus|gurita|🐙
u|umbrella|payung|☂️
l|lion|singa|🦁
f|fish|ikan|🐟
b|ball|bola|⚽`), eja: ['dog', 'bus', 'bed'] },
  { id: 'cuaca', e: 'Look up', j: 'tunas', n: 'Lihat ke langit', w: k(`sun|matahari|☀️
rain|hujan|🌧️
cloud|awan|☁️
rainbow|pelangi|🌈
star|bintang|⭐
moon|bulan|🌙
wind|angin|🌬️
snow|salju|❄️`) },
  { id: 'huruf4', e: 'Letters J K W V', j: 'tunas', n: 'Huruf J K W V', huruf: k(`j|juice|jus|🧃
k|key|kunci|🔑
w|watch|jam tangan|⌚
v|violin|biola|🎻`), eja: ['key', 'cow', 'pen'] },
  { id: 'baju', e: 'What to wear', j: 'tunas', n: 'Pakai baju apa?', w: k(`shirt|kaus|👕
dress|gaun|👗
shoes|sepatu|👟
cap|topi|🧢
socks|kaus kaki|🧦
jacket|jaket|🧥
pants|celana|👖
glasses|kacamata|👓`) },
  { id: 'huruf5', e: 'Letters Y Z Q X', j: 'tunas', n: 'Huruf Y Z Q X', huruf: k(`y|yo-yo|yo-yo|🪀
z|zebra|zebra|🦓
q|queen|ratu|p:queen
x|fox|rubah|🦊`), eja: ['fox', 'box', 'bee'] },
  { id: 'gerak', e: 'Move!', j: 'tunas', n: 'Bergerak!', w: k(`run|berlari|p:run
walk|berjalan|p:walk
swim|berenang|p:swim
sleep|tidur|p:sleep
dance|menari|p:dance
climb|memanjat|p:climb
write|menulis|p:write
sing|bernyanyi|p:sing`) },
  { id: 'rasa', e: 'How I feel', j: 'tunas', n: 'Perasaanku', w: k(`happy|senang|p:happy
sad|sedih|p:sad
angry|marah|p:angry
sleepy|mengantuk|p:sleepy
scared|takut|p:scared
surprised|kaget|p:surprised
sick|sakit|p:sick
hungry|lapar|p:hungry`) },

  { id: 'salam', e: 'Hello, friend', j: 'pohon', n: 'Halo, teman', rahasia: ['Menyapa itu gampang', 'Orang Inggris bertanya <b>How are you?</b> saat bertemu. Jawab saja: <b>I am fine, thank you.</b>', 'Saying hello', 'When you meet a friend, ask <b>How are you?</b> The answer is <b>I am fine, thank you.</b>'], s: k(`Good [morning], mom!|night|sorry|Selamat pagi, Bu!|🌅
Good [night], Dad.|morning|hello|Selamat tidur, Ayah.|🌙
How [are] you?|is|am|Apa kabar?|c:aku-dadah
I am [fine], thank you.|morning|name|Aku baik, terima kasih.|p:happy
What is your [name]?|night|fine|Siapa namamu?|c:aku-pikir
My [name] is Juno.|you|are|Namaku Juno.|c:juno
Nice to [meet] you.|name|are|Senang bertemu kamu.|c:moss-dadah
[Please] help me.|Goodbye|Morning|Tolong bantu aku.|c:aku-sedih
I am [sorry].|please|you|Maaf, ya.|p:sad
[Goodbye]! See you tomorrow.|Hello|Please|Dadah! Sampai besok.|c:aku-dadah`) },
  { id: 'sekolah', e: 'At school', j: 'pohon', n: 'Di sekolah', w: k(`book|buku|📕
pencil|pensil|✏️
pen|pulpen|🖊️
ruler|penggaris|📏
scissors|gunting|✂️
school|sekolah|🏫
teacher|guru|p:teacher
computer|komputer|💻`), rahasia: ['a atau an?', '<b>a</b> dan <b>an</b> artinya "sebuah". Kalau kata berikutnya berawalan bunyi <b>a, i, u, e, o</b>, pakai <b>an</b>: <b>an</b> apple. Selain itu <b>a</b>: <b>a</b> book.', 'a or an?', 'Use <b>an</b> before the sounds <b>a, e, i, o, u</b>: <b>an</b> apple. Use <b>a</b> before other sounds: <b>a</b> book.'], s: k(`This is [a] book.|an|Ini sebuah buku.|📕
This is [an] apple.|a|Ini sebuah apel.|🍎
I have [a] pencil.|an|Aku punya sebuah pensil.|✏️
She is [a] teacher.|an|Dia seorang guru.|p:teacher
I see [an] elephant.|a|Aku melihat seekor gajah.|🐘
He has [an] umbrella.|a|Dia punya sebuah payung.|☂️
This is [an] egg.|a|Ini sebutir telur.|🥚
That is [a] school.|an|Itu sebuah sekolah.|🏫`) },
  { id: 'jamak', e: 'One, two, many', j: 'pohon', n: 'Satu, dua, banyak', rahasia: ['Banyak? Tambah s!', 'Dalam bahasa Indonesia kita bilang "dua kucing". Dalam bahasa Inggris, kalau lebih dari satu, ujungnya ditambah <b>s</b>: one cat, two cat<b>s</b>.', 'Many? Add s!', 'One cat, two cat<b>s</b>. One ball, five ball<b>s</b>. A few words stay the same: one fish, two <b>fish</b>.'], s: k(`I see two [cats].|cat|Aku melihat dua kucing.|2:🐈
There is one [duck].|ducks|Ada satu bebek.|🦆
She has three [apples].|apple|Dia punya tiga apel.|3:🍎
I have one [ball].|balls|Aku punya satu bola.|⚽
Look at the four [stars]!|star|Lihat empat bintang itu!|4:⭐
We have two [hands].|hand|Kita punya dua tangan.|2:✋🏽
There are three [fish].|fishes|Ada tiga ikan.|3:🐟
He has five [books].|book|Dia punya lima buku.|5:📕
I want one [banana].|bananas|Aku mau satu pisang.|🍌`) },
  { id: 'sifat', e: 'Big red car', j: 'pohon', n: 'Mobil merah besar', w: k(`big|besar|big:🐘
small|kecil|small:🐘
hot|panas|🔥
cold|dingin|🧊
fast|cepat|🐆
slow|lambat|🐌
new|baru|🎁
old|tua|p:grandpa`), rahasia: ['Dibalik, yuk!', 'Kita bilang <b>mobil merah</b>. Bahasa Inggris membaliknya: <b>red car</b>. Sifat dan warna selalu di depan bendanya.', 'What comes first?', 'The color or size comes <b>before</b> the thing: a <b>red</b> car, a <b>big</b> elephant.'], s: k(`I have a red [car].|red|Aku punya mobil merah.|🚗
That is a [big] elephant.|elephant|Itu gajah besar.|🐘
She has a [new] bag.|bag|Dia punya tas baru.|🎒
I see a [small] ant.|ant|Aku melihat semut kecil.|🐜
We eat [hot] noodles.|noodles|Kami makan mi panas.|🍜
He drinks [cold] milk.|milk|Dia minum susu dingin.|🥛
The turtle is [slow].|fast|Kura-kura itu lambat.|🐢
It is a yellow [banana].|yellow|Itu pisang kuning.|🍌`) },
  { id: 'tobe', e: 'I am, you are', j: 'pohon', n: 'I am, you are, she is', rahasia: ['Tiga sahabat: am, is, are', 'Kita bilang "Aku lapar". Bahasa Inggris butuh penghubung: I <b>am</b> hungry. <b>I am</b>, <b>you/we/they are</b>, <b>he/she/it is</b>.', 'Three best friends', 'I <b>am</b>. You, we and they <b>are</b>. He, she and it <b>is</b>.'], s: k(`I [am] hungry.|is|are|Aku lapar.|p:hungry
She [is] happy.|am|are|Dia senang.|p:happy
They [are] sad.|is|am|Mereka sedih.|2:p:sad
You [are] my friend.|is|am|Kamu temanku.|c:moss-dadah
He [is] sick.|are|am|Dia sakit.|p:sick
We [are] sleepy.|is|am|Kami mengantuk.|2:p:sleepy
It [is] a rabbit.|are|am|Itu seekor kelinci.|🐇
The cat [is] small.|are|am|Kucing itu kecil.|🐈
I [am] a student.|is|are|Aku seorang murid.|p:girl`) },
  { id: 'rumah', e: 'Where is my cat?', j: 'pohon', n: 'Di mana kucingku?', w: k(`house|rumah|🏠
bed|tempat tidur|🛏️
door|pintu|🚪
window|jendela|🪟
chair|kursi|🪑
clock|jam|⏰
key|kunci|🔑
box|kotak|📦`), rahasia: ['in, on, under', '<b>in</b> = di dalam, <b>on</b> = di atas, <b>under</b> = di bawah. The cat is <b>in</b> the box: kucingnya di dalam kotak.', 'in, on, under', 'Is the cat inside? <b>in</b>. On top? <b>on</b>. Below? <b>under</b>.'], s: k(`The cat is [in] the box.|on|under|Kucing itu di dalam kotak.|in:🐈
The cat is [on] the box.|in|under|Kucing itu di atas kotak.|on:🐈
The cat is [under] the box.|in|on|Kucing itu di bawah kotak.|under:🐈
The ball is [in] the box.|on|under|Bola itu di dalam kotak.|in:⚽
The book is [on] the box.|in|under|Buku itu di atas kotak.|on:📕
The key is [under] the box.|in|on|Kunci itu di bawah kotak.|under:🔑
The duck is [on] the box.|in|under|Bebek itu di atas kotak.|on:🦆
Where [is] my key?|are|am|Di mana kunciku?|🔑`) },
  { id: 'sedang', e: 'What are they doing?', j: 'pohon', n: 'Sedang apa?', rahasia: ['Sedang = is + ing', 'Kalau sedang terjadi sekarang, pakai <b>am/is/are</b> dan tambah <b>ing</b>: He <b>is</b> run<b>ning</b>. Dia sedang berlari.', 'Happening now', 'For something happening now, use <b>am, is, are</b> and add <b>ing</b>: He <b>is</b> run<b>ning</b>.'], s: k(`He is [running].|run|Dia sedang berlari.|p:run
She is [dancing].|dance|Dia sedang menari.|p:dance
I am [swimming].|swim|Aku sedang berenang.|p:swim
The baby is [sleeping].|sleep|Bayi itu sedang tidur.|p:baby
They are [singing].|sing|Mereka sedang bernyanyi.|p:sing
He [is] climbing.|am|are|Dia sedang memanjat.|p:climb
We are [playing].|play|Kami sedang bermain.|⚽
Dad is [cooking].|cook|Ayah sedang memasak.|p:chef
It is [raining].|rain|Sedang hujan.|🌧️`) },
  { id: 'suka', e: 'Things I like', j: 'pohon', n: 'Aku suka, aku punya', rahasia: ['like, have, dan has', '<b>I like</b> = aku suka. <b>I do not like</b> = aku tidak suka. Untuk punya: <b>I have</b>, tetapi <b>he/she has</b>.', 'like, have and has', 'I <b>like</b> cake. I <b>do not like</b> rain. I <b>have</b> a dog, but she <b>has</b> a cat.'], s: k(`I [like] mangoes.|has|is|Aku suka mangga.|🥭
I do [not] like snakes.|no|is|Aku tidak suka ular.|🐍
She [has] a kite.|have|am|Dia punya layang-layang.|🪁
We [have] a dog.|has|is|Kami punya seekor anjing.|🐕
Do you [like] ice cream?|has|are|Apakah kamu suka es krim?|🍦
He [has] a bike.|have|are|Dia punya sepeda.|🚲
They [like] music.|has|is|Mereka suka musik.|🎵
I [have] two sisters.|has|am|Aku punya dua saudara perempuan.|2:p:sister
I like [rice] and eggs.|like|has|Aku suka nasi dan telur.|🍚`) },
  { id: 'kerja', e: 'When I grow up', j: 'pohon', n: 'Kalau sudah besar', w: k(`doctor|dokter|p:doctor
farmer|petani|p:farmer
police officer|polisi|p:police officer
firefighter|pemadam kebakaran|p:firefighter
chef|koki|p:chef
pilot|pilot|p:pilot
singer|penyanyi|p:singer
painter|pelukis|p:painter`), rahasia: ['Mau jadi apa?', '<b>I want to be a doctor.</b> = Aku mau jadi dokter. Jangan lupa <b>a</b> sebelum nama pekerjaan!', 'What will you be?', 'Say <b>I want to be a doctor.</b> Do not forget the little word <b>a</b>!'], s: k(`I want to [be] a doctor.|is|am|Aku mau jadi dokter.|p:doctor
She is [a] pilot.|an|are|Dia seorang pilot.|p:pilot
He wants to be a [chef].|cook|cooking|Dia mau jadi koki.|p:chef
A [farmer] grows rice.|pilot|painter|Petani menanam padi.|p:farmer
A doctor [helps] people.|help|helping|Dokter menolong orang.|p:doctor
My dad is a [firefighter].|fire|fighting|Ayahku pemadam kebakaran.|p:firefighter
The singer [sings] a song.|sing|singing|Penyanyi itu menyanyikan lagu.|p:singer
What do you want to [be]?|is|are|Kamu mau jadi apa?|c:aku-pikir`) },
  { id: 'harian', e: 'Every day', j: 'pohon', n: 'Setiap hari', rahasia: ['Huruf s yang suka hilang', 'Untuk kebiasaan: I <b>eat</b>, you <b>eat</b>, they <b>eat</b>. Tetapi he/she/it mendapat <b>s</b>: She <b>eats</b>. Kecil, tapi penting!', 'The little s', 'I eat, you eat, they eat. But he, she and it get an <b>s</b>: She eat<b>s</b>.'], s: k(`I [wake] up at six.|wakes|waking|Aku bangun jam enam.|⏰
She [eats] rice every day.|eat|eating|Dia makan nasi setiap hari.|🍚
He [drinks] milk every morning.|drink|drinking|Dia minum susu setiap pagi.|🥛
We [go] to school by bus.|goes|going|Kami ke sekolah naik bus.|🚌
My cat [sleeps] on my bed.|sleep|sleeping|Kucingku tidur di kasurku.|🛏️
They [play] ball every Sunday.|plays|playing|Mereka main bola tiap Minggu.|⚽
Mom [reads] a book at night.|read|reading|Ibu membaca buku pada malam hari.|📖
I [brush] my teeth.|brushes|brushing|Aku menggosok gigi.|🪥
The sun [rises] in the east.|rise|rising|Matahari terbit di timur.|🌅`) },
  { id: 'kemarin', e: 'Yesterday', j: 'pohon', n: 'Kemarin seru!', rahasia: ['Kata kerja yang berubah', 'Kalau sudah lewat, kata kerjanya berubah. Banyak yang ditambah <b>ed</b>: play, play<b>ed</b>. Ada juga yang jahil: go jadi <b>went</b>, eat jadi <b>ate</b>, see jadi <b>saw</b>.', 'Verbs that change', 'Yesterday, play becomes play<b>ed</b>. Some are tricky: go is <b>went</b>, eat is <b>ate</b>, see is <b>saw</b>.'], s: k(`I [went] to the beach yesterday.|go|goes|Kemarin aku pergi ke pantai.|🏖️
We [played] in the sand.|play|plays|Kami bermain pasir.|🏖️
She [saw] a dolphin.|see|sees|Dia melihat lumba-lumba.|🐬
He [ate] three bananas.|eat|eats|Dia makan tiga pisang.|3:🍌
It [was] very hot.|is|be|Cuacanya panas sekali.|☀️
They [were] happy.|was|are|Mereka senang.|2:p:happy
Dad [cooked] fish for dinner.|cook|cooks|Ayah memasak ikan untuk makan malam.|🐟
I [slept] at nine.|sleep|sleeps|Aku tidur jam sembilan.|p:sleep`) },
  { id: 'tanya', e: 'Curious questions', j: 'pohon', n: 'Anak penasaran', rahasia: ['Kata tanya', '<b>What</b> = apa, <b>Who</b> = siapa, <b>Where</b> = di mana, <b>When</b> = kapan, <b>Why</b> = mengapa, <b>How many</b> = berapa banyak.', 'Question words', '<b>What</b> for things, <b>who</b> for people, <b>where</b> for places, <b>when</b> for time, <b>why</b> for reasons.'], s: k(`[What] is this?|Who|When|Apa ini?|🎁
[Who] is she?|What|Where|Siapa dia?|p:girl
[Where] is the bus?|Who|When|Di mana busnya?|🚌
[When] is your birthday?|Where|Who|Kapan ulang tahunmu?|🎂
[Why] are you sad?|Who|Where|Mengapa kamu sedih?|p:sad
How [many] cats do you have?|much|old|Berapa banyak kucingmu?|3:🐈
How [old] are you?|many|much|Berapa umurmu?|🎂
What [color] is the car?|who|many|Apa warna mobil itu?|🚗
Can you [swim]?|swimming|swims|Bisakah kamu berenang?|p:swim`) }];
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
export const HIAS = k(`palm tree|pohon palem|🌴|5|I am a palm tree. I love the sun!
flower|bunga|🌺|5|I am a flower. I smell so nice!
mushroom|jamur|🍄|8|I am a mushroom. I like the rain!
tent|tenda|⛺|15|I am a tent. Come in and sleep!
boat|perahu|⛵|15|I am a boat. Let’s sail!
fountain|air mancur|⛲|20|I am a fountain. Splash, splash!
train|kereta|🚂|25|I am a train. Choo, choo!
rainbow|pelangi|🌈|30|I am a rainbow. Look at my colors!
house|rumah|🏡|35|I am a house. Welcome home!
carousel|komidi putar|🎠|45|I am a carousel. Round and round we go!
ferris wheel|bianglala|🎡|60|I am a Ferris wheel. I go up very high!
castle|istana|🏰|80|I am a castle. A king lives here!`);
export const TAMANKU = 'Hello! Welcome to my park.';
// stories: page = [scene, english, indonesian, things [picture, x%, y%, width%]]
export const CERITA = [
  { id: 'telur', j: 'benih', n: 'Where Is My Egg?', w: '#f0b429', h: [
    ['kebun', 'This is Hen.', 'Ini Ibu Ayam.', [['🐔', 50, 68, 36]]],
    ['kebun', 'Hen has an egg.', 'Ibu Ayam punya sebutir telur.', [['🐔', 36, 68, 34], ['🥚', 68, 78, 15]]],
    ['kebun', 'Oh no! Where is the egg?', 'Aduh! Di mana telurnya?', [['🐔', 50, 68, 36], ['❓', 75, 42, 14]]],
    ['kebun', 'Is it under the hat? No!', 'Di bawah topi? Bukan!', [['🐔', 28, 70, 30], ['🎩', 68, 74, 26]]],
    ['kolam', 'Is it in the water? No!', 'Di dalam air? Bukan!', [['🐔', 22, 48, 25], ['🐟', 62, 76, 20]]],
    ['hutan', 'Look! The egg can walk!', 'Lihat! Telurnya bisa berjalan!', [['🐔', 28, 70, 30], ['🐣', 69, 76, 21]]],
    ['kebun', 'Hello, baby bird!', 'Halo, anak burung!', [['🐔', 36, 68, 34], ['🐥', 69, 76, 19], ['❤️', 55, 38, 11]]]] },
  { id: 'malam', j: 'benih', n: 'Good Night, Moss', w: '#3d4f9f', h: [
    ['malam', 'It is night. The moon is up.', 'Hari sudah malam. Bulan sudah terbit.', [['c:moss', 34, 62, 36]]],
    ['malam', 'Good night, Pip.', 'Selamat tidur, Pip.', [['c:moss-dadah', 30, 62, 36], ['c:pip', 68, 74, 20]]],
    ['malam', 'Good night, frog.', 'Selamat tidur, katak.', [['c:moss-dadah', 30, 62, 36], ['🐸', 68, 76, 19]]],
    ['malam', 'Good night, little star.', 'Selamat tidur, bintang kecil.', [['c:moss-sorak', 32, 62, 36], ['⭐', 68, 32, 13]]],
    ['kamar', 'Oh no! Moss cannot sleep. Where is his teddy bear?', 'Aduh! Moss tidak bisa tidur. Di mana boneka beruangnya?', [['c:moss-bingung', 48, 58, 38]]],
    ['kamar', 'Here it is! Thank you, Pip.', 'Ini dia! Terima kasih, Pip.', [['c:moss-sorak', 34, 58, 38], ['🧸', 62, 74, 17], ['c:pip-terbang', 80, 66, 17]]],
    ['kamar', 'Good night, Moss. Sleep well.', 'Selamat tidur, Moss. Tidur yang nyenyak.', [['c:moss-tidur', 46, 58, 40], ['🧸', 71, 76, 15]]]] },
  { id: 'apel', j: 'tunas', n: 'Moss Is Hungry', w: '#4f9a6b', h: [
    ['kebun', 'Moss is hungry. He sees a big red apple.', 'Moss lapar. Dia melihat apel merah besar.', [['c:moss', 32, 58, 38], ['x:pohon', 74, 48, 50], ['🍎', 74, 34, 10]]],
    ['kebun', 'But the apple is high in the tree.', 'Tetapi apelnya tinggi di atas pohon.', [['c:moss-bingung', 26, 60, 34], ['x:pohon', 70, 44, 58], ['🍎', 70, 27, 11]]],
    ['kebun', 'Moss jumps and jumps. It is too high!', 'Moss melompat dan melompat. Terlalu tinggi!', [['x:pohon', 74, 44, 58], ['🍎', 74, 27, 11], ['c:moss-sorak', 32, 46, 34]]],
    ['kebun', '"Can I help?" says little Pip.', '"Boleh aku bantu?" kata Pip kecil.', [['c:moss-bingung', 32, 58, 38], ['c:pip-nyanyi', 70, 72, 22]]],
    ['kebun', 'Pip flies up, up, up!', 'Pip terbang naik, naik, naik!', [['x:pohon', 70, 44, 58], ['🍎', 70, 27, 11], ['c:pip-terbang', 48, 24, 18], ['c:moss', 22, 66, 28]]],
    ['kebun', 'The apple falls down. Hooray!', 'Apelnya jatuh. Hore!', [['c:moss-sorak', 30, 58, 38], ['🍎', 64, 80, 12], ['c:pip-terbang', 74, 42, 20]]],
    ['kebun', 'Now they eat together. Small friends are big helpers!', 'Sekarang mereka makan bersama. Teman kecil bisa sangat menolong!', [['c:moss-kunyah', 34, 58, 38], ['🍎', 58, 78, 12], ['c:pip-nyanyi', 76, 72, 22]]]] },
  { id: 'layang', j: 'pohon', n: 'The Red Kite', w: '#3a9fc7', h: [
    ['kebun', 'Juno has a new red kite.', 'Juno punya layang-layang merah baru.', [['c:juno-sorak', 34, 62, 26], ['x:layang', 67, 42, 24]]],
    ['kebun', 'The wind is strong today. The kite flies very high.', 'Angin kencang hari ini. Layang-layangnya terbang tinggi sekali.', [['c:juno-dadah', 28, 66, 23], ['x:layang', 66, 22, 18]]],
    ['hutan', 'Oh no! The kite is in a tall tree.', 'Aduh! Layang-layangnya tersangkut di pohon tinggi.', [['x:pohon', 66, 42, 60], ['x:layang', 66, 24, 14], ['c:juno-sedih', 26, 68, 21]]],
    ['hutan', 'Juno is sad. She cannot climb the tree.', 'Juno sedih. Dia tidak bisa memanjat pohon itu.', [['c:juno-sedih', 48, 62, 28]]],
    ['hutan', '"Do not worry," says Moss. "I am very tall."', '"Jangan khawatir," kata Moss. "Aku tinggi sekali."', [['c:juno', 26, 68, 22], ['c:moss-dadah', 64, 56, 42]]],
    ['hutan', 'Moss takes the kite down. It is easy for him.', 'Moss menurunkan layang-layangnya. Mudah sekali baginya.', [['x:pohon', 72, 42, 60], ['c:moss-sorak', 44, 56, 40], ['x:layang', 60, 30, 15]]],
    ['kebun', 'Thank you, Moss! Now they fly the kite together.', 'Terima kasih, Moss! Sekarang mereka bermain layang-layang bersama.', [['c:juno-sorak', 24, 68, 22], ['c:moss-sorak', 52, 60, 36], ['x:layang', 80, 22, 18]]]] },
  { id: 'kotak', j: 'benih', n: 'What Is in the Box?', w: '#e88f3f', h: [
    ['kamar', 'Look! A big box.', 'Lihat! Kotak besar.', [['c:aku-omong', 26, 64, 22], ['x:tutup', 66, 72, 40]]],
    ['kamar', 'What is in the box?', 'Apa isi kotaknya?', [['c:aku-pikir', 26, 64, 22], ['x:tutup', 66, 72, 40], ['❓', 66, 40, 13]]],
    ['kamar', 'Is it a dog? No!', 'Seekor anjing? Bukan!', [['c:aku-pikir', 26, 64, 22], ['x:tutup', 66, 72, 40], ['🐕', 66, 40, 18]]],
    ['kamar', 'Is it a ball? No!', 'Sebuah bola? Bukan!', [['c:aku-pikir', 26, 64, 22], ['x:tutup', 66, 72, 40], ['⚽', 66, 40, 16]]],
    ['kamar', 'Shh! The box can move!', 'Sst! Kotaknya bisa bergerak!', [['c:aku-sedih', 22, 64, 22], ['x:tutup', 64, 66, 42], ['💨', 90, 74, 13]]],
    ['kamar', 'One, two, three. Open!', 'Satu, dua, tiga. Buka!', [['c:aku-sorak', 24, 64, 24], ['x:buka', 66, 76, 50], ['✨', 66, 44, 18]]],
    ['kamar', 'It is Moss! Surprise!', 'Ternyata Moss! Kejutan!', [['c:aku-sorak', 22, 66, 24], ['c:moss-sorak', 62, 52, 38], ['x:buka', 62, 84, 50], ['🎉', 88, 30, 14]]]] },
  { id: 'cat', j: 'benih', n: 'Moss Can Paint', w: '#7a5cc2', h: [
    ['kebun', 'Moss has red paint.', 'Moss punya cat merah.', [['c:moss', 34, 58, 38], ['w:#e5383b', 70, 72, 22]]],
    ['kebun', 'Red, red, red! A red flower.', 'Merah, merah, merah! Bunga merah.', [['c:moss-sorak', 30, 58, 38], ['🌺', 70, 66, 30]]],
    ['kebun', 'Moss has yellow paint.', 'Moss punya cat kuning.', [['c:moss', 34, 58, 38], ['w:#ffd000', 70, 72, 22]]],
    ['kebun', 'Yellow, yellow, yellow! A yellow sun.', 'Kuning, kuning, kuning! Matahari kuning.', [['c:moss-sorak', 30, 58, 38], ['☀️', 70, 40, 30]]],
    ['kebun', 'Moss has blue paint. Oops!', 'Moss punya cat biru. Ups!', [['c:moss-bingung', 34, 58, 38], ['w:#2176d2', 66, 78, 26], ['w:#2176d2', 84, 66, 14]]],
    ['kebun', 'Blue nose! Blue feet!', 'Hidung biru! Kaki biru!', [['c:moss-bingung', 48, 56, 42], ['w:#2176d2', 48, 46, 9], ['w:#2176d2', 40, 88, 13], ['w:#2176d2', 57, 88, 13]]],
    ['kolam', 'Splash! Now Moss is clean.', 'Byur! Sekarang Moss bersih.', [['c:moss-sorak', 46, 56, 38], ['💦', 72, 58, 18]]]] },
  { id: 'topi', j: 'tunas', n: 'A Hat for Elephant', w: '#12908a', h: [
    ['kota', 'Elephant wants a new hat.', 'Gajah mau topi baru.', [['🐘', 44, 66, 46]]],
    ['kota', 'This cap is too small.', 'Topi ini terlalu kecil.', [['🐘', 44, 68, 46], ['🧢', 34, 45, 10]]],
    ['kota', 'This hat is too tall.', 'Topi ini terlalu tinggi.', [['🐘', 44, 72, 40], ['🎩', 35, 44, 22]]],
    ['kota', 'Socks? No! Socks are for your feet.', 'Kaus kaki? Bukan! Kaus kaki untuk kakimu.', [['🐘', 40, 68, 44], ['🧦', 78, 66, 20]]],
    ['kebun', 'Elephant is sad. She sits under a tree.', 'Gajah sedih. Dia duduk di bawah pohon.', [['x:pohon', 70, 42, 58], ['🐘', 44, 72, 38]]],
    ['kebun', 'A butterfly sits on her head. Then two, then three!', 'Seekor kupu-kupu hinggap di kepalanya. Lalu dua, lalu tiga!', [['🐘', 48, 70, 46], ['🦋', 38, 42, 13], ['🦋', 50, 36, 13], ['🦋', 28, 36, 11]]],
    ['kebun', 'It is the best hat in the world!', 'Ini topi terbaik di dunia!', [['🐘', 48, 70, 46], ['🦋', 38, 43, 13], ['🦋', 48, 39, 13], ['🦋', 30, 38, 12], ['❤️', 74, 34, 13]]]] },
  { id: 'balon', j: 'tunas', n: 'Ten Balloons', w: '#c45386', h: [
    ['kota', 'Pip has ten balloons.', 'Pip punya sepuluh balon.', [['c:pip', 50, 74, 22], ['10:🎈', 50, 36, 42]]],
    ['kota', 'The wind blows. Up goes Pip!', 'Angin bertiup. Pip terbang naik!', [['c:pip-terbang', 48, 58, 20], ['10:🎈', 50, 26, 36], ['🌬️', 14, 46, 18]]],
    ['kebun', 'He flies over the trees.', 'Dia terbang di atas pepohonan.', [['x:pohon', 22, 72, 32], ['x:pohon', 80, 76, 30], ['c:pip-terbang', 50, 48, 17], ['🎈', 46, 24, 14], ['🎈', 56, 24, 14]]],
    ['malam', 'He flies over the moon!', 'Dia terbang melewati bulan!', [['c:pip-terbang', 40, 40, 17], ['🎈', 36, 17, 14], ['🎈', 46, 17, 14]]],
    ['malam', 'Pop! Pop! Pop! Down comes Pip.', 'Dor! Dor! Dor! Pip turun.', [['c:pip-terbang', 46, 56, 20], ['💥', 34, 26, 15], ['💥', 58, 22, 15], ['🎈', 48, 30, 13]]],
    ['kebun', 'Moss catches him. Soft and safe!', 'Moss menangkapnya. Empuk dan aman!', [['c:moss-sorak', 46, 58, 40], ['c:pip', 46, 20, 16]]],
    ['kebun', 'Again, please!', 'Lagi, dong!', [['c:pip-nyanyi', 34, 68, 28], ['🎈', 60, 48, 17], ['c:moss-bingung', 82, 62, 28]]]] },
  { id: 'hujan', j: 'tunas', n: 'The Little Cloud', w: '#2f8fb8', h: [
    ['hujan', 'A little cloud is sad. She rains and rains.', 'Awan kecil sedih. Dia hujan terus.', [['🌧️', 50, 40, 40]]],
    ['hujan', '"Go away, rain!" says the cat.', '"Pergilah, hujan!" kata kucing.', [['🌧️', 34, 32, 32], ['🐈', 70, 76, 26]]],
    ['hujan', '"Go away, rain!" says the bird.', '"Pergilah, hujan!" kata burung.', [['🌧️', 34, 32, 32], ['🐦', 70, 76, 22]]],
    ['hujan', 'But the frog is happy. "I love rain!"', 'Tetapi katak senang. "Aku suka hujan!"', [['🌧️', 34, 32, 32], ['🐸', 68, 74, 26], ['❤️', 86, 52, 11]]],
    ['hujan', '"We love you, too!" say the flowers.', '"Kami juga sayang kamu!" kata bunga-bunga.', [['🌧️', 50, 30, 30], ['🌺', 26, 78, 20], ['🌻', 50, 76, 22], ['🌷', 74, 78, 20]]],
    ['kebun', 'The little cloud smiles. Here comes the sun!', 'Awan kecil tersenyum. Matahari datang!', [['☁️', 40, 34, 30], ['☀️', 72, 30, 24]]],
    ['kebun', 'Look up! A beautiful rainbow!', 'Lihat ke atas! Pelangi yang indah!', [['🌈', 50, 38, 48], ['🐸', 26, 80, 18], ['🐈', 50, 80, 19], ['🐦', 74, 80, 16]]]] },
  { id: 'kunci', j: 'pohon', n: 'The Lost Key', w: '#458a5f', h: [
    ['kota', 'Juno is at her door, but she does not have her key.', 'Juno di depan pintunya, tetapi dia tidak membawa kuncinya.', [['🚪', 66, 58, 30], ['c:juno-sedih', 34, 64, 24]]],
    ['kota', '"Where is my key?" she asks. Moss wants to help.', '"Di mana kunciku?" tanyanya. Moss mau membantu.', [['c:juno-pikir', 26, 66, 23], ['c:moss-dadah', 66, 56, 40]]],
    ['kota', 'They look in her bag. They see a book, but no key.', 'Mereka mencari di tasnya. Ada buku, tetapi tidak ada kunci.', [['🎒', 40, 64, 30], ['📕', 68, 66, 20]]],
    ['kebun', 'They look under the bench. They see a sleepy cat, but no key.', 'Mereka mencari di bawah bangku. Ada kucing mengantuk, tetapi tidak ada kunci.', [['x:bangku', 50, 62, 56], ['🐈', 50, 80, 20]]],
    ['hutan', 'Then Pip sings in a tree. Something in his nest is shining!', 'Lalu Pip bernyanyi di pohon. Ada yang berkilau di sarangnya!', [['x:pohon', 58, 42, 64], ['c:pip-nyanyi', 54, 26, 17], ['✨', 74, 30, 11]]],
    ['hutan', '"Is this your key? I am sorry! I thought it was a star."', '"Ini kuncimu? Maaf! Aku kira itu bintang."', [['c:pip', 38, 64, 30], ['🔑', 66, 58, 20]]],
    ['kota', 'Juno laughs and opens the door. "Come in! Let’s eat cake."', 'Juno tertawa dan membuka pintu. "Masuk! Ayo makan kue."', [['c:juno-sorak', 24, 66, 24], ['c:moss-sorak', 56, 58, 36], ['🍰', 86, 76, 17]]]] },
  { id: 'kue', j: 'pohon', n: 'Moss Makes a Cake', w: '#e88f3f', h: [
    ['dapur', 'It is Juno’s birthday. Moss wants to make a cake.', 'Hari ini ulang tahun Juno. Moss mau membuat kue.', [['c:moss-dadah', 46, 56, 40]]],
    ['dapur', 'He needs two eggs, some milk and a banana.', 'Dia perlu dua telur, susu, dan pisang.', [['2:🥚', 24, 72, 22], ['🥛', 50, 70, 19], ['🍌', 76, 72, 22]]],
    ['dapur', 'He is very hungry, so he eats the banana.', 'Dia sangat lapar, jadi dia memakan pisangnya.', [['c:moss-kunyah', 46, 56, 40], ['🍌', 62, 66, 13]]],
    ['dapur', 'Then he drinks the milk. Oh no! What can he do now?', 'Lalu dia minum susunya. Aduh! Sekarang bagaimana?', [['c:moss-bingung', 46, 56, 40], ['🥛', 78, 76, 14]]],
    ['dapur', 'His friends come to help. They bring apples, milk and flour.', 'Teman-temannya datang membantu. Mereka membawa apel, susu, dan tepung.', [['🐘', 24, 66, 32], ['🍎', 46, 78, 13], ['🐒', 62, 70, 22], ['🥛', 78, 76, 13], ['c:pip-terbang', 82, 34, 16]]],
    ['dapur', 'They mix, they bake and they wait. It smells so good!', 'Mereka mengaduk, memanggang, dan menunggu. Harum sekali!', [['c:moss-buka', 34, 56, 38], ['🥣', 72, 72, 24]]],
    ['kota', '"Happy birthday, Juno!" The cake is not perfect, but the party is.', '"Selamat ulang tahun, Juno!" Kuenya tidak sempurna, tetapi pestanya sempurna.', [['c:juno-sorak', 24, 66, 24], ['🎂', 50, 74, 26], ['c:moss-sorak', 78, 58, 34], ['🎉', 50, 28, 14]]]] },
  { id: 'kereta', j: 'pohon', n: 'The Night Train', w: '#3d4f9f', h: [
    ['kamar', 'Last night, Juno heard a sound. Choo, choo!', 'Tadi malam, Juno mendengar suara. Tut, tut!', [['c:juno-pikir', 46, 64, 25], ['🎵', 74, 36, 12]]],
    ['malam', 'She looked outside. There was a train in the garden!', 'Dia melihat ke luar. Ada kereta di halaman!', [['🚂', 50, 70, 44]]],
    ['malam', 'The driver was an old owl. "Where do you want to go?" he asked.', 'Masinisnya burung hantu tua. "Kamu mau ke mana?" tanyanya.', [['🚂', 34, 70, 36], ['🦉', 74, 62, 28]]],
    ['malam', '"To the stars, please!" said Juno. The train went up and up.', '"Ke bintang!" kata Juno. Keretanya naik dan naik.', [['🚂', 44, 44, 36], ['⭐', 78, 26, 12], ['⭐', 20, 24, 9], ['⭐', 66, 68, 8]]],
    ['malam', 'They drank hot milk on the moon and played with a small star.', 'Mereka minum susu hangat di bulan dan bermain dengan bintang kecil.', [['c:juno-sorak', 40, 62, 24], ['🥛', 62, 76, 12], ['🌟', 74, 48, 20]]],
    ['kamar', 'In the morning, Juno woke up in her bed. Was it a dream?', 'Pagi harinya, Juno bangun di tempat tidurnya. Apakah itu mimpi?', [['p:sleep', 48, 66, 44], ['❓', 76, 34, 12]]],
    ['kamar', 'Then she saw a little star on her chair. It was still warm.', 'Lalu dia melihat bintang kecil di kursinya. Masih hangat.', [['c:juno-omong', 28, 64, 24], ['🪑', 68, 68, 30], ['🌟', 67, 56, 14]]]] }];
// spoken help: [english, indonesian]
export const UCAP = {
  bunyi: 'Listen to the sound!', bunyiawal: 'Which one starts with this sound?', bunyihuruf: 'Listen. Which letter makes this sound?', gabung: 'Tap the letters. What word is it?', pecah: 'Which sound is missing?',
  halo: 'Hello! I am Juno. Let’s play in English!', dengar: 'Listen, then tap the picture!', kenal: 'A new word! Listen, then say it.', balon: 'Pop the balloons I say!', suap: 'Moss is hungry! Give him the food he wants.', kartu: 'Turn the cards. Find the same ones!', jejak: 'Follow the line with your finger.', awal: 'Which picture starts with this letter?', hurufmana: 'Listen, then tap the letter!', eja: 'Put the letters in order.', susun: 'Listen, then build the sentence.', isi: 'Choose the right word.', baca: 'Read the word, then tap the picture.', arti: 'Which one matches the sentence?', telur: 'Great! You got an egg. Tap the egg!', pulau: 'This is your park! Tap the animals.', besar: 'Moss has some questions. Ready?', istirahat: 'Moss is sleepy. Let’s take a break!', selesai: 'Lesson finished. You are great!', kado: 'A present for you!', rahasia: 'Here is a little tip.', cerita: 'Let’s read a story!', siapa: 'Who is playing today?', pilihgambar: 'Choose your picture.', main: 'Let’s play a game!', dulu: 'First a lesson, then we play!', benar: 'Is that right? Tap yes or no.', sebut: 'Which word is it?', urut: 'Listen, then tap them in the same order.', hilang: 'Look carefully! One will hide. Which one is gone?', cocok: 'Match the cards! Drag each card to its partner.', cari: 'Hide and seek! Listen, then find the animals.', terbang: 'Move your finger. Pip will follow you!', toko: 'Welcome to the shop! Give the animals what they want.', lagu: 'Listen, then say it with the music!', jawab: 'Choose your answer.', giliran: 'Now you say it!', sunyi: 'I cannot hear you. Let’s try one more time!', putar: 'Listen! This is our talk.' };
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

// phonics: how a letter or a letter pair sounds. grapheme -> [name of the clip, sound in phonetic letters, example words]
export const BUNYI = { s: ['s', 's', 'sun sock snake six sad sister'], m: ['m', 'm', 'moon milk monkey mango mom'], b: ['b', 'b', 'ball bear banana bike baby bird bus'], t: ['t', 't', 'turtle tiger tomato ten two'], f: ['f', 'f', 'fish fox foot five family'], k: ['k', 'k', 'key kite'], c: ['k', 'k', 'cat car cake cow cup cap'], ck: ['k', 'k', ''], a: ['a', 'æ', 'ant apple cat hat map'], i: ['i', 'ɪ', 'pin pig insect'], u: ['u', 'ʌ', 'sun bus cup'], e: ['e', 'ɛ', 'egg pen bed elephant'], o: ['o', 'ɑ', 'dog log fox'], h: ['h', 'h', 'hat hand house happy helicopter'], p: ['p', 'p', 'pig pen pan pineapple'], n: ['n', 'n', 'nose nine noodles'], g: ['g', 'ɡ', ''], d: ['d', 'd', 'dog duck doll dad dance'], l: ['l', 'l', 'leg lion log'], ll: ['l', 'l', ''], r: ['r', 'ɹ', 'red rice rabbit rain run rocket'], sh: ['sh', 'ʃ', 'ship fish shell sheep'], ch: ['ch', 'ʧ', 'chick cheese chair chicken'], ee: ['ee', 'iː', 'tree bee sheep sleep'], th: ['th', 'θ', 'bath tooth mouth'], oo: ['oo', 'uː', 'moon spoon boot tooth'], ai: ['ai', 'eɪ', 'rain train snail'] };
// phonics runs through every lesson of ages 3-12: the sounds each lesson brings in, chosen to fit its own words (first round, second round)
export const FONIK = { hewan: 'c d', warna: 'b r', buah: 'm p', keluarga: 's f', angka: 't s', tubuh: 'n l', mainan: 'b d', makan: 'r c', huruf1: 'a i', hutan: 't s', huruf2: 'e m', kendaraan: 'r h', huruf3: 'o b', cuaca: 'u m', huruf4: 'i k', baju: 'c a', huruf5: 'e o', gerak: 'd r', rasa: 'h s', salam: 'ee', sekolah: 'oo', jamak: 'sh', sifat: 'ai', tobe: 'th', rumah: 'ch', sedang: 'ee', suka: 'oo', kerja: 'ch', harian: 'th', kemarin: 'ai', tanya: 'sh' };
// words to blend, sound by sound
export const GABUNG = { tunas: ['a n t', 'p i n', 'p a n', 'c a t', 'h a t', 'm a p', 'p e n', 'p i g', 's u n', 'b u s', 'c u p', 'b e d', 'd o g', 'l o g'], pohon: ['sh i p', 'f i sh', 'sh e ll', 'ch i ck', 'b ee', 't r ee', 'sh ee p', 's l ee p', 'b a th', 't oo th', 'm oo n', 'b oo t', 's p oo n', 'r ai n', 't r ai n', 's n ai l'] };
// extra words for the sounds (the names are the audio files they are in)
export const KATA_FONIK = {
  bunyi1: k(`sun||☀️
sock||🧦
snake||🐍
moon||🌙
milk||🥛
monkey||🐒
ball||⚽
bear||🐻
banana||🍌
turtle||🐢
tiger||🐅
tomato||🍅
fish||🐟
fox||🦊
foot||🦶🏽
cat||🐈
car||🚗
cake||🍰`),
  bunyi2: k(`cat||🐈
hat||🎩
map||🗺️
pan||🍳
pin||📌
pig||🐖
sun||☀️
bus||🚌
cup||☕
pen||🖊️
bed||🛏️
dog||🐕
log||🪵`),
  bunyi3: k(`ship||🚢
fish||🐟
shell||🐚
chick||🐤
cheese||🧀
tooth||🦷
sheep||🐑
bath||🛁
tree||🌳
bee||🐝
moon||🌙
spoon||🥄
boot||👢
rain||🌧️
train||🚆
snail||🐌`)
};
export const bunyi = g => `/${BUNYI[g][0]}/`;
