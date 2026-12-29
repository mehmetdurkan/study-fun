# Study Fun

Short study activities: quizzes, drills and practice pages.

- `beren/`: activities for B.
- `mina/`: activities for M.

Content is general study material only. No personal details, school names or class materials.

## Every quiz ends with a "Send Dad my score" button

When the quiz is finished, show a big button that opens Messages with the score typed in. The girl picks Dad herself, so the page holds no phone number. Keep this button even with the usage log below.

```js
// iOS/iPadOS wants sms:&body=, everything else sms:?&body=
function smsHref(text){const t=encodeURIComponent(text);const ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);return ios?`sms:&body=${t}`:`sms:?&body=${t}`}
// at the end of the quiz:
document.getElementById('sendScore').href = smsHref(`Mina here! I got ${score}/${total} stars on <Quiz name> 🎉`);
```

```html
<a class="send" id="sendScore" href="#">Send Dad my score</a>
```

Style the button to match the page. Mina's pages: playful, big tap target. Beren's pages: clean and low-key.

## Every page includes the usage log

`assets/log.js` sends one tiny message to Dad's own Google Sheet ("Study pages log", through an Apps Script web app) when a page is opened and when its quiz is finished. It sends only `kid`, `page`, `event` (`open`/`finish`), `score` and `total`. `kid` and `page` come from the URL path (for example `beren/2026-11-11.html` gives `beren`, `2026-11-11`). No cookies, no IDs, no third-party analytics.

```html
<!-- before the page's own script; use ../assets/log.js for pages one folder deep -->
<script src="../../assets/log.js"></script>
```

```js
// where the quiz finishes, next to the "Send Dad my score" code:
if(window.studyLog)studyLog('finish', score, total);
```

The open event is sent automatically on load.

## Friend links (`?who=`)

Friends can use any page with their own link, so their scores don't mix into the girls' numbers:

```
https://mehmetdurkan.github.io/study-fun/mina/<page>/?who=FIRSTNAME
```

- `log.js` logs that visit as kid `friend-firstname` (first name only, letters and hyphen, max 20, lowercased; anything else is ignored and the page logs as usual).
- The page shows a small "Hi Firstname! 👋" badge, the score button reads "Send my score", and its text starts "Firstname here!" instead of "Mina here!" / "Beren here.". This works on existing pages with no page changes, as long as the score text starts with "Mina here" / "Beren here".
- The name is saved on that device (localStorage, one name for both `mina/` and `beren/`), so later plain links there, in either folder, still log as the friend. A new `?who=` replaces it.
- To clear it (for example if a friend's link was opened on Mina's iPad): open any page with `?who=reset` (or `?who=mina` / `?who=beren`). That clears both folders and logs no row for that visit.
- The "Study pages log" web app accepts kid values matching `^friend-[a-z-]{1,20}$` (since Nov 17, deployment version 2, same URL). Names with letters outside a-z (e.g. accents) are rejected there, so use a plain a-z spelling in `?who=`.
- Plain links on a device with no saved name behave exactly as before. Pages need no changes; keep building them the same way. `window.studyWho` is `{name, kid}` for a friend visit, otherwise `null`, if a page wants to say the friend's name itself.
- Never put full names or contact details in a link.

## Daily STAAR question (Mina's pages, since 2026-11-18)

`assets/more.js` also loads `assets/staar.js`. When a page (and its bonus round) ends, Mina gets one grade-4
STAAR-style question for the day ("⭐ STAAR Practice", or "🏆 STAAR Challenge" for harder ones), then the
"Want more?" picker. Questions live in `mina/staar/items.js`, one per date, in STAAR formats: multiple choice,
"select TWO", type-in, and Part A/Part B with a short passage. They are original questions written to one
grade-4 TEKS each, not copies of released tests. Once answered, the question doesn't show again that day on
that device. It logs a finish row `<page>#staar-<id>` with the score.

## "Want more?" picker (Mina's pages, since 2026-11-17)

Every Mina page loads `assets/more.js` right after `assets/log.js`:

```html
<script src="../../assets/log.js"></script>
<script src="../../assets/more.js"></script>
```

(`../assets/` for pages directly in `mina/`.) When the page is finished, a card asks "Want more? Pick a subject" with
Math, Science, Reading & Writing and Texas History buttons, plus "I'm done for today". It appears after `finish`, or,
on pages with a bonus round, after `extra_no` / `extra_finish`. Nothing to wire up in the page itself.

- A tap logs one open row `<page>#more-<subject>` (or `<page>#more-no`) and opens `mina/more/<subject>.html`.
- `mina/more/{math,science,reading,social}.html`: 8-question banks on this week's topics, 5 picked at random each
  visit, first-try scoring, same picker at the end. Refresh the banks when the weekly newsletter topics change.
- Counting demand: `#more-*` rows are choices, not page opens. `more/<subject>` open/finish rows are the extra sets.

## Activities lists (`mina/index.html`, `beren/index.html`)

**Mina: do not edit `mina/index.html`.** It builds itself from `mina/pages.js`. To add a page, add one line at the top of the list in `mina/pages.js`:

```js
  {url:'2026-11-18.html', title:'Fraction Race', subject:'math', date:'2026-11-18', blurb:'5 quick fraction puzzles'},
```

- `url`: the page inside `mina/` (`some-page/` or `YYYY-MM-DD.html`). `title`: the card name. `date`: the day it goes live, Central time. `blurb`: optional, one short line.
- `subject` is one of `math`, `science`, `reading`, `writing`, `social`. It picks the icon and the subject filter (Reading and Writing share one filter).
- The list shows the newest page as a big card, the rest of this week (Mon to Sun, Central) as tiles, and older weeks folded by week. Subject buttons show every page in that subject.
- Check marks come from `log.js`: when a page calls `studyLog('finish', ...)`, the device remembers it in localStorage `studyDone`. Nothing extra goes to the sheet.
- The list loads `../assets/log.js` with `data-nolog`, so it greets friends and remembers `?who=` but sends no rows.

**Beren:** every new page, including the Mac's nightly notes (`beren/YYYY-MM-DD.html`), still gets a card added by hand on `beren/index.html`, newest first, in the same style as the cards there.

## Games (`games/`, since 2026-12-28)

`games/egg-catch.html` has its own small logger (not `assets/log.js`). `?who=mina` logs as `mina`, any other first name
as `friend-name`, with page `game-egg-catch`: one `open` row per visit and one `finish` row per game (`score` = eggs
caught; level = 1 + eggs/10 rounded down). The log needs a total and takes scores up to 100, so `total` repeats the
score (at least 1) and 150 eggs logs as page `game-egg-catch#plus-100` with score 50. No name means nothing is sent. `?who=reset` forgets the name.
The cards on the two lists use `?from=mina` / `?from=beren`: they log as that girl only when no name is saved on the
device; on a friend's device (`studyFriend` in localStorage) they send nothing. In `mina/pages.js` the game has subject `game`.
