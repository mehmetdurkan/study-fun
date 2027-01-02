// Daily STAAR questions for Mina (grade 4). One per day, shown by assets/staar.js at the end of her pages.
// Original questions written in the STAAR formats (multiple choice, "select TWO", type-in, Part A/Part B),
// one TEKS each. Add new days at the END. Fields: see assets/staar.js.
window.STAAR_ITEMS = [
{id:'m1118', date:'2026-11-18', subject:'math', teks:'4.2B', level:'easy', type:'mc',
 q:'Which shows 40,306 in expanded notation?',
 o:['40,000 + 300 + 6','4,000 + 300 + 6','40,000 + 3,000 + 6','400 + 30 + 6'], a:0,
 why:'40,306 has a 4 in the ten-thousands place (40,000), a 0 in the thousands place, a 3 in the hundreds place (300), a 0 in the tens place and a 6 in the ones place.'},

{id:'r1119', date:'2026-11-19', subject:'reading', teks:'4.3B', level:'easy', type:'mc',
 title:'The Long Trail',
 passage:'The hikers had climbed since sunrise. By noon, their legs ached and their backpacks felt like bricks. They were so weary that they sat down on a fallen log and did not move for a long time.',
 q:'What does the word weary mean in this paragraph?',
 o:['Excited','Very tired','Lost','Hungry'], a:1,
 why:'Clues: their legs ached, the packs felt like bricks, and they sat without moving. Those details show they were very tired.'},

{id:'m1120', date:'2026-11-20', subject:'math', teks:'4.4D', level:'challenge', type:'multi',
 q:'A school orders 6 boxes of markers. Each box has 24 markers. Which TWO expressions can be used to find the total number of markers? Select TWO correct answers.',
 o:['6 × 24','(6 × 20) + (6 × 4)','6 + 24','24 − 6','(6 × 2) + (6 × 4)'], a:[0,1],
 why:'6 groups of 24 is 6 × 24 = 144. Breaking 24 into 20 + 4 gives (6 × 20) + (6 × 4) = 120 + 24 = 144. The last choice uses 2 instead of 20, so it is too small.'},

{id:'r1121', date:'2026-11-21', subject:'reading', teks:'4.8A', level:'challenge', type:'ab',
 title:'Leo’s Garden', numbered:true,
 passage:'Leo pushed six bean seeds into the soil and waited.\nA week went by, and nothing came up. Leo poked the dirt with his finger. It was dry and hard, like a cracker.\n“I forgot to water them,” he groaned.\nThat night, Leo made a chart and taped it to the fridge. Every morning he watered the pot and drew a check mark.\nTen days later, two tiny green loops pushed up through the soil. Leo smiled and drew a star next to his check marks.',
 parts:[
  {q:'What lesson does Leo learn in the story?',
   o:['Gardens are too hard for kids.','Taking care of something every day helps it grow.','Seeds grow best without any help.','Charts are more fun than plants.'], a:1},
  {q:'Which sentence from the story best supports the answer to Part A?',
   o:['Leo pushed six bean seeds into the soil and waited.','It was dry and hard, like a cracker.','Every morning he watered the pot and drew a check mark.','Leo smiled and drew a star next to his check marks.'], a:2}
 ],
 why:'Leo’s seeds only sprouted after he watered them every day. The sentence about watering every morning shows the lesson best.'},

{id:'m1122', date:'2026-11-22', subject:'math', teks:'4.4A', level:'easy', type:'entry',
 q:'The library had 3,425 books. It got 1,580 new books. How many books does the library have now? Type your answer.',
 a:'5005',
 why:'3,425 + 1,580: 5 + 0 = 5 ones, 2 + 8 = 10 tens (write 0, carry 1), 4 + 5 + 1 = 10 hundreds (write 0, carry 1), 3 + 1 + 1 = 5 thousands. The answer is 5,005.'},

{id:'r1123', date:'2026-11-23', subject:'reading', teks:'4.11D', level:'easy', type:'mc',
 q:'Read this sentence from a student’s story: “Me and my sister walks to school every day.” What is the correct way to write this sentence?',
 o:['My sister and I walk to school every day.','Me and my sister walk to school every day.','My sister and me walks to school every day.','I and my sister walks to school every day.'], a:0,
 why:'Use “I” when you are doing the action, and name the other person first: “My sister and I.” Two people means the verb is “walk,” not “walks.”'},

{id:'m1124', date:'2026-11-24', subject:'math', teks:'4.3D', level:'challenge', type:'mc',
 q:'Which comparison is true?',
 o:['3/4 < 2/3','5/8 > 1/2','2/6 > 1/2','4/10 = 1/2'], a:1,
 why:'Compare each fraction to 1/2. Half of 8 is 4, so 5/8 is more than 1/2. 3/4 is bigger than 2/3, 2/6 is less than 1/2, and 4/10 is less than 5/10.'},

{id:'r1125', date:'2026-11-25', subject:'reading', teks:'4.9D', level:'easy', type:'mc',
 title:'Armored Diggers',
 passage:'Nine-banded armadillos live all across Texas. Their backs are covered with hard, bony plates that work like armor. Armadillos have strong claws for digging up insects to eat. When they need to cross a stream, they can hold their breath for about six minutes and walk along the bottom.',
 q:'What is the central idea of this paragraph?',
 o:['Armadillos have special body parts that help them survive.','Armadillos live only near streams.','Armadillos eat mostly plants.','Armadillos cannot get across water.'], a:0,
 why:'Every detail (the armor, the digging claws, holding their breath) shows a body part or skill that helps armadillos survive.'},

{id:'m1126', date:'2026-11-26', subject:'math', teks:'4.5D', level:'challenge', type:'entry',
 q:'A garden is shaped like a rectangle. It is 9 feet long and 4 feet wide. What is the perimeter of the garden in feet? Type your answer.',
 a:'26',
 why:'Perimeter is the distance around: 9 + 4 + 9 + 4 = 26 feet. (Area would be 9 × 4 = 36 square feet, a different question.)'},

{id:'m1127', date:'2026-11-27', subject:'math', teks:'4.2G', level:'challenge', type:'multi',
 q:'Which TWO numbers have the same value as 7/10? Select TWO correct answers.',
 o:['0.7','0.07','70/100','7.10'], a:[0,2],
 why:'7/10 means seven tenths, which is written 0.7. Seven tenths is the same as seventy hundredths, 70/100. 0.07 is only seven hundredths.'},

{id:'r1128', date:'2026-11-28', subject:'reading', teks:'4.9D', level:'easy', type:'mc',
 title:'Bessie Coleman',
 passage:'Bessie Coleman was born in Texas in 1892. As a girl, she picked cotton and walked a long way to a one-room school. She dreamed of flying airplanes, but no flight school in America would teach her. Bessie did not give up. She learned French, sailed to France, and earned her pilot’s license in 1921. She became the first African American woman to earn a pilot’s license.',
 q:'What is the central idea of the paragraph?',
 o:['Bessie Coleman worked hard to reach her dream of flying.','Bessie Coleman picked cotton in Texas.','France has many flight schools.','Airplanes were new in 1921.'], a:0,
 why:'Most details show Bessie facing a problem and not giving up until she could fly. The other choices are small details, not the main idea.'},

{id:'m1129', date:'2026-11-29', subject:'math', teks:'4.2H', level:'challenge', type:'mc',
 q:'A number line goes from 0.30 to 0.40. It is divided into 10 equal parts. Point P is on the 4th mark after 0.30. What decimal is at point P?',
 o:['0.34','0.38','3.4','0.43'], a:0,
 why:'From 0.30 to 0.40 is 10 hundredths, so each mark is 1 hundredth. Four marks after 0.30 is 0.34.'},

{id:'r1130', date:'2026-11-30', subject:'reading', teks:'4.11D', level:'easy', type:'mc',
 q:'Which sentence uses capital letters correctly?',
 o:['In 1836, texans signed the texas declaration of independence.','In 1836, Texans signed the Texas declaration of independence.','In 1836, Texans signed the Texas Declaration of Independence.','in 1836, Texans Signed the Texas Declaration of Independence.'], a:2,
 why:'The name of a historic document gets capital letters on its important words: Texas Declaration of Independence. Texans is a proper noun, and the first word of a sentence is capitalized. Signed is not a name.'},

{id:'m1201', date:'2026-12-01', subject:'math', teks:'4.2F', level:'challenge', type:'multi',
 q:'Which TWO decimals are greater than 0.6? Select TWO correct answers.',
 o:['0.59','0.62','0.06','0.7','0.506'], a:[1,3],
 why:'Think in hundredths: 0.6 = 0.60. 0.62 and 0.70 are more than 0.60. 0.59, 0.06 and 0.506 are all less.'},

{id:'r1202', date:'2026-12-02', subject:'reading', teks:'4.9D', level:'challenge', type:'ab',
 title:'Ice Cream in a Bag', numbered:true,
 passage:'Making ice cream in a bag is easy and fun.\nFirst, pour one cup of milk, a spoon of sugar and a little vanilla into a small zip bag.\nNext, fill a big bag with ice and six spoons of salt.\nThen put the small bag inside the big bag and seal both bags tightly.\nFinally, shake the bags for five minutes. Your ice cream is ready!',
 parts:[
  {q:'How is the passage organized?',
   o:['Compare and contrast','Steps in order','Problem and solution','Cause and effect'], a:1},
  {q:'Which words from the passage best support the answer to Part A?',
   o:['easy and fun','milk, sugar and vanilla','First, Next, Then, Finally','ice and six spoons of salt'], a:2}
 ],
 why:'The passage tells how to do something one step at a time. Signal words like First, Next, Then and Finally show the steps in order.'},

{id:'m1203', date:'2026-12-03', subject:'math', teks:'4.4C', level:'challenge', type:'entry',
 q:'A ski lift carries 24 people on each trip. It makes 15 trips in the morning. How many people does the lift carry in the morning? Type your answer.',
 a:'360',
 why:'24 × 15: 24 × 10 = 240 and 24 × 5 = 120. 240 + 120 = 360 people.'},

{id:'r1204', date:'2026-12-04', subject:'reading', teks:'4.9D', level:'easy', type:'multi',
 q:'A student is reading a book about the life of Sam Houston. Which TWO parts of the book would help the student quickly find the year of the Battle of San Jacinto? Select TWO correct answers.',
 o:['A timeline of his life','The index','The cover picture','A poem about Texas','The author’s thank-you note'], a:[0,1],
 why:'A timeline lists dates and events in order. The index tells which page talks about San Jacinto. The other parts do not help find a date quickly.'},

{id:'m1205', date:'2026-12-05', subject:'math', teks:'4.3E', level:'easy', type:'mc',
 q:'Ava ate 2/8 of a pizza. Ben ate 3/8 of the same pizza. What fraction of the pizza did they eat in all?',
 o:['5/16','5/8','1/8','6/8'], a:1,
 why:'The pieces are the same size (eighths), so add the tops: 2 + 3 = 5. Together they ate 5/8. The bottom number stays 8.'},

{id:'r1206', date:'2026-12-06', subject:'reading', teks:'4.3B', level:'easy', type:'mc',
 title:'The New Puppy',
 passage:'The puppy was so timid that it hid under the bed whenever visitors came. It would only peek out when the house was quiet again.',
 q:'What does the word timid mean in this paragraph?',
 o:['Brave','Shy and easily scared','Sleepy','Noisy'], a:1,
 why:'Clues: the puppy hid when visitors came and only peeked out when it was quiet. That shows it was shy and easily scared.'},

{id:'m1207', date:'2026-12-07', subject:'math', teks:'4.5D', level:'easy', type:'entry',
 q:'Leo puts a fence around a square dog pen. Each side of the pen is 7 meters long. How many meters of fence does Leo need? Type your answer.',
 a:'28',
 why:'A square has 4 equal sides. Perimeter = 4 × 7 = 28 meters, or 7 + 7 + 7 + 7 = 28.'},

{id:'r1208', date:'2026-12-08', subject:'reading', teks:'4.11D', level:'easy', type:'mc',
 q:'Which sentence is written correctly?',
 o:['The dogs runs fast.','The dog run fast.','The dogs run fast.','The dog are running fast.'], a:2,
 why:'Dogs is plural, so it goes with run (no s). One dog would go with runs or is running.'},

{id:'m1209', date:'2026-12-09', subject:'math', teks:'4.4F', level:'challenge', type:'entry',
 q:'Four friends share 96 stickers equally. How many stickers does each friend get? Type your answer.',
 a:'24',
 why:'96 ÷ 4: 80 ÷ 4 = 20 and 16 ÷ 4 = 4, so 20 + 4 = 24. Check: 4 × 24 = 96.'},

{id:'r1210', date:'2026-12-10', subject:'reading', teks:'4.6F', level:'easy', type:'mc',
 title:'Cloudy Morning',
 passage:'Maya grabbed her umbrella and rain boots before she left. She looked up at the dark gray clouds and frowned.',
 q:'What can the reader infer from this paragraph?',
 o:['Maya is going swimming.','It will probably rain soon.','Maya lost her shoes.','It is a hot, sunny day.'], a:1,
 why:'The umbrella, rain boots and dark gray clouds are clues that rain is coming, even though the paragraph never says it.'},

{id:'m1211', date:'2026-12-11', subject:'math', teks:'4.2D', level:'easy', type:'multi',
 q:'Which TWO numbers round to 500 when rounded to the nearest hundred? Select TWO correct answers.',
 o:['452','549','551','449','650'], a:[0,1],
 why:'Look at the tens digit. 452 and 549 are closer to 500. 551 rounds up to 600, 449 rounds down to 400, and 650 rounds to 700.'},

{id:'r1212', date:'2026-12-12', subject:'reading', teks:'4.9D', level:'easy', type:'mc',
 title:'Owls at Night',
 passage:'Owls hunt at night. Their large eyes help them see in the dark. Their soft feathers let them fly without making noise. Their sharp hearing helps them find mice hiding under leaves.',
 q:'What is the central idea of this paragraph?',
 o:['Owls have soft feathers.','Owls have body parts that help them hunt at night.','Mice hide under leaves.','Owls sleep during the day.'], a:1,
 why:'Every sentence tells about a body part (eyes, feathers, hearing) that helps owls hunt at night. That is the big idea the details support.'},

{id:'m1213', date:'2026-12-13', subject:'math', teks:'4.2G', level:'easy', type:'mc',
 q:'Which decimal is equal to the fraction 7/10?',
 o:['7.10','0.07','0.7','70.0'], a:2,
 why:'7/10 means 7 tenths. In decimal form, 7 tenths is 0.7 (the 7 is in the tenths place).'},

{id:'r1214', date:'2026-12-14', subject:'reading', teks:'4.11D', level:'easy', type:'mc',
 q:'Read the sentence: "Our class visited austin, texas, on a field trip." Which correction is needed?',
 o:['Change "class" to "Class"','Change "austin, texas" to "Austin, Texas"','Change "field trip" to "Field Trip"','No correction is needed'], a:1,
 why:'Names of cities and states are proper nouns, so they start with capital letters: Austin, Texas.'},

{id:'m1215', date:'2026-12-15', subject:'math', teks:'4.2E', level:'challenge', type:'entry',
 q:'A hundredths grid has 100 squares. Lily shades 36 of the squares. What decimal names the shaded part? Type your answer.',
 a:'0.36',
 why:'36 out of 100 squares is 36 hundredths, written 0.36.'},

{id:'r1216', date:'2026-12-16', subject:'reading', teks:'4.6F', level:'challenge', type:'ab',
 title:'The Science Fair',
 passage:'Jamal set up his volcano and stepped back. His hands shook a little as the judges walked toward his table. He took a deep breath, smiled, and began to explain how it worked.',
 parts:[
  {q:'How does Jamal MOST LIKELY feel when the judges walk toward him?',
   o:['Bored','Nervous','Angry','Sleepy'], a:1},
  {q:'Which detail BEST supports the answer to Part A?',
   o:['He set up his volcano.','His hands shook a little.','The judges walked toward his table.','He explained how it worked.'], a:1}
 ],
 why:'Shaking hands are a clue that Jamal feels nervous. He takes a deep breath to calm down before he starts.'},

{id:'m1217', date:'2026-12-17', subject:'math', teks:'4.2F', level:'easy', type:'multi',
 q:'Which TWO decimals are greater than 0.5? Select TWO correct answers.',
 o:['0.45','0.62','0.09','0.8','0.38'], a:[1,3],
 why:'Compare tenths first. 0.62 has 6 tenths and 0.8 has 8 tenths, both more than 5 tenths. 0.45, 0.09 and 0.38 have fewer than 5 tenths.'},

{id:'r1218', date:'2026-12-18', subject:'reading', teks:'4.3B', level:'easy', type:'mc',
 title:'Snow Day',
 passage:'The snow was so deep that the road was impassable. No cars could get through, so the school buses stayed home.',
 q:'What does the word impassable mean in this paragraph?',
 o:['Very cold','Not able to be traveled on','Covered in ice skaters','Easy to drive on'], a:1,
 why:'The clue is "No cars could get through." Impassable means you cannot pass along it.'},

{id:'m1219', date:'2026-12-19', subject:'math', teks:'4.10A', level:'easy', type:'mc',
 q:'The Lopez family pays $45 every month for internet. The amount is the same each month. What kind of expense is this?',
 o:['A fixed expense','A variable expense','A profit','A savings account'], a:0,
 why:'An expense that stays the same each time is a fixed expense. An expense that changes, like groceries, is variable.'},

{id:'r1220', date:'2026-12-20', subject:'reading', teks:'4.9D', level:'easy', type:'mc',
 title:'Winter Birds',
 passage:'Many birds fly south when winter comes. Food is hard to find in the cold north. Warmer places have more seeds and insects. Flying south helps these birds survive the winter.',
 q:'What is the main idea of this paragraph?',
 o:['Insects live in warm places.','Some birds fly south in winter to find food and stay alive.','The north is very cold.','Birds eat seeds.'], a:1,
 why:'Every sentence explains why birds fly south: the north has little food, and the south has more. That is the main idea.'},

{id:'m1221', date:'2026-12-21', subject:'math', teks:'4.10B', level:'challenge', type:'entry',
 q:'Ava sells 12 bracelets for $3 each. Her beads and string cost $14 in all. What is her profit, in dollars? Type your answer.',
 a:'22',
 why:'She earns 12 × $3 = $36. Profit is money earned minus costs: $36 − $14 = $22.'},

{id:'r1222', date:'2026-12-22', subject:'reading', teks:'4.11D', level:'easy', type:'mc',
 q:'Read the sentence: "On december 24 we will visit grandma at her house." Which correction is needed?',
 o:['Change "december" to "December"','Change "visit" to "Visit"','Change "house" to "House"','No correction is needed'], a:0,
 why:'Months of the year are proper nouns, so December needs a capital D.'},

{id:'m1223', date:'2026-12-23', subject:'math', teks:'4.2B', level:'easy', type:'multi',
 q:'Which TWO ways show the number 5.47? Select TWO correct answers.',
 o:['5 + 0.4 + 0.07','5 + 4 + 7','5 + 0.47','0.5 + 0.4 + 0.7','54 + 0.7'], a:[0,2],
 why:'5.47 is 5 ones, 4 tenths and 7 hundredths: 5 + 0.4 + 0.07. Since 0.4 + 0.07 = 0.47, 5 + 0.47 also equals 5.47.'},

{id:'r1224', date:'2026-12-24', subject:'reading', teks:'4.6F', level:'challenge', type:'ab',
 title:'The Gift',
 passage:'Sofia had saved her allowance for weeks. At the store, she walked right past the toys and picked out a warm scarf. "Grandpa is always cold on his walks," she said as she paid.',
 parts:[
  {q:'What can the reader infer about Sofia?',
   o:['She does not like toys.','She thinks about other people.','She forgot her money.','She is always cold.'], a:1},
  {q:'Which detail BEST supports the answer to Part A?',
   o:['She had saved her allowance for weeks.','She walked to the store.','"Grandpa is always cold on his walks."','She paid at the store.'], a:2}
 ],
 why:'Sofia uses her own savings to buy a scarf because Grandpa gets cold. That shows she thinks about other people.'},

{id:'m1225', date:'2026-12-25', subject:'math', teks:'4.10E', level:'easy', type:'mc',
 q:'Mr. Reed needs money to buy a car now and will pay it back over time. Where can he borrow the money?',
 o:['A bank','A library','A post office','A grocery store'], a:0,
 why:'Banks keep money safe, lend money to people, and people pay it back later with interest.'},

{id:'r1226', date:'2026-12-26', subject:'reading', teks:'4.10A', level:'easy', type:'mc',
 title:'Try Ice Skating!',
 passage:'Everyone should try ice skating this winter. It makes your legs strong, and it is a fun way to play with friends. Most rinks even rent skates, so you do not need your own.',
 q:'What is the author\'s purpose in this paragraph?',
 o:['To explain how ice is made','To persuade readers to go ice skating','To tell a story about a lost skate','To describe the history of rinks'], a:1,
 why:'The word "should" and the reasons that follow show the author wants to talk readers into skating. That is persuading.'},

{id:'m1227', date:'2026-12-27', subject:'math', teks:'4.5D', level:'challenge', type:'entry',
 q:'A rectangular ice rink is 24 meters long and 13 meters wide. What is the area of the rink, in square meters? Type your answer.',
 a:'312',
 why:'Area of a rectangle is length × width. 24 × 13 = 24 × 10 + 24 × 3 = 240 + 72 = 312 square meters.'},

{id:'r1228', date:'2026-12-28', subject:'reading', teks:'4.11D', level:'challenge', type:'multi',
 q:'Which TWO are complete sentences with no mistakes? Select TWO correct answers.',
 o:['The puppy chased its tail.','Running across the wet grass.','My cousins plays chess.','We baked bread, and Dad sliced it.','I was hungry I ate a pear.'], a:[0,3],
 why:'"Running across the wet grass" has no subject, "cousins plays" should be "cousins play," and the last one is a run-on. The other two are complete and correct.'},

{id:'m1229', date:'2026-12-29', subject:'math', teks:'4.3E', level:'easy', type:'mc',
 q:'Ben ate 3/8 of a pie. Kim ate 2/8 of the same pie. What fraction of the pie did they eat together?',
 o:['5/16','1/8','5/8','6/8'], a:2,
 why:'The pieces are the same size (eighths), so add only the top numbers: 3 + 2 = 5. They ate 5/8 of the pie.'},

{id:'r1230', date:'2026-12-30', subject:'reading', teks:'4.9D', level:'challenge', type:'ab',
 title:'Frogs and Toads',
 passage:'Frogs and toads are both amphibians, and both lay eggs in water. However, they are not the same. Most frogs have smooth, wet skin and long legs for jumping. Toads usually have dry, bumpy skin and shorter legs for hopping.',
 parts:[
  {q:'How does the author organize the information in this paragraph?',
   o:['By telling events in time order','By comparing and contrasting two animals','By giving a problem and its solution','By listing steps to follow'], a:1},
  {q:'Which word from the paragraph is the BEST clue to the answer in Part A?',
   o:['water','However','jumping','eggs'], a:1}
 ],
 why:'The author tells how frogs and toads are alike, then how they differ. "However" signals the switch to differences.'},

{id:'m1231', date:'2026-12-31', subject:'math', teks:'4.8C', level:'challenge', type:'mc',
 q:'A New Year\'s Eve party starts at 7:45 p.m. and lasts 2 hours 30 minutes. What time does the party end?',
 o:['9:15 p.m.','9:75 p.m.','10:15 p.m.','10:45 p.m.'], a:2,
 why:'7:45 plus 2 hours is 9:45. Add 15 minutes to reach 10:00, then 15 more minutes to reach 10:15 p.m.'},

{id:'r0101', date:'2027-01-01', subject:'reading', teks:'4.3B', level:'easy', type:'mc',
 title:'Camp Night',
 passage:'The family reached the campground just before dark. Dad and Lucy pitched the tent while Mom gathered wood for a fire. Soon everyone had a cozy place to sleep.',
 q:'What does the word pitched mean in this paragraph?',
 o:['Threw a ball','Set up','Sang a high note','Tore apart'], a:1,
 why:'Pitched can mean "threw," but here the family needs a place to sleep. Dad and Lucy set up the tent.'},

{id:'m0102', date:'2027-01-02', subject:'math', teks:'4.4H', level:'challenge', type:'entry',
 q:'Nora has 94 photos. Each page of her album holds 6 photos. What is the fewest pages she needs to hold ALL of her photos? Type your answer.',
 a:'16',
 why:'94 ÷ 6 = 15 with 4 left over. The 4 extra photos need one more page, so she needs 15 + 1 = 16 pages.'},

{id:'r0103', date:'2027-01-03', subject:'reading', teks:'4.3C', level:'easy', type:'mc',
 title:'The Wrong Box',
 passage:'Eli opened the box marked "Puzzles," but it was full of socks. Someone had mislabeled it. He crossed out the old word and wrote the right one.',
 q:'The prefix mis- helps the reader know that mislabeled means',
 o:['labeled again','labeled wrongly','labeled before','not able to be labeled'], a:1,
 why:'The prefix mis- means "wrongly" or "badly." The box said "Puzzles" but held socks, so it was labeled wrongly.'},

{id:'m0104', date:'2027-01-04', subject:'math', teks:'4.3D', level:'challenge', type:'multi',
 q:'Which TWO fraction comparisons are correct? Select TWO correct answers.',
 o:['3/4 > 2/3','1/2 < 3/8','5/6 < 2/3','2/5 < 1/2','3/10 > 1/2'], a:[0,3],
 why:'3/4 = 9/12 and 2/3 = 8/12, so 3/4 is greater. 2/5 = 4/10 and 1/2 = 5/10, so 2/5 is less.'},

{id:'r0105', date:'2027-01-05', subject:'reading', teks:'4.8B', level:'challenge', type:'ab',
 title:'The Solo',
 passage:'On Monday, Priya hid behind the piano when the teacher asked for a singer. Her friend Tess practiced with her every day at recess. On Friday, Priya raised her hand first. "I would like to try the solo," she said with a smile.',
 parts:[
  {q:'How does Priya change from Monday to Friday?',
   o:['She becomes more confident.','She becomes angry at Tess.','She decides to stop singing.','She learns to play the piano.'], a:0},
  {q:'What causes this change?',
   o:['The teacher gives her a prize.','The solo is given to Tess.','Tess practices with her every day.','She hides behind the piano.'], a:2}
 ],
 why:'Priya goes from hiding to raising her hand first. Practicing with Tess every day helped her feel ready.'},

{id:'m0106', date:'2027-01-06', subject:'math', teks:'4.5B', level:'easy', type:'mc',
 q:'A table follows one rule. Input 1 gives output 6. Input 2 gives output 12. Input 3 gives output 18. What output does input 7 give?',
 o:['24','36','42','13'], a:2,
 why:'The rule is multiply the input by 6. So 7 × 6 = 42.'},

{id:'r0107', date:'2027-01-07', subject:'reading', teks:'4.11D', level:'easy', type:'mc',
 q:'Read the sentence: "The wind was strong but we flew our kite anyway." What change should be made?',
 o:['Add a comma after "strong"','Add a comma after "but"','Change "flew" to "flied"','No change is needed'], a:0,
 why:'"The wind was strong" and "we flew our kite anyway" are both complete sentences. When "but" joins them, a comma goes before "but."'},

{id:'m0108', date:'2027-01-08', subject:'math', teks:'4.7E', level:'challenge', type:'entry',
 q:'A right angle is split into two smaller angles. One of the smaller angles measures 35 degrees. How many degrees is the other angle? Type your answer.',
 a:'55',
 why:'A right angle measures 90 degrees. 90 - 35 = 55, so the other angle is 55 degrees.'},

{id:'r0109', date:'2027-01-09', subject:'reading', teks:'4.9B', level:'easy', type:'mc',
 title:'First Frost',
 passage:'The frost is a painter who works in the night,\nBrushing each window with feathers of white.\nBy breakfast the sun tiptoes over the hill\nAnd wipes off the pictures that gleamed on the sill.',
 q:'Why does the poet call the frost a painter?',
 o:['To show that frost comes in many colors','To show that frost leaves pretty designs on the windows','To explain how to paint a window','To tell about an artist who works late'], a:1,
 why:'This is a metaphor. Frost makes feathery white patterns on the glass, just like an artist making pictures.'},

{id:'m0110', date:'2027-01-10', subject:'math', teks:'4.3F', level:'challenge', type:'mc',
 q:'Rosa ran 5/12 of a mile before lunch and 6/12 of a mile after lunch. Which is the BEST estimate of how far she ran in all?',
 o:['About 0 miles','About 1/2 mile','About 1 mile','About 2 miles'], a:2,
 why:'5/12 is close to 1/2, and 6/12 is exactly 1/2. Two halves make 1, so she ran about 1 mile.'},

{id:'r0111', date:'2027-01-11', subject:'reading', teks:'4.3D', level:'easy', type:'mc',
 q:'Read the sentence: "The knight road his horse along the narrow path." Which word is the wrong homophone?',
 o:['knight','road','horse','path'], a:1,
 why:'A road is a street. The word for sitting on a moving horse is "rode." They sound the same but have different meanings.'},

{id:'m0112', date:'2027-01-12', subject:'math', teks:'4.8B', level:'challenge', type:'entry',
 q:'A cooler holds 3 gallons of lemonade. There are 4 quarts in 1 gallon and 4 cups in 1 quart. How many cups of lemonade does the cooler hold? Type your answer.',
 a:'48',
 why:'3 gallons × 4 = 12 quarts. Then 12 quarts × 4 = 48 cups.'},

{id:'r0113', date:'2027-01-13', subject:'reading', teks:'4.9E', level:'challenge', type:'ab',
 title:'A Garden for Our School',
 passage:'Our school should plant a vegetable garden. Students who grow vegetables are more willing to taste them. A garden also gives science classes a place to study insects and soil. Best of all, the extra food could help families in our town.',
 parts:[
  {q:'What is the author\'s claim?',
   o:['Insects live in soil.','The school should plant a vegetable garden.','Vegetables are hard to grow.','Science class should be longer.'], a:1},
  {q:'Which sentence gives a reason that supports the claim?',
   o:['Gardens need sun and water.','Some students bring lunch from home.','Students who grow vegetables are more willing to taste them.','Our school should plant a vegetable garden.'], a:2}
 ],
 why:'The claim is what the author wants you to believe or do. Being more willing to taste vegetables is one reason the author gives.'},

{id:'m0114', date:'2027-01-14', subject:'math', teks:'4.9B', level:'challenge', type:'multi',
 q:'A frequency table shows how long students read last night. 10 minutes: 3 students. 20 minutes: 5 students. 30 minutes: 4 students. Which TWO statements are true? Select TWO correct answers.',
 o:['12 students are in the table','More students read for 30 minutes than for 20 minutes','9 students read for 20 minutes or longer','5 students read for 30 minutes','Only 3 students read for more than 10 minutes'], a:[0,2],
 why:'3 + 5 + 4 = 12 students in all. The 20-minute and 30-minute groups together have 5 + 4 = 9 students.'},

{id:'r0115', date:'2027-01-15', subject:'reading', teks:'4.11C', level:'easy', type:'mc',
 q:'Which sentence BEST combines these ideas? "Maya packed her lunch. Maya packed a book. She did it before the trip."',
 o:['Maya packed her lunch, Maya packed a book before the trip.','Before the trip, Maya packed her lunch and a book.','Maya packed before the trip her lunch and she packed a book too.','Packed her lunch and a book before the trip.'], a:1,
 why:'It joins all three ideas without repeating words, and it is a complete sentence. The first choice is a run-on, and the last one has no subject.'}
];
