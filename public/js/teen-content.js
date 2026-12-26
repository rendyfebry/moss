// Content for teenagers: units marked `lanjut` are the harder half (about B1), the others about A2.
// words: word|meaning|example with the [word]|two words that do not fit the example
// grammar: sentence with the [right] form|wrong|wrong     mistakes: sentence with the {wrong>right} word
const t = s => s.trim().split('\n').map(l => l.split('|'));
// what is said aloud for a word, its example, a grammar sentence and a corrected mistake
export const sebutan = w => w.replace(/^to /, ''), utuh = s => s.replace(/[[\]]/g, ''), betul = x => x.replace(/ ?\{[^>]*>([^}]*)\}/, (_, b) => b === '—' ? '' : ' ' + b).trim(), keliru = x => x.match(/\{(.+?)>(.+?)\}/).slice(1);
export const UNIT_R = [
  { id: 'r-sekolah', j: 'smp', e: 'School life', i: '🎒', w: '#6c5ce7', d: t(`subject|something you study at school, like maths or art|My favourite [subject] is science.|homework|classroom
homework|work a teacher gives you to do at home|I finished my [homework] before dinner.|break|subject
timetable|a plan that shows when your lessons are|Look at the [timetable]. We have English at nine.|locker|exam
break|a short time to rest between lessons|We play basketball during the [break].|exam|homework
exam|an important test|She studied all week for the [exam].|break|locker
classmate|a person who is in the same class as you|My new [classmate] comes from Canada.|timetable|subject
locker|a small cupboard where you keep your things at school|I left my books in my [locker].|exam|classmate
to borrow|to take something for a short time and give it back|Can I [borrow] your pen for a minute?|join|fail
to join|to become part of a group or a club|I want to [join] the music club.|borrow|fail
to fail|to not pass a test|If you don’t study, you may [fail] the test.|join|borrow`), tip: ['Every day: the present simple', 'Use it for habits. With <b>he, she, it</b> the verb gets an <b>s</b>: I walk, she walk<b>s</b>. Questions use <b>do</b> or <b>does</b>: <b>Does</b> she walk?'], s: t(`My sister [walks] to school every day.|walk|walking
We [have] maths on Mondays.|has|having
[Does] your school have a library?|Do|Is
He [doesn’t] like long lessons.|don’t|isn’t
What time [do] your lessons start?|does|are
She usually [eats] lunch with her friends.|eat|eating`), x: t(`My brother {go>goes} to a big school.
She {don’t>doesn’t} have any homework today.
Do you {likes>like} your new teacher?
We {has>have} two exams this week.`), k: { n: 'A school on a boat', p: ['In some parts of Bangladesh, the rain is so heavy that roads disappear.', 'For many months, children cannot walk to school.', 'So the school comes to them.', 'Every morning, a long wooden boat stops at different villages and picks up students.', 'Inside the boat there is a classroom with desks, books and even computers.', 'The computers work with energy from the sun.', 'When the lessons finish, the boat takes the children home.'], q: [['Why can’t the children walk to school?', 'There is too much water.', 'The school is closed.', 'They don’t like walking.'], ['Where are the lessons?', 'On the boat', 'In a village house', 'At home'], ['How do the computers get energy?', 'From the sun', 'From the river', 'From the wind']] } },
  { id: 'r-hari', j: 'smp', e: 'A day in my life', i: '⏰', w: '#00a8a8', d: t(`routine|the things you do every day, in the same order|Brushing my teeth is part of my morning [routine].|chore|weekend
chore|a small job you do at home, like washing the dishes|My least favourite [chore] is cleaning the bathroom.|habit|routine
habit|something you do often, almost without thinking|Reading before bed is a good [habit].|chore|weekend
early|before the usual time|I wake up [early], at five o’clock.|late|busy
busy|having a lot of things to do|Mum is [busy] right now. She has a meeting.|early|lazy
lazy|not wanting to work or move|On Sundays I feel [lazy] and stay in bed.|busy|early
to get dressed|to put on your clothes|I [get dressed] after my shower.|wake up|hang out
to wake up|to stop sleeping|I [wake up] when my alarm rings.|hang out|get dressed
to hang out|to spend free time with friends|We [hang out] at the park after school.|wake up|get dressed
nap|a short sleep during the day|Grandpa takes a [nap] after lunch.|chore|habit`), tip: ['Now, or every day?', 'Every day: I <b>play</b> football. Right now: I <b>am playing</b> football. Words like <b>now</b> and <b>Look!</b> tell you it is happening at this moment.'], s: t(`Be quiet! The baby [is sleeping].|sleeps|sleep
I [am doing] my homework right now.|do|does
Look! It [is raining].|rains|rain
They [play] tennis every Saturday.|are playing|plays
What [are] you doing at the moment?|do|is
Dad [cooks] dinner on Fridays.|is cooking|cook`), x: t(`She {watching>watches} TV every evening.
I am {study>studying} for a test right now.
We {are>do} not go to school on Sundays.
Look! The bus {comes>is coming}.`), k: { n: 'Why teenagers wake up late', p: ['Do you find it hard to wake up early?', 'You are not lazy. It is your body.', 'When children become teenagers, their body clock changes.', 'They feel tired later at night, so they fall asleep later.', 'But they still need eight to ten hours of sleep.', 'Some schools now start at nine o’clock or later.', 'Teachers there say that students are happier and arrive on time.'], q: [['Why do many teenagers wake up late?', 'Their body clock changes.', 'They are lazy.', 'They don’t like school.'], ['How much sleep do teenagers need?', 'Eight to ten hours', 'Six hours', 'Twelve hours'], ['What happened at schools that start later?', 'Students are happier.', 'Lessons are shorter.', 'Teachers are tired.']] } },
  { id: 'r-teman', j: 'smp', e: 'Friends and feelings', i: '🫶', w: '#e84393', d: t(`honest|always telling the truth|Be [honest]. Did you break the window?|shy|proud
shy|nervous when you meet new people|He was too [shy] to say hello.|honest|proud
proud|happy about something good that you or someone else did|I am so [proud] of you. You won!|shy|jealous
jealous|unhappy because someone has what you want|She felt [jealous] of her friend’s new phone.|proud|honest
to trust|to believe that someone is good and honest|I can tell her everything because I [trust] her.|argue|ignore
to argue|to speak angrily because you do not agree|My brothers always [argue] about the remote control.|trust|apologise
to apologise|to say that you are sorry|You should [apologise] for being late.|argue|trust
secret|something you tell nobody, or only a close friend|Don’t tell anyone. It is a [secret].|advice|mood
advice|what you think someone should do|My aunt gave me good [advice].|mood|secret
mood|the way you feel at a certain time|He is in a bad [mood] because his team lost.|advice|secret`), tip: ['Giving advice', '<b>should</b> + verb means “this is a good idea”: You <b>should</b> talk to her. <b>shouldn’t</b> means “this is not a good idea”. The verb never changes: no <b>to</b>, no <b>s</b>.'], s: t(`You [should] say sorry to your friend.|are|have
She [shouldn’t] worry so much.|don’t|isn’t
You should [listen] to her.|listens|to listen
What [should] I do?|am|does
He [should] tell the truth.|shoulds|is
You shouldn’t [read] her messages.|reading|to read`), x: t(`You should {to>—} talk to your teacher.
He should {says>say} sorry.
She {don’t>shouldn’t} be so angry with him.
What should I {doing>do} now?`), k: { n: 'The bench for lonely days', p: ['Christian was in second grade when he saw a picture of a special bench.', 'At his school, some children had nobody to play with at break time.', 'He asked the head teacher to put a friendship bench in the playground.', 'The idea is simple.', 'If you feel lonely, you sit on the bench.', 'When others see you there, they come and ask you to play.', 'Today, schools in many countries have a bench like this.'], q: [['Who had the idea for his school?', 'A young student', 'The head teacher', 'A parent'], ['When do you sit on the bench?', 'When you feel lonely', 'When you are tired', 'When you eat lunch'], ['What do other children do?', 'They ask you to play.', 'They take a picture.', 'They call a teacher.']] } },
  { id: 'r-jalan', j: 'smp', e: 'Getting around', i: '🚇', w: '#0984e3', d: t(`journey|when you travel from one place to another|The [journey] to the beach takes two hours.|ticket|platform
ticket|a small paper or code that lets you travel or enter|You need a [ticket] to get on the train.|corner|journey
platform|the place where you wait for a train|Our train leaves from [platform] four.|crossing|ticket
passenger|a person who travels in a bus, train or plane|Every [passenger] must wear a seat belt.|corner|journey
corner|the place where two streets meet|The bank is on the [corner] of the street.|platform|passenger
straight on|in one direction, without turning|Go [straight on] for two hundred metres.|opposite|delayed
opposite|on the other side, facing something|The cinema is [opposite] the park.|straight on|delayed
delayed|later than planned|Our flight is [delayed] because of the storm.|opposite|straight on
to miss|to be too late for a bus, train or plane|Hurry, or we will [miss] the bus!|arrive|cross
to cross|to go from one side to the other|Look both ways before you [cross] the road.|miss|arrive`), tip: ['Bigger, faster, better', 'Short words add <b>-er</b>: fast<b>er</b> than. Long words use <b>more</b>: <b>more</b> expensive than. For number one: the fast<b>est</b>, the <b>most</b> expensive. Good, <b>better</b>, the <b>best</b>.'], s: t(`The train is [faster] than the bus.|fast|more fast
Planes are [more expensive] than trains.|expensiver|most expensive
This is the [oldest] bridge in the city.|older|most old
Walking is [better] for you than driving.|gooder|more good
Which is the [best] way to the station?|better|good
My bag is [heavier] than yours.|heavy|more heavy`), x: t(`This road is {more>—} longer than that one.
It is the {most>—} tallest building here.
The bus is cheaper {that>than} the taxi.
Today is the {hotter>hottest} day of the year.`), k: { n: 'The city of cable cars', p: ['La Paz, in Bolivia, is built on the sides of high mountains.', 'The streets are steep and the traffic is terrible.', 'In 2014, the city found an unusual answer: cable cars.', 'They are not for tourists or skiers.', 'People use them to go to work and to school.', 'A trip that took one hour by bus now takes about ten minutes.', 'And the view is much better than on the bus.'], q: [['Why was it hard to travel in La Paz?', 'The streets are steep and full of cars.', 'There were no roads.', 'Buses were too expensive.'], ['Who uses the cable cars every day?', 'Workers and students', 'Only tourists', 'Skiers'], ['How are cable cars better than the bus?', 'They are faster.', 'They are bigger.', 'They are free.']] } },
  { id: 'r-sehat', j: 'smp', e: 'Body and health', i: '🏃', w: '#00b894', d: t(`headache|a pain in your head|I have a [headache] because I didn’t drink enough water.|medicine|cough
medicine|something you take to feel better|Take this [medicine] twice a day.|headache|exercise
fever|when your body is too hot because you are ill|She stayed in bed with a [fever].|exercise|meal
cough|air that comes from your throat with a loud noise|His [cough] kept me awake all night.|meal|exercise
exercise|moving your body to stay strong|Swimming is great [exercise].|fever|medicine
healthy|strong and not ill, or good for your body|Vegetables are part of a [healthy] meal.|hurt|tired
to hurt|to feel pain, or to cause it|My feet [hurt] after the long walk.|rest|breathe
to rest|to stop working and relax|You are ill. You need to [rest].|hurt|catch
to breathe|to take air in and out of your body|Stay calm and [breathe] slowly.|rest|hurt
meal|breakfast, lunch or dinner|Breakfast is my favourite [meal].|fever|cough`), tip: ['Yesterday: the past simple', 'Most verbs add <b>-ed</b>: walk<b>ed</b>, play<b>ed</b>. Some change: go, <b>went</b>. eat, <b>ate</b>. After <b>did</b> and <b>didn’t</b> the verb goes back to normal: I didn’t <b>go</b>.'], s: t(`Yesterday I [went] to the doctor.|go|goed
We [played] football last weekend.|play|plays
She didn’t [eat] breakfast this morning.|ate|eats
[Did] you sleep well last night?|Do|Are
He [felt] ill after the party.|feel|feeled
I [drank] two litres of water yesterday.|drink|drinked`), x: t(`I {goed>went} to bed at nine last night.
She didn’t {went>go} to school yesterday.
We {have>had} a big lunch yesterday.
Did you {took>take} your medicine?`), k: { n: 'The accident that saved millions', p: ['In 1928, a scientist called Alexander Fleming went on holiday.', 'He left some dishes with bacteria in his laboratory.', 'When he came back, one dish had something green on it.', 'It was mould, like the mould on old bread.', 'But around the mould, the bacteria were dead.', 'Fleming understood that this was important.', 'His accident gave us penicillin, a medicine that has saved millions of lives.'], q: [['What did Fleming find after his holiday?', 'Mould on a dish', 'A new medicine in a box', 'A clean laboratory'], ['What happened to the bacteria near the mould?', 'They died.', 'They grew faster.', 'They turned green.'], ['What is penicillin?', 'A medicine', 'A kind of bread', 'A scientist']] } },
  { id: 'r-makan', j: 'smp', e: 'Food and cooking', i: '🍜', w: '#e17055', d: t(`recipe|instructions that tell you how to cook something|This [recipe] says we need two eggs.|bill|waiter
ingredient|one of the foods you use to make a dish|Flour is the main [ingredient] in bread.|menu|bill
menu|a list of the food you can order|Can I see the [menu], please?|recipe|ingredient
bill|a paper that shows how much you have to pay|We asked for the [bill] after dessert.|recipe|ingredient
spicy|with a strong, hot taste|Be careful, this curry is very [spicy].|raw|delicious
raw|not cooked|Sushi is often made with [raw] fish.|spicy|delicious
delicious|very good to eat|This cake is [delicious]! Can I have more?|raw|empty
to boil|to cook something in very hot water|[Boil] the noodles for three minutes.|Order|Bake
to bake|to cook something in an oven, like bread|We [bake] cookies in the oven.|order|boil
to order|to ask for food in a restaurant|Are you ready to [order]?|bake|boil`), tip: ['How much? How many?', 'Things you can count: <b>many</b> eggs, <b>a few</b> eggs. Things you can’t count: <b>much</b> rice, <b>a little</b> rice. <b>some</b> is for yes sentences, <b>any</b> for questions and no sentences.'], s: t(`How [many] eggs do we need?|much|lot
How [much] sugar do you want?|many|few
There isn’t [any] milk in the fridge.|some|many
I bought [some] tomatoes at the market.|any|much
Add a [little] salt to the soup.|few|many
There are a [few] cookies left.|little|much`), x: t(`How {much>many} apples do you want?
We don’t have {some>any} bread.
There {is>are} three onions in the bag.
I would like {many>some} water, please.`), k: { n: 'The potato chip story', p: ['There is a famous story about potato chips.', 'In 1853, a customer in a restaurant in New York State sent back his fried potatoes.', 'He said that they were too thick.', 'The cook, George Crum, was angry.', 'He cut the potatoes as thin as paper, fried them and added a lot of salt.', 'But the customer loved them!', 'Nobody knows if every part of the story is true, but people have loved chips ever since.'], q: [['Why did the customer send back his food?', 'The potatoes were too thick.', 'The potatoes were cold.', 'The bill was wrong.'], ['How did the cook feel?', 'Angry', 'Proud', 'Tired'], ['What does the writer say about the story?', 'Maybe not all of it is true.', 'It never happened.', 'It happened in Paris.']] } },
  { id: 'r-alam', j: 'smp', e: 'Weather and nature', i: '⛈️', w: '#27ae60', d: t(`forecast|information about the weather in the next days|The [forecast] says it will rain tomorrow.|flood|storm
storm|very bad weather with wind and rain|The [storm] broke a tree in our garden.|forecast|season
flood|a lot of water that covers dry land|After ten days of rain there was a [flood].|season|forecast
season|a part of the year, like summer or the rainy time|Autumn is the [season] when leaves fall.|flood|storm
wild|living in nature, not with people|We saw [wild] elephants in the forest.|foggy|dry
foggy|when a cloud near the ground makes it hard to see|It was so [foggy] that we couldn’t see the road.|dry|wild
dry|without water or rain|The river is [dry] because it hasn’t rained.|foggy|wild
to protect|to keep someone or something safe|We must [protect] the sea and its animals.|throw away|melt
to melt|to change from ice to water|Eat your ice cream before it [melts]!|protects|grows
to throw away|to put something in the rubbish|Don’t [throw away] that bottle. Use it again.|protect|melt`), tip: ['Talking about the future', 'A plan: I <b>am going to</b> visit my aunt. An idea you have now, or a guess: I <b>will</b> help you. It <b>will</b> rain. After <b>will</b> the verb stays the same.'], s: t(`I think it [will] rain tomorrow.|is|going
We [are going to] plant a tree on Saturday.|will to|going to
She [won’t] be late. I promise.|don’t|isn’t
[Will] you help me carry this box?|Are|Do
What are you [going to] do this weekend?|will|go to
The ice will [melt] in the sun.|melts|melting`), x: t(`It will {rains>rain} this afternoon.
We are going {visit>to visit} the lake tomorrow.
She {will>is} going to buy an umbrella.
I {don’t>won’t} be at home tomorrow evening.`), k: { n: 'The crow that says thank you', p: ['Gabi was four years old when crows began to follow her.', 'She often dropped food, and the birds were waiting for it.', 'Then she started to feed them every day in her garden in Seattle.', 'One day the crows began to leave things for her.', 'They brought buttons, small stones and pieces of glass.', 'Once they even left half of a heart.', 'Scientists say that crows are very clever and can remember a human face for years.'], q: [['Why did the crows follow Gabi at first?', 'She dropped food.', 'She sang to them.', 'She had a cat.'], ['What did the crows bring?', 'Small shiny things', 'Bread', 'Other birds'], ['What can crows remember?', 'Human faces', 'Names', 'Songs']] } },
  { id: 'r-online', j: 'smp', e: 'Life online', i: '📱', w: '#5b6cf0', d: t(`screen|the part of a phone or computer that you look at|I dropped my phone and broke the [screen].|password|link
password|a secret word that opens your account|Never tell anyone your [password].|screen|link
link|words you tap to open another page|Don’t open a [link] from someone you don’t know.|password|battery
battery|the part that gives power to a phone|My [battery] is at two percent!|link|screen
to share|to let other people see or use something|Think before you [share] a photo.|delete|charge
to delete|to remove something from a phone or computer|I want to [delete] this old message.|charge|search
to charge|to put power into a battery|I forgot to [charge] my phone last night.|delete|search
to search|to look for information|You can [search] for the answer online.|charge|delete
fake|not real, but made to look real|That message is [fake]. You didn’t win a car.|private|useful
private|only for you or a few people|Keep your address [private].|fake|useful`), tip: ['Must, have to, can', '<b>must</b> and <b>have to</b>: it is necessary. <b>mustn’t</b>: it is not allowed. <b>don’t have to</b>: you can, but it is not necessary. You <b>mustn’t</b> share passwords. You <b>don’t have to</b> answer now.'], s: t(`You [mustn’t] share your password.|don’t have|aren’t
I [have to] finish this before bed.|has to|must to
You don’t [have to] answer right away.|must|should
She [has to] charge her phone.|have to|must to
You [must] wear a helmet on a bike.|has|are
[Can] I use your phone, please?|Must to|Am`), x: t(`She {have>has} to change her password.
You must {to>—} check the address first.
He can {speaks>speak} three languages.
We don’t {has>have} to pay for this app.`), k: { n: 'The photo that wasn’t real', p: ['After a big storm, a photo of a shark on a flooded road appears online.', 'Thousands of people share it, and some are afraid.', 'But look again. It is the same photo every time.', 'It first appeared in 2011, and someone made it on a computer.', 'How can you check a picture?', 'Search for it online, look at the date and ask who posted it first.', 'If you are not sure, don’t share it.'], q: [['What is wrong with the photo?', 'It is not real.', 'It is too dark.', 'It shows a whale.'], ['What should you check?', 'The date and who posted it first', 'The number of likes', 'The colour of the shark'], ['What should you do if you are not sure?', 'Don’t share it.', 'Share it quickly.', 'Delete your account.']] } },

  { id: 'a-opini', j: 'smp', lanjut: 1, e: 'Making your point', i: '💬', w: '#6c5ce7', d: t(`opinion|what someone thinks about something|In my [opinion], homework should be shorter.|evidence|solution
evidence|facts that show something is true|There is no [evidence] that the story is true.|opinion|purpose
to persuade|to make someone agree by giving good reasons|She tried to [persuade] me to join the team.|disagree|doubt
to disagree|to have a different opinion|I [disagree] with you, but I understand your point.|persuade|claim
to claim|to say that something is true, often without proof|They [claim] that this drink makes you smarter.|disagree|persuade
fair|treating everyone in the same way|It is not [fair] that only boys can play.|reasonable|biased
biased|supporting one side in a way that is not fair|The article was [biased]. It told only one side.|fair|reasonable
reasonable|sensible and fair|Twenty minutes is a [reasonable] time to wait.|biased|pointless
to doubt|to think that something is probably not true|I [doubt] that he will come. He is never on time.|claim|persuade
to compromise|to agree by each accepting a little less|We both had to [compromise] to end the argument.|claim|doubt`), tip: ['Linking your ideas', '<b>However</b> starts a new sentence with the opposite idea. <b>Although</b> joins two parts of one sentence. <b>Therefore</b> gives the result. <b>Although</b> it was late, we stayed.'], s: t(`[Although] it was raining, we went out.|However|Despite
It was expensive. [However], we bought it.|Although|Because
He was ill. [Therefore], he stayed at home.|Although|However
I like the plan [because] it is simple.|therefore|however
[Despite] the noise, she fell asleep.|Although|However
Phones are useful, [but] they distract us.|despite|therefore`), x: t(`Although he was tired, {but>—} he finished the race.
Despite {of>—} the rain, the match continued.
She is clever. {Although>However}, she never studies.
In my opinion, this rule {are>is} not fair.`), k: { n: 'Should schools ban phones?', p: ['More and more schools ask students to leave their phones in a box in the morning.', 'Supporters say that students concentrate better and talk to each other more during breaks.', 'Others are not convinced.', 'They argue that students must learn to control themselves, and that a ban does not teach this.', 'Some parents also want to reach their children in an emergency.', 'Research so far gives no simple answer: some studies found better results, while others found almost no difference.', 'Perhaps the real question is not whether phones are allowed, but how they are used.'], q: [['What do supporters of a ban say?', 'Students concentrate better.', 'Phones are too expensive.', 'Parents want a ban.'], ['Why are some people against a ban?', 'It doesn’t teach self-control.', 'Boxes are too small.', 'Teachers need phones.'], ['What does the research show?', 'The results are mixed.', 'Bans always work.', 'Phones improve grades.']] } },
  { id: 'a-kerja', j: 'smp', lanjut: 1, e: 'Work and careers', i: '💼', w: '#0984e3', d: t(`career|the work you do during a long part of your life|She started her [career] as a nurse.|salary|deadline
salary|the money you get every month for your job|The job is interesting, but the [salary] is low.|skill|career
skill|something you can do well because you practised|Listening is an important [skill].|deadline|salary
deadline|the last day or time to finish something|The [deadline] for the project is Friday.|skill|colleague
colleague|a person you work with|My [colleague] sits at the next desk.|deadline|career
experience|knowledge you get from doing something|You don’t need any [experience]. We will teach you.|colleague|salary
to apply|to ask for a job or a place, usually in writing|I want to [apply] for a summer job.|hire|quit
to hire|to give someone a job|The company will [hire] ten new people.|apply|quit
to quit|to leave a job or stop doing something|He decided to [quit] and start his own business.|hire|apply
reliable|someone or something you can trust to do what is expected|She is [reliable]. She always arrives on time.|flexible|available`), tip: ['Until now: the present perfect', '<b>have / has</b> + past participle links the past with now. <b>I have worked</b> here <b>for</b> two years, <b>since</b> 2024. With a finished time (<b>yesterday, in 2020</b>) use the past simple.'], s: t(`She has [worked] here since January.|work|working
I have lived here [for] ten years.|since|from
[Have] you ever had a part-time job?|Did|Are
He [started] his job in 2023.|has started|starts
We haven’t [finished] the project yet.|finish|finishing
They have known each other [since] 2019.|for|from`), x: t(`I have {see>seen} that film twice.
She has worked here {since>for} three years.
I {have met>met} him yesterday.
{Did>Have} you ever been to London?`), k: { n: 'Jobs that did not exist', p: ['Ask your grandparents about app developers, drone pilots or podcast editors.', 'When they were young, none of these jobs existed.', 'Technology creates new work, but it also changes old work.', 'Many farmers now use satellites, and doctors in one city can help to operate on patients in another.', 'So how can you prepare for a job that nobody has invented yet?', 'Employers often mention the same skills: solving problems, working with others and continuing to learn.', 'Your first job may disappear, but these skills will stay with you.'], q: [['What is the main idea of the text?', 'Jobs change, but some skills stay useful.', 'Technology destroys all jobs.', 'Grandparents worked harder.'], ['What do farmers now use?', 'Satellites', 'Podcasts', 'Patients'], ['Which skill do employers often mention?', 'Working with others', 'Flying drones', 'Typing fast']] } },
  { id: 'a-bumi', j: 'smp', lanjut: 1, e: 'A changing planet', i: '🌍', w: '#00b894', d: t(`climate|the usual weather of a place over many years|The [climate] in the desert is hot and dry.|waste|fuel
pollution|dirt or chemicals that harm air, water or land|Traffic causes a lot of air [pollution].|climate|species
waste|things people throw away|We should reduce the [waste] we produce.|species|climate
species|a group of animals or plants of the same kind|This [species] of frog lives only on one island.|waste|fuel
renewable|energy that never runs out, like wind or sun|Wind power is a [renewable] source of energy.|harmful|disposable
harmful|causing damage|Too much sun can be [harmful] to your skin.|renewable|disposable
to recycle|to use materials again to make new things|You can [recycle] paper, glass and metal.|run out|survive
to reduce|to make something smaller or less|We need to [reduce] the amount of plastic we use.|recycle|survive
to survive|to stay alive in a difficult situation|Few plants can [survive] without rain.|reduce|recycle
to run out|to have nothing left|If we use too much water, we will [run out].|recycle|survive`), tip: ['If … : real possibilities', 'If + <b>present</b>, … <b>will</b> + verb: If we <b>plant</b> trees, the city <b>will be</b> cooler. Never put <b>will</b> in the <b>if</b> part.'], s: t(`If we [plant] trees, the air will improve.|will plant|planted
If it rains, we [will stay] inside.|stayed|staying
What will happen if the ice [melts]?|will melt|melted
You will miss the bus if you [don’t] hurry.|won’t|didn’t
[Unless] we act now, it will be too late.|If|Because
If you heat ice, it [melts].|melted|melting`), x: t(`If it {will rain>rains}, we will cancel the trip.
If you {doesn’t>don’t} water it, the plant will die.
We will save money if we {used>use} less energy.
Unless you {don’t>—} hurry, you will be late.`), k: { n: 'Bringing back the wolves', p: ['By 1930, there were no wolves left in Yellowstone National Park.', 'Without them, the number of elk grew quickly, and they ate the young trees along the rivers.', 'In 1995, scientists brought wolves back.', 'The number of elk went down, and in some places the trees began to recover.', 'Birds returned, and so did beavers, which need trees to build their homes.', 'Scientists still discuss how much of this was caused by the wolves alone.', 'But the story shows how one species can affect many others.'], q: [['What happened when the wolves disappeared?', 'There were more elk.', 'There were more trees.', 'The rivers dried up.'], ['Why did beavers return?', 'There were trees again.', 'Wolves protected them.', 'People brought them.'], ['What do scientists still discuss?', 'How much the wolves changed', 'Where the wolves came from', 'If elk eat trees']] } },
  { id: 'a-media', j: 'smp', lanjut: 1, e: 'News and media', i: '📰', w: '#e84393', d: t(`headline|the title of a news story in big letters|The [headline] was shocking, but the story was not.|source|audience
source|a person or place that information comes from|Always check the [source] of a story.|headline|audience
audience|the people who watch, read or listen|The [audience] clapped for five minutes.|source|issue
issue|an important topic that people discuss|Clean water is a serious [issue].|headline|audience
advertisement|a picture or film that tries to sell something|I skipped the [advertisement] before the video.|issue|source
to publish|to make a book, article or story public|The newspaper will [publish] her article tomorrow.|influence|mislead
to influence|to change how someone thinks or acts|Famous people can [influence] what we buy.|publish|record
to mislead|to make someone believe something that is not true|The picture can [mislead] people. It is ten years old.|publish|record
reliable source|a place that usually gives correct information|A science journal is a [reliable source].|breaking news|headline
viral|shared by a huge number of people very quickly|The video went [viral] in a few hours.|biased|public`), tip: ['The passive', 'Use <b>be</b> + past participle when the action matters more than the person: The photo <b>was taken</b> in 1969. The news <b>is read</b> by millions. Add <b>by</b> only if the person is important.'], s: t(`The article [was written] by a student.|wrote|was wrote
Millions of videos [are watched] every day.|watch|are watching
The winner will be [announced] tomorrow.|announce|announcing
This photo was [taken] in 1969.|took|take
English is [spoken] in many countries.|speak|spoke
The story was shared [by] thousands of people.|from|with`), x: t(`The book was {wrote>written} in 1950.
These phones {is>are} made in Korea.
The window was broken {from>by} the storm.
The letter was {send>sent} yesterday.`), k: { n: 'Why bad news travels fast', p: ['Imagine two headlines: “Plane lands safely” and “Plane in danger”.', 'Which one would you open?', 'Most people choose the second, and there is a reason.', 'Our brains are built to notice danger, because this helped our ancestors to survive.', 'News companies know this, so frightening stories are often shown first.', 'As a result, we may believe that the world is more dangerous than it really is.', 'One solution is to choose when you read the news, instead of letting it choose you.'], q: [['Why do we notice bad news?', 'Our brains look for danger.', 'It is always more important.', 'It is easier to read.'], ['What can be the result?', 'We think the world is more dangerous.', 'We stop using planes.', 'We forget good friends.'], ['What does the writer suggest?', 'Decide when to read the news.', 'Never read the news.', 'Read only headlines.']] } },
  { id: 'a-uang', j: 'smp', lanjut: 1, e: 'Money matters', i: '💳', w: '#e17055', d: t(`budget|a plan for how to spend your money|We made a [budget] for the trip.|debt|discount
debt|money that you have to pay back|It took him two years to pay his [debt].|discount|budget
discount|a lower price than usual|Students get a ten percent [discount].|debt|income
income|the money a person earns|Her main [income] comes from teaching.|discount|receipt
receipt|a paper that shows what you bought|Keep the [receipt] in case you want to return it.|income|debt
to afford|to have enough money for something|I can’t [afford] a new laptop right now.|lend|waste
to lend|to give something for a short time|Could you [lend] me some money until Friday?|afford|earn
to earn|to get money for work|You can [earn] money by helping your neighbours.|lend|waste
to waste|to use too much of something, or use it badly|Don’t [waste] your money on things you don’t need.|earn|lend
worth|having the value of something|The old coin is [worth] a lot of money.|cheap|broke`), tip: ['If … : imagining', 'For something unreal now: If + <b>past</b>, … <b>would</b> + verb. If I <b>had</b> a million dollars, I <b>would travel</b>. With <b>be</b> we often say <b>were</b>: If I <b>were</b> you, I would wait.'], s: t(`If I [had] more money, I would buy it.|have|would have
If I were you, I [would] save it.|will|am
What would you do if you [won] a prize?|win|would win
She would travel if she [had] time.|has|will have
If phones [were] cheaper, more people would buy them.|are|be
He [wouldn’t] work if he were rich.|won’t|doesn’t`), x: t(`If I {would have>had} time, I would help you.
If I {am>were} you, I would say no.
I would buy it if it {is>were} cheaper.
What {will>would} you do if you lost your phone?`), k: { n: 'The marshmallow test', p: ['A child sits in a room with one marshmallow.', '“You can eat it now,” says the researcher, “but if you wait fifteen minutes, you will get two.”', 'This famous experiment began at Stanford around 1970.', 'At first, researchers thought that children who waited would do better in life.', 'Later studies with more children found a much smaller effect.', 'A child’s family situation seemed to be more important than patience.', 'After all, if promises are often broken in your life, eating the marshmallow now is a smart choice.'], q: [['What did children get if they waited?', 'A second marshmallow', 'Fifteen dollars', 'A longer break'], ['What did later studies show?', 'The effect was smaller.', 'Waiting is dangerous.', 'Children dislike sweets.'], ['Why might eating it immediately be smart?', 'Promises are not always kept.', 'It tastes better fresh.', 'The room is cold.']] } },
  { id: 'a-ilmu', j: 'smp', lanjut: 1, e: 'Science and discovery', i: '🔬', w: '#00a8a8', d: t(`experiment|a test to find out if an idea is true|We did an [experiment] with light and plants.|theory|device
theory|an idea that explains how something works|Einstein’s [theory] changed the way we see time.|device|sample
device|a machine or tool made for a special purpose|A thermometer is a [device] that measures heat.|theory|result
result|what happens because of something|The [result] surprised all the scientists.|device|sample
to discover|to find something that nobody knew before|They hope to [discover] a new planet.|invent|measure
to invent|to create something new|Who helped to [invent] the telephone?|discover|measure
to measure|to find the size or amount of something|Use a ruler to [measure] the line.|discover|prove
to prove|to show that something is definitely true|Can you [prove] that you were at home?|measure|invent
accurate|correct in every detail|This clock is very [accurate].|curious|careless
curious|wanting to know more about things|She is [curious]. She always asks why.|accurate|careless`), tip: ['Who, which, where', 'Relative clauses add information: a person <b>who</b> …, a thing <b>which</b> or <b>that</b> …, a place <b>where</b> …. The scientist <b>who</b> found it was only twenty.'], s: t(`She is the scientist [who] found the cure.|which|where
This is the lab [where] they work.|which|who
A telescope is a tool [that] shows distant stars.|who|where
The man [whose] car broke down called us.|who|which
I like teachers [who] tell stories.|which|whose
The book [which] you lent me was great.|who|where`), x: t(`The girl {which>who} won the prize is my sister.
This is the city {which>where} I was born.
He is a man {who>whose} ideas changed the world.
The phone {who>that} I bought is broken.`), k: { n: 'The woman who mapped the ocean floor', p: ['In the 1950s, most scientists believed that the bottom of the sea was flat.', 'Marie Tharp was not allowed on the research ships because she was a woman.', 'So she stayed in the office and turned thousands of numbers into maps.', 'She noticed a deep valley in the middle of the Atlantic Ocean.', 'It suggested that the continents were slowly moving apart.', 'Her colleague called the idea “girl talk” at first.', 'But she was right, and her maps helped to change the way we understand the Earth.'], q: [['Why didn’t Marie Tharp work on the ships?', 'Women were not allowed.', 'She was afraid of water.', 'She was too young.'], ['What did she find?', 'A valley under the ocean', 'A new continent', 'A lost ship'], ['What did her maps help to show?', 'Continents move.', 'The sea floor is flat.', 'The sea is warm.']] } },
  { id: 'a-budaya', j: 'smp', lanjut: 1, e: 'Culture and travel', i: '🧳', w: '#d9822b', d: t(`custom|something people in a place usually do|Taking off your shoes is a [custom] in many homes.|border|luggage
tradition|something people have done for a long time|It is a family [tradition] to cook together.|border|destination
border|the line between two countries|We showed our passports at the [border].|custom|souvenir
destination|the place you are travelling to|After ten hours we reached our [destination].|tradition|custom
luggage|bags you take when you travel|My [luggage] arrived a day after me.|border|custom
abroad|in or to another country|She is studying [abroad], in Germany.|local|crowded
local|from the area you are talking about|We tried the [local] food at the market.|abroad|foreign
polite|behaving well and with respect|In Japan it is [polite] to bow.|rude|crowded
rude|not showing respect for other people|It is [rude] to look at your phone while someone is talking.|polite|local
to look forward to|to feel happy about something in the future|I [look forward to] seeing you next week.|get used to|give up`), tip: ['Doing or to do?', 'After <b>enjoy, finish, avoid, mind</b> use <b>-ing</b>: I enjoy travel<b>ling</b>. After <b>want, hope, decide, plan</b> use <b>to</b>: I want <b>to</b> travel. After a preposition always <b>-ing</b>: good at danc<b>ing</b>.'], s: t(`I enjoy [meeting] new people.|meet|to meet
We decided [to stay] another day.|staying|stay
She is good at [learning] languages.|learn|to learn
Do you mind [opening] the window?|to open|open
They hope [to visit] Egypt next year.|visiting|visit
He avoided [answering] my question.|to answer|answer`), x: t(`I want {going>to go} to the museum.
She enjoys {to cook>cooking} for her friends.
I look forward to {see>seeing} you.
He finished {to write>writing} the letter.`), k: { n: 'Lost in translation', p: ['When companies sell their products abroad, names can cause problems.', 'A name that sounds elegant in one language may be funny or rude in another.', 'Gestures are difficult too.', 'In most countries, nodding your head means yes.', 'In Bulgaria, however, it traditionally means no.', 'Travellers make mistakes like these every day, and most people simply laugh and help.', 'Being polite and curious matters more than being perfect.'], q: [['What can go wrong with a product name?', 'It may sound rude in another language.', 'It may be too long.', 'It may be too expensive.'], ['What does nodding traditionally mean in Bulgaria?', 'No', 'Yes', 'Thank you'], ['What is the writer’s advice?', 'Be polite and curious.', 'Never use gestures.', 'Stay at home.']] } },
  { id: 'a-belajar', j: 'smp', lanjut: 1, e: 'Learning and exams', i: '🎯', w: '#5b6cf0', d: t(`goal|something you want to do or reach|My [goal] is to speak without stopping.|mistake|degree
progress|when you get better step by step|You have made great [progress] this year.|failure|degree
degree|what you get when you finish university|He has a [degree] in history.|progress|goal
scholarship|money that helps a good student to study|She won a [scholarship] to study in Australia.|mistake|progress
to revise|to study again before a test|I need to [revise] for tomorrow’s exam.|give up|achieve
to achieve|to reach something after hard work|You can [achieve] a lot in one year.|revise|give up
to improve|to become better, or make something better|Reading will [improve] your vocabulary.|give up|achieve
to give up|to stop trying|Don’t [give up]! You are almost there.|revise|improve
to concentrate|to give all your attention to one thing|I can’t [concentrate] with the music on.|achieve|improve
confident|sure about yourself and what you can do|Practice made her more [confident].|nervous|careless`), tip: ['What did they say?', 'When you report words, the verb goes one step back: “I <b>am</b> tired” becomes She said (that) she <b>was</b> tired. “I <b>will</b> call” becomes He said he <b>would</b> call. <b>say</b> something, <b>tell</b> someone.'], s: t(`She said that she [was] tired.|is|be
He [told] me that he was busy.|said|spoke
They said they [would] call us later.|will|are
She asked me where I [lived].|do live|living
He said he [had] lost his keys.|has|have
The teacher told us [to] be quiet.|that|for`), x: t(`He {said>told} me that he was ill.
She said that she {will>would} come later.
I told {to>—} her that I was sorry.
She {told>said} that she was hungry.`), k: { n: 'Study less, remember more', p: ['Many students read their notes again and again the night before an exam.', 'It feels useful, but most of it disappears within days.', 'Researchers suggest two better methods.', 'First, test yourself: close the book and try to remember.', 'Second, spread your learning over time.', 'Twenty minutes on five different days works better than one hundred minutes on one day.', 'Forgetting a little between sessions is not a failure; it is exactly what makes your memory stronger.'], q: [['What do many students do before an exam?', 'Read their notes many times', 'Test themselves', 'Sleep more'], ['Which plan is better, according to the text?', 'Twenty minutes on five days', 'One hundred minutes at once', 'Only the night before'], ['Why is forgetting a little useful?', 'It makes memory stronger.', 'It saves time.', 'It is relaxing.']] } }];
// cities on the map: name, picture, longitude, latitude, two short facts
export const KOTA = t(`Tokyo|🗼|139.7|35.7|Shinjuku Station in Tokyo is one of the busiest train stations in the world.|Millions of people pass through it every day.
London|🎡|-0.1|51.5|The London Underground opened in 1863.|It was the first underground railway in the world.
Nairobi|🦁|36.8|-1.3|Nairobi has a national park right next to the city.|You can see lions with tall buildings behind them.
New York|🗽|-74|40.7|The Statue of Liberty was a gift from France.|It arrived in New York in 1885, in hundreds of pieces.
Yogyakarta|🌋|110.4|-7.8|The temple of Borobudur, near Yogyakarta, is more than a thousand years old.|It was built with about two million blocks of stone.
Paris|🥐|2.35|48.9|The Eiffel Tower is taller in summer.|The metal gets warm and grows by a few centimetres.
Cape Town|🐧|18.4|-33.9|Near Cape Town, you can walk close to wild penguins.|They live on a beach called Boulders.
La Paz|🚡|-68.1|-16.5|In La Paz, many people go to work by cable car.|The city is more than 3,600 metres above the sea.
Seoul|🎧|127|37.6|In 2005, Seoul opened a stream where a big road used to be.|Today people sit there and put their feet in the water.
Istanbul|🐈|29|41|Istanbul lies on two continents.|You can have breakfast in Asia and lunch in Europe.
Sydney|🦘|151.2|-33.9|The roof of the Sydney Opera House has more than one million tiles.|The design won a competition in 1957.
Mexico City|🌮|-99.1|19.4|Mexico City was built on an old lake.|Some parts of the city sink a little every year.
Reykjavik|♨️|-21.9|64.1|Homes in Reykjavik are heated with hot water from under the ground.|In December there are only about four hours of daylight.
Mumbai|🎬|72.9|19.1|Mumbai is the home of Bollywood.|Its studios make hundreds of films every year.
Amsterdam|🚲|4.9|52.4|There are more bicycles than people in Amsterdam.|Thousands of them fall into the canals every year.
Cairo|🐫|31.2|30|The Great Pyramid stands at the edge of Cairo.|It was the tallest building in the world for thousands of years.
San Francisco|🌉|-122.4|37.8|The Golden Gate Bridge is not gold.|It is painted orange, so ships can see it in the fog.
Singapore|🌿|103.8|1.35|Singapore is a city and a country at the same time.|Many of its buildings have gardens on the roof.
Rio de Janeiro|⚽|-43.2|-22.9|Rio de Janeiro has a huge forest inside the city.|People planted much of it by hand in the 1860s.
Venice|🛶|12.3|45.4|Venice is built on more than one hundred small islands.|There are no cars in the old city, only boats.
Dubai|🏙️|55.3|25.2|The Burj Khalifa in Dubai is 828 metres tall.|It has more than 160 floors.
Vancouver|🏔️|-123.1|49.3|In Vancouver, you can ski in the morning.|In the afternoon, you can walk along the beach.
Bangkok|🛺|100.5|13.75|The full name of Bangkok in Thai has more than 160 letters.|It is the longest place name in the world.
Auckland|⛵|174.8|-36.8|Auckland is built on about fifty old volcanoes.|You can walk to the top of many of them.`);
// talks: [question, [answer, picture, reaction]...]
export const OBROLAN_R = [
  { id: 'r-klub', j: 'smp', n: 'Joining a club', w: '#6c5ce7', h: [['Hey! Are you going to join a club this year?', [['Yes, I want to join the drama club.', '🎭', 'Cool! You are good at making people laugh.'], ['Maybe. What clubs are there?', '🤔', 'Lots! Music, chess, football and coding.'], ['I don’t think so. I’m too busy.', '📚', 'I understand. But one afternoon a week is not much.']]], ['The first meeting is on Thursday. Can you come?', [['Sure! What time does it start?', '⏰', 'At half past three, in room twelve.'], ['Sorry, I have training on Thursdays.', '🏀', 'No problem. I will tell you all about it.'], ['I’m a bit nervous. Will you come with me?', '😬', 'Of course! We can go together.']]], ['Should I bring anything?', [['Just bring a pen and a good mood.', '🖊️', 'Ha! I can do that.'], ['I’m not sure. Let’s ask the teacher.', '👩🏽‍🏫', 'Good idea. She is over there.'], ['Bring some snacks for everyone!', '🍪', 'Now I really want to go!']]]] },
  { id: 'r-kafe', j: 'smp', n: 'At the café', w: '#e17055', h: [['Hi! What can I get you?', [['Could I have a hot chocolate, please?', '☕', 'Sure. Small or large?'], ['I’d like a sandwich and some water.', '🥪', 'Good choice. The bread is fresh.'], ['What do you recommend?', '🍰', 'The carrot cake. I made it this morning!']]], ['Is it for here or to take away?', [['For here, please.', '🪑', 'Great. Take any table you like.'], ['To take away, please.', '🛍️', 'No problem. It will be ready in five minutes.']]], ['That is six dollars. How would you like to pay?', [['In cash. Here you are.', '💵', 'Thank you. Here is your change.'], ['Can I pay by card?', '💳', 'Of course. Just tap it here.'], ['Oh no, I left my money at home!', '😱', 'Don’t worry. You can pay tomorrow.']]]] },
  { id: 'r-tersesat', j: 'smp', n: 'Lost in the city', w: '#0984e3', h: [['You look lost. Do you need any help?', [['Yes, please. How do I get to the museum?', '🏛️', 'It is not far. You can walk there.'], ['I’m looking for the train station.', '🚉', 'It is just behind that tall building.'], ['My phone is dead and I need a map.', '🔋', 'No problem. I can draw one for you.']]], ['Go straight on and turn left at the bank. Is that clear?', [['Sorry, could you repeat that?', '👂🏽', 'Of course. Straight on, then left at the bank.'], ['Left at the bank. Got it!', '👍🏽', 'Exactly! You will see it on your right.']]], ['Is this your first time here?', [['Yes, and I already love this city.', '😍', 'Great! You must try the food market.'], ['No, but I always get lost.', '😅', 'Me too, and I live here!']]]] },
  { id: 'a-wawancara', j: 'smp', lanjut: 1, n: 'A job interview', w: '#00a8a8', h: [['Thanks for coming. Could you tell me about yourself?', [['I’m a student and I love working with people.', '🤝', 'That is exactly what we need here.'], ['I’m organised, and I learn quickly.', '📋', 'Good. Can you give me an example later?'], ['To be honest, I’m a little nervous.', '😅', 'That is normal. Take your time.']]], ['Have you ever worked in a team?', [['Yes, I organised a school event with five friends.', '🎪', 'Impressive! That is not easy.'], ['I play football, so teamwork is everything.', '⚽', 'Sport teaches a lot, doesn’t it?'], ['Not at work, but I’ve done many group projects.', '🧩', 'That counts too.']]], ['What would you do if a customer was angry?', [['I would stay calm and listen first.', '😌', 'Excellent answer. Listening solves most problems.'], ['I would apologise and ask a colleague for help.', '🙏🏽', 'Good. It is smart to ask for help.']]], ['Do you have any questions for me?', [['Yes. What does a normal day look like?', '📅', 'Great question. No two days are the same!'], ['When will I hear from you?', '📞', 'We will call you by Friday.']]]] },
  { id: 'a-debat', j: 'smp', lanjut: 1, n: 'A friendly debate', w: '#6c5ce7', h: [['I think school should start at ten. Do you agree?', [['Absolutely! Teenagers need more sleep.', '😴', 'Right? Science is on our side.'], ['I see your point, but we would finish later.', '🕔', 'Hmm, that is true. No time for sport.'], ['I disagree. It would be hard for parents.', '👨‍👩‍👧', 'Fair point. They have to go to work.']]], ['So what would be a good compromise?', [['We could start at half past eight.', '⏰', 'I could live with that.'], ['Maybe only exams should start later.', '📝', 'Interesting. I never thought of that.']]], ['Would you say this to the head teacher?', [['Yes, if we had some evidence.', '📊', 'Then let’s do some research together.'], ['I’m not brave enough. You do it!', '😬', 'Ha! Okay, but you write the speech.']]]] },
  { id: 'a-rencana', j: 'smp', lanjut: 1, n: 'After graduation', w: '#e84393', h: [['Have you decided what to do after school?', [['I’m going to apply to university.', '🎓', 'Nice! What do you want to study?'], ['I’d like to work for a year first.', '💼', 'Smart. You will learn a lot about yourself.'], ['Not yet, and it stresses me out.', '😵‍💫', 'You are not alone. Most of us have no idea.']]], ['If money didn’t matter, what would you do?', [['I would travel around the world.', '🌍', 'Take me with you!'], ['I would start my own business.', '🚀', 'I believe you would be great at it.'], ['I would make music all day.', '🎸', 'I would buy a ticket to your concert.']]], ['Will we still be friends in ten years?', [['Of course! You can’t get rid of me.', '😄', 'Ha! I was hoping you would say that.'], ['I hope so. Let’s promise to call.', '🤙🏽', 'Deal. Every Sunday, no excuses.']]]] }];
