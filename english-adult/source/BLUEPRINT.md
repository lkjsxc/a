# Course blueprint — 大人の英語 B2 仕事と社会で使う（and the built B1, A2 and A1+ stages）

Owner Post 233400 (2026-12-12): a separate adult path from zero toward everyday conversation and TOEIC L&R 800, quality
deciding length, no score or duration promise. The stage table and prerequisite chains are in `PLAN.md`; this file is the
authoring map for the stage being built. It is not published. Gemini Neon drafts learner prose; Opus owns interface,
editorial integration and educational QA; lead decides publication.

## Shared for every stage after A1 (decided 2026-12-13, Opus)

- Same course `english-adult`, same deck 大人の英語 and note type; a unit's subdeck is appended to `deck_offsets` when it
  first has cards, so no published ID moves. Unit id letters: S = A0 sounds, B = foundation sentences (C00 checks it), A = A1 scenes, D = A1+ daily life,
  E = A2 practical, F = B1 independent, G = B2 work and public life, T / K = timed and performance sets,
  M = making your own practice tasks, C = stage checks (C01 A1, C02 A1+, C03 A2, C04 B1,
  C05 B2).
- Every unit keeps: a retrieval opener of 3 fresh items on the earlier lessons it builds on (named after the stage-check
  items that test them, so a miss points to that lesson); a model dialogue with a repair move; a short grammar section
  (`pattern` tables at most 2, a form table, one Japanese-speaker trap); 8 key expressions; connected speech;
  repeat-after-me; 24 practice items (基本/標準; the choice-key guard applies); a reading; an **unscripted** role-play
  track (about 6 s per turn, one unexpected turn) with an in-page **easier retry** (speed 0.8, about 9 s, sentence
  frames); a new listening with `repeat: 2`; a written task on the 4-criterion rubric with three sample levels and an
  assessor other than the learner; a 5-item check; routing; 14–16 cards. Receptive and productive scores stay separate.
- Role-plays are **branch-free**: the audio cannot react, so every later turn must fit every allowed answer. Rubrics
  judge fit to the question, never truth; the learner may invent answers.
- Checks per increment: `--verify-asr --verify-anki` with 0 unresolved, a source-built solver packet for a blind key
  check, `npm run verify`, `npm run test:browser`, a page-turn walkthrough with screenshots, a site diff showing only
  english-adult and the shared index files changed.

## B 土台 — route (mapped 2026-12-23, Opus; lead mail-63eb9a80)

Why: a learner from zero went from letters and sounds (S03) straight to A01's cafe dialogue, and nothing before D01 explained
how a sentence is built. B gives the sentence and the first words; A01 then teaches its phrases to people who can see what is
inside them. Group `B 土台　文のしくみと最初の言葉`, between S03 and A01. Order follows U06-U14 of the school course; every
sentence, scene and exercise is new. Third-person -s stays in D01 and the past in D02, so B lines avoid both
(he / she / it only with is).

| Id | Title | Forms | Words (about 40, taught in themed tables) | Scene |
|---|---|---|---|---|
| B01 | 自分のことを言う（I'm ~ / Are you ~?） | I'm / You're, I'm not, Are you ~? Yes, I am. / No, I'm not., a / an + job, from | greetings, jobs, feelings and states, here / now / today / too | first evening of a community English class |
| B02 | すること・持っているものを言う（I have ~ / Do you ~?） | I / you / we / they + verb + thing, don't, Do you ~?, be or a verb but never both, but | 18 verbs, food and drink, everyday things | break time in the class |
| B03 | 人や物を紹介する（This is ~ / He's ~ / She's ~） | this / that / it / he / she / we / they + be, isn't / aren't, What's this? Who's this?, my / your / his / her / our | family and people, describing words, things you carry | family photos, then a lost umbrella |
| B04 | どこに何があるかを言う（a / the / -s・There is ~） | one or more than one, a / an / the / some / any, There is / are, Is there ~?, in / on / under / near / next to | rooms and furniture, places in town | looking at a room to rent |
| B05 | たずねる（What / Where / When / Who / Why / How） | question word + be, question word + do you, what time, how much / many / long, at / on / in for time, because | days, parts of the day, open / start / finish, plans | planning a class lunch |
| B06 | できること・お願いを言う（can・Please ~・Could you ~?） | can / can't, Can I ~? Can you ~?, Please ~ / Don't ~, me / him / her / us / them, Could you ~? and I'd like ~ as the polite forms | action verbs, ordering and paying | a first visit to a small restaurant |
| C00 | 土台のまとめチェック | B01-B06 mixed, unseen sentences and scenes; skip check for the stage | none new | an open day at the community center |

Lesson shape (50 minutes: explain 10, practice 12, listening 8, reading 5, writing 5, speaking 7, check 3): 1 ふりかえり
(5 recall items on earlier lessons; S01-S03 for B01), 2 会話を聞く (l1, 8-10 lines), 3 文のしくみ (up to 2 patterns, a
form table, one trap), 4 ことば (3 or 4 themed tables), 5 声に出して繰り返す (s1), 6 練習 (基本 12, 標準 8, and from B02 a
mixed set of 6 where old and new forms compete), 7 読む (40-70 words, 3 questions), 8 話してみる (rp, unscripted, 5 turns of 6
seconds, one unexpected; rp2 slower with frames), 9 聞き取りの確認 (l2, `repeat: 2`, 4 questions), 10 書いてみる (3-5
sentences), 11 確認 (5 unseen items), 12 次に進む, 13 カード. C00: 35 minutes, 24 receptive items (4 per lesson, tagged), one
role-play, one short message; routes each miss back to its lesson.

- Cards: about 40 a lesson (32 words with an example sentence built only from taught forms, 8 sentences). This is above
  the usual 15-30 because first words are the point of the stage. Subdecks are appended to `deck_offsets`.
- Fence: a learner line or an exercise uses only forms from this and earlier B lessons. Other speakers may use one fixed
  phrase per lesson beyond it, always with its Japanese. New words outside the tables are glossed.
- Every table word is used at least twice outside its table and card in the same lesson, and once in a later B lesson.
- Routing: S03 → B01 → … → B06 → C00 → A01. P00 sends 5-9 points to C00 as a skip check once it exists.

## W ことばを増やす — route (mapped 2026-12-23, Opus; lead mail-63eb9a80)

Why: words are the largest hole in the path. Measured on the sources with B01-B06 (CEFR-J Wordlist 1.5 as a measuring stick only,
single-word entries, inflections folded, name and instruction words not removed, so the counts flatter the course):

| Level | Entries | On a card | Met in 1+ units | Met in 3+ units |
|---|---|---|---|---|
| A1 | 1,061 | 405 | 822 | 682 |
| A2 | 1,229 | 118 | 583 | 329 |
| B1 | 2,120 | 156 | 546 | 227 |
| B2 | 2,454 | 91 | 311 | 99 |

So everyday words are missing too (body, weather, clothes, housework), not only business words, and V01-V08 come too late to help
with them. PLAN's target for the 800 goal is about 3,000 word families. W adds about 1,840 words in 46 short lessons, which with
the 1,032 cards already in the deck gives about 2,870 cards; word-family lines carry the rest.

**Place.** Two W lessons go with each D, E, F and G lesson (23 lessons, 46 W), taken after it, so words arrive alongside grammar and
no learner meets ten word lists in a row. A W lesson uses only forms taught up to its partner lesson. V01-V08 stay as they are.

| Block | With | Topics (working titles) |
|---|---|---|
| W01-W10 | D01-D05 | body and daily care; food and kitchen; clothes, colors and shapes; weather, months and seasons; people and character; housework; town and transport; animals and nature; free time and sport; study and school |
| W11-W22 | E01-E06 | workplace basics; health; shopping and money; saying and thinking verbs; moving and changing verbs; describing things; how much and how often; travel; news and society; plans and problems; people words (-er, -or, -ist); noun forms (-tion, -ment, -ness) |
| W23-W34 | F01-F06 | feelings and reactions; events in life; culture and media; opinions; cause and result; rules and services; places and buildings; agreement and conditions; adjective forms (-ful, -less, -able, un-, in-); time and order; amounts and change; communication |
| W35-W46 | G01-G06 | projects; complaints and quality; proposals; meetings; figures and trends; reviews; public life; money and contracts; production; staff and training; science and environment; verb forms (-ize, -en, en-) |

**The lesson (35 minutes: explain 7, practice 10, listening 5, reading 5, writing 2, speaking 3, check 3).** 1 思い出す: 8 items on
earlier W lessons (first ones: B). 2 ことば: 40 words in four tables of 10, one scene, each with a short phrase that shows its use.
3 気をつけたいことば: words known from katakana whose sound or meaning differs, or one word-building pattern. 4 声に出して繰り返す: 10
sentences. 5 練習: 20 items (meaning in context, spelling, words that go together). 6 読む: 90-150 words. 7 聞く: one track, played
twice. 8 使ってみる: three sentences about the learner's own life, said aloud, then written. 9 確認: 10 unseen items, 6 new and 4 old.
10 カード: 40.

**Review is a rule the tools check.** Each new word appears at least twice in its own lesson outside table and card, and again in at
least three later W lessons, planned at 1, 3 and 7 lessons later (equal and expanding gaps did equally well [PLAN 4], so the exact gaps
are only a convenience). A word ledger lists where each word is taught and met; a lesson fails the check when it misses the words due in
it. The last lessons of each block pay their debt in the block check.

**Not claimed.** Loanwords get a box, not a stage: Japanese learners recalled the forms of more loanwords than other words, but gains
were larger for the other words just after study and no different a week later (Rogers, Webb & Nakata 2015, abstract,
doi:10.1177/1362168814541752). Forty words a lesson is a workload decision, not a finding.

- Targets are chosen by topic, then checked: no headword repeats an existing card; British spellings, grammar terms and names are left out.
- Subdecks are appended to `deck_offsets`. Existing pages gain one routing row to their W pair and do not change otherwise.
- Built: W01-W26 (2026-12-24), W27-W46 (2026-12-25). Readings run to about 150 words from W25 on.
- The word lists of W27-W46 were fixed together: 800 words, none repeated and none already on a card in any lesson.
- Every sentence with a word of two readings (read, use, permit, estimate) is phonemized and read by the editor before the audio is made:
  speech recognition writes both readings the same way. A wrong one gets a rule in `PRONUNCIATION` (english-tools/build.py).

## V 語彙を広げる — route (mapped 2026-12-14, Opus; lead mail-57a6e044 item 2)

Why this stage: grammar, the four skill chains and both exam formats are covered through B2 (G01-G06, C05, T01/T02,
K01/K02, M01), but the vocabulary is not. Measured against CEFR-J Wordlist 1.5 (single-word headwords, inflections folded;
the list is a measuring stick only and is not copied): of the B1 entries, 385 / 2,120 appear in adult lesson text and 79 are
on cards; of the B2 entries, 176 / 2,454 appear and 26 are on cards (A2: 500 / 1,229, 138 on cards). The owner's goal needs
broad B1-B2 vocabulary in the business and daily-service topics of PLAN's Vocabulary chain, taught as words with their
families and collocations and recycled by spaced review. Group `B2+ 語彙を広げる`, after M01 in course order; it can also run
alongside T01-K02 (the T01/T02 routing row for unknown words links V01). No new grammar,
no exam names, no score claims. Setting: one company, Harbor Point Supplies (an office-supply firm), and its town, Lakeview,
so names and places recur across units; new staff names per unit.

| Id | Title (working) | Topic and sample targets (not yet on any adult card) | Minutes |
|---|---|---|---|
| V01 | 人を採用する（求人・応募・研修の語彙） | applicant, candidate, qualification, vacancy, recruit, reference, temporary, contract, supervisor, personnel, evaluate, trainee, orientation | 60 |
| V02 | お金を払う・請求する（経理の語彙） | expense, reimburse, transfer, estimate, revenue, profit, overdue, deposit, annual / quarterly | 60 |
| V03 | 注文と配送（物流の語彙） | shipment, inventory, stock, supplier, dispatch, tracking, fragile, quantity, bulk, assemble, manufacture | 60 |
| V04 | 宣伝して売る（販売とマーケティングの語彙） | advertise, campaign, slogan, competitor, demand, retail, wholesale, brand, forecast, feedback, target, region, consumer | 60 |
| V05 | 出張と会議・行事（予定と手配の語彙） | itinerary, accommodation, venue, registration, attendee, reception, postpone, keynote, refreshments, transportation | 60 |
| V06 | 建物と設備（施設管理の語彙） | renovation, tenant, landlord, lease, facility, utilities, inspection, contractor, install, access, temporarily | 60 |
| V07 | 機器とサポート（ITと顧客対応の語彙） | upgrade, device, subscription, warranty, compatible, feature, inquiry, troubleshoot, technician, malfunction, valid | 60 |
| V08 | 地域と暮らし（行政・健康・環境の語彙） | resident, regulation, permit, donation, insurance, prescription, emission, recycle, commute, pollution | 60 |
| C06 | 語彙のまとめチェック | cumulative: built 2026-12-15 on V01-V06 (36 receptive items, 6 per unit: 2 meaning in context, 2 word form, 2 collocation, plus one 360-400 word newsletter article read under time with 6 items), then extended the same day to V01-V08: V07 and V08 add 4 items each (2 meaning, 1 form, 1 collocation), 50 items in all; routing back to the weak units; no cards, no audio | 30 |

First increment: this map + V01, V02, V03. Second: V04-V06. Third: V07, V08, C06. Built 2026-12-15: V01-V03, V04-V06, C06 on V01-V06 (the check came before V07-V08 so the first six units were measured as a block), then V07-V08 and C06 on V01-V08 (V06 → V07 → V08 → C06; M01's last routing row and a T01/T02 row for unknown words link V01). Targets are checked before drafting:
no card's headword repeats an existing adult card (no duplicate `en`); at least 20 of a unit's 30 card headwords are CEFR-J
B1/B2 entries or topic words outside CEFR-J that business and service texts use often (invoice, warehouse, itinerary);
A1/A2 words appear only as members of a word family. A word that already occurs once in a T01/T02/K passage still counts as new:
it was met there, not taught. The coverage is re-measured after each increment (`coverage.py` in the seat's work dir; the
sample targets above were checked: about half occur somewhere in T01-K02 text; 16 that were already on a card, as a word or
inside a phrase card, were taken out of the list).

### The V unit (60 minutes: explain 8, practice 14, listening 8, reading 18, writing 6, check 6)

Sections: 1 ふりかえり (3 retrieval items on the previous V unit, or on G03/G05 words for V01), 2 語を知る (30 targets in three
tables of 10 by sub-topic: word, part of speech, Japanese, one collocation; a `speak` track s1 of 10 collocations in short
sentences for repeat-after-me), 3 語の形 (a word-family table of 8 families, noun / verb / adjective / adverb, and one
Japanese-speaker trap, e.g. *the applicants' qualify*), 4 いっしょに使う語 (8 collocations with a verb, e.g. meet a deadline,
submit an application, with one *do / make* style trap), 5 練習 (24 items: 基本 8 choice meaning-in-context + 4 fill
collocations; 標準 6 word-form choice with four forms of one family in a business sentence, 3 `correct` (wrong form or
collocation), 3 translate), 6 読む1 (an article of 330-400 words using at least 20 of the 30 targets, target time 5 minutes,
words-per-minute recorded, 5 questions with four options), 7 読む2 (two linked documents, 200-260 words, one a table or
form, 4 questions, 4 minutes), 8 聞く (`l1`, a two-person conversation or a one-speaker talk of 1.5-2 minutes using at least 12
targets, `repeat: 2`, 4 questions read first), 9 使ってみる (4 `write` items: sentences about the learner's own work or town
with given words; model answers and accepted alternatives), 10 確認 (8 items, unseen sentences, receptive only), 11 次に進む,
12 語のカード (30 cards: the word with a collocation-bearing example; `kind: word` or `phrase`). Receptive scores only; no
rubric-scored production in V (K01/K02/M01 carry that).

## R 長い文を読む — route (built 2026-12-15, Opus; lead mail-83331408)

Why: after V01-V08 and C06 the words are known, but a 35-45 word sentence still loses learners when its subject is a clause,
its condition has no if, or it says who had something done; they take the first verb they meet as the sentence's verb and
misread who does what. Three B2 forms no adult unit taught (grep-checked 2026-12-15): (a) a clause as subject (What / Whether /
That ~ + a singular verb), (b) conditions without if (Should you ~, please ~ / Had we known ~, we would have ~ / Were ~ to, the
last for reading only), (c) causatives (have + thing + past participle, have + person + base verb, get + person + to ~). Each is
contrasted with the form it is confused with: F05 relative clauses in the subject, G06 if + had, G05 participles after a noun.
One procedure runs through the page: 1 find the one verb of the whole sentence, 2 bracket the rest ([ ] describes a noun,
{ } a clause used as a noun, ( ) time, place, reason or condition), 3 say the skeleton, 4 restate as two short sentences.
Group `B2+ 長い文を読む`, after C06 (C06's all-targets row links R01); R = reading-procedure pages. T01 and T02 also
route here: their review notes whether over-time reading went on searching or on rereading one long sentence, and a row
above the slow-reading row sends rereading to R01 then R02 and back to the over-time passages; R02's pass row returns such
learners to that set for review and keeps progress for an unseen set. Setting: the Harbor Fix
repair-service trial at Harbor Point Supplies (V names recur). No exam names, no score claims.

| Id | Title | Main content | Builds on | Minutes |
|---|---|---|---|---|
| R01 | 長い文の骨組みをつかむ（主語になる節・Should / Had で始まる条件・have ＋もの＋過去分詞） | the four steps with a worked sentence; the three forms with pattern tables, a 12-row form table and one Japanese-speaker trap each; 24 practice items (8 main-verb choices whose options are verbs from the sentence, fills, orders, form choices, corrections, translations); 4 rewrites into two short sentences; a 340-400 word newsletter article with 9+ sentences of 30+ words; a recorded phone message (l1, `repeat: 2`); s1 of 8 long sentences; a 6-item check; 16 cards | F05, G05, G06, C06 | 60 |
| R02 | 長い主語を読む（名詞のあとの過去分詞・名詞＋主語＋動詞・the decision to ~ / the fact that ~） | R01's steps plus the head noun of a long subject (3 steps, 3 examples, a worked sentence); three noun-phrase forms with pattern tables and a trap each (participle after a noun vs past-tense verb, noun + subject + verb with that left out, content to ~ / that ~ vs relative that); a 12-row form table; 24 practice items in R01's shape; 4 rewrites; a 340-400 word newsletter article on the decision to keep Harbor Fix; Greg Walker's first-day talk to new technicians (l1, `repeat: 2`); s1 of 8; a 6-item check in other Lakeview settings; 16 cards | R01, F05, G05 | 60 |

Sections: 1 ふりかえり (F05 / G05 / G06), 2 長い文を読む4つの手順, 3 主語になる節, 4 if を使わない条件, 5 人にしてもらう,
6 形のまとめ, 7 声に出して繰り返す, 8 練習, 9 2つの短い文にする, 10 読む, 11 聞く, 12 確認, 13 次に進む, 14 表現のカード.
Minutes: explain 12, practice 16, listening 8, reading 14, writing 6, check 4. Receptive scores only.
Checks beyond the shared ones: independent learner readers mark the main verb of long sentences in each form (page sentences
and unseen ones, no key in their packet), scored per form; an item that a careful reader parses two ways is rewritten.

## B2 仕事と社会で使う — route

Owner Post 233400: the path aims at TOEIC L&R 800 and practical four skills. B2 builds the skills that goal rests on
(longer listening, longer reading under time, extended speaking and writing) with original material only: no exam items,
no exam names on the pages, no score claims. Timed exam-format practice is the separate stage after B2 (PLAN).
PLAN chains at their B2 step: listening "following a talk and predicting from the question first" grows to three-person
discussions and two-minute talks; reading reaches "several linked documents under time" (three documents) and articles;
grammar moves from meaning to accuracy (error correction, word families, linking words); speaking reaches "giving and
defending an opinion" as a one-minute explanation followed by questions and a challenge; writing reaches reports,
complaints and proposals of 150-200 words. Settings: one office team (the Riverside Office in Elm Tower) through a
project launch, a supplier problem, a proposal, a meeting summary, a report on data and a project review.

| Id | Title (working) | Main content | Builds on | Minutes |
|---|---|---|---|---|
| G01 | 進み具合を報告する（現在完了進行形・has been / is being ＋過去分詞） | have / has been ~ing with for / since and How long have you been ~ing?, process vs counted result (We've moved 80% of the records.), state verbs without ~ing; the passive with has been and is being + past participle. Scene: a weekly project meeting before a system launch; reading: a status table, an IT manager's delay e-mail and the manager's plan update (three documents); discussion: a slow booking page; talk: training sessions with a sign-up sheet; writing: a progress report | E04/E05 (present perfect), F04 (passive), C03 Q4/13/14/16/25/26 and Q5/12/19/24, C04 Q6/10/14/17/27 | 80 |
| G02 | 苦情を伝え、解決を求める（must have / might have / can't have ＋過去分詞・should have） | guessing about the past from evidence (must / might / may / could / can't have + past participle, with been for the passive), should / shouldn't have for the right action that did not happen, had to for a past duty; complaint moves (I'm afraid there's a problem with ~, I'd appreciate it if you could ~, Could you let me know by ~?). Scene: damaged office chairs, a call to the supplier; reading: a news article on delivery problems (sentence insertion, NOT true); discussion: why a client missed a video meeting; talk: the supplier's voicemail with a table of options; writing: a complaint e-mail | E02 (should), F04 (passive), G01, C03 Q1/2/10/22 | 80 |
| G03 | 提案する（I suggest that we ~・so that / in order to・however / whereas / as a result） | I'd like to propose ~ / I suggest that we + base form / I'd recommend ~ing / What if we ~?; purpose with so that + subject + can and in order to; however (new sentence), whereas, as a result, therefore. Scene: proposing small meeting rooms and a booking app; reading: a survey, a proposal memo and the building office's reply (three documents); discussion: fitting a client's website proposal to its budget; talk: energy-saving options with a cost table; writing: a proposal with a budget | E03 (comparison), F06 (if), F03 (although / because), C03 Q7/11/18/20/23, C04 Q4/12/15/19/29 and Q9/13/16/22/26 | 80 |
| G04 | 話し合いの内容をまとめて伝える（時制を一つ前にする伝え方：said that ~ would / asked if ~ / wanted to know whether） | reported statements, questions and requests with the tense moved back, and when it does not move; summarising a meeting for someone who missed it. Reading: an article; writing: a meeting summary | F04 (says that, asked us to), G01, G03 | 80 |
| G05 | データを説明する（分詞の修飾・, which の補足・増減の言い方） | participles after nouns (products made in ~, people working from home), non-defining which / who, rose / fell by ~ percent, the number of ~. Reading: three documents with a chart; writing: a short report describing a chart | F05 (defining relative clauses), E03, G01 | 80 |
| G06 | ふりかえって意見を述べる（if ＋ had ＋過去分詞, would have ~・I wish ~・While it is true that ~） | the third conditional and I wish for a project review; balanced opinions on a public issue (While it is true that ~, ~ / On the other hand, ~). Reading: an article; writing: an opinion essay with a counter-argument | F06 (unreal if), G02 (should have), F03 | 80 |
| C05 | B2のまとめチェック | cumulative G01-G06 in the C04 shape at B2 length: three-person discussions, quick replies with statements, a two-minute talk with a graphic, three documents and an article read under time, error correction and word forms; about 36 receptive items tagged by unit (and by the B1 lesson where it carries the item); a one-minute explanation with a challenge; a 150-200 word proposal or report; routing; doubles as the skip check for the stage; no cards | all | 60 |

First increment: this map + G01, G02, G03. Second: G04, G05, G06. Third: C05.
Built 2026-12-13: 92303cc G01–G03 (C04's pass and skip rows link G01), dfba830 G04–G06 (G03's last routing row links G04), then
C05 (G06's last routing row links C05). 2026-12-14: the exam-format stage starts with T01 (C05's pass and skip rows link
T01), then T02 and K01, then K02 (K01's last routing row links K02), then M01, a no-card page on making one's own
performance tasks (K01's and K02's all-at-target rows link it; M = make-your-own practice pages); see PLAN.md.

## What B2 adds to the unit (one step along each PLAN chain)

- **Minutes 80:** explain 10, practice 10, listening 18, reading 12, writing 12, speaking 15, check 3.
- **Section order (same 16 sections as B1):** 1 ふりかえり, 2 会話を聞く, 3 文法, 4 8つの表現, 5 自然な速さで聞こえる形,
  6 声に出して繰り返す, 7 練習, 8 読む, 9 話してみる（台本なし: 1分の説明と質問）, 10 聞き取りの確認（3人の話し合い）,
  11 説明を聞く, 12 応答を選ぶ, 13 書いてみる, 14 確認, 15 次に進む, 16 表現のカード. Tracks: l1, l2, l3, l4, rp, rp2, s1.
- **Dialogue repair grows:** 14-16 lines; the learner's speaker checks understanding in their own words or asks for an
  example (Just to make sure I understand, ~? / Could you give me an example?) instead of asking for a repeat.
- **Accuracy step in practice:** 24 items; 基本 6 choice + 6 fill; 標準 3 order (one with an extra word), 4 choice (two
  word-form items), 2 `correct` items (one error of the lesson's kind), 3 translate.
- **Discussion (section 10):** `<unit>-l2` is three people (Woman, Man, and Woman 2 or Man 2, two new role labels with
  their own voices), 22-28 lines, about 2 minutes, `repeat: 2`, 5 questions read first, including one **intention item**
  (what a speaker means by a quoted phrase, answered from context) and one about what happens next.
- **Talk (section 11):** `<unit>-l4`, one speaker, 2-2.5 minutes (16-22 lines), `repeat: 2`, a graphic of 4-7 rows,
  4 questions: purpose, detail, one that needs the graphic, and what listeners are asked to do.
- **Quick replies (section 12):** 6 items; at least 2 prompts are statements or suggestions, at least 3 keys indirect.
- **Reading (section 8):** target 8 minutes, 5 questions with four options. Odd lessons: three linked documents (280-360
  words, one of them a table), with one question across two documents and one across the table and an e-mail. Even
  lessons: one article (300-380 words) with a NOT-true item and a sentence-insertion item ([1]-[4]).
- **Speaking (section 9):** notes before the track (decide, then about a minute of key words, no script); six turns: an
  opener (8 s), a **one-minute explanation** (`pause: 60`), a follow-up (8 s), a **challenge** to defend with "I
  understand ~, but ~ because ~" (`pause: 25`), an unexpected turn (8 s), a close (8 s). Retry `rp2`: speed 0.8, pauses
  12 / 90 / 12 / 35 / 12 / 12, with a three-part outline frame for the explanation.
- **Writing (section 13):** 150-200 words in paragraphs (report, complaint, proposal, summary, data report, essay), four
  named points, facts from a given message or table; same 4-criterion rubric, structure judged under 明瞭さ.
- **Cards:** 16 per unit (the 8 expressions and 8 collocations or word-family members).

## How C04 routing feeds B2

- C04's pass row and its skip row link G01 (B2 published) instead of saying the next stage is not out. The other rows
  still send the learner back into B1.
- Openers name C04 items for B1 lessons (C04 item map: F01 Q1/7/21/23/24, F02 Q2/3/8/25/30, F03 Q9/13/16/22/26, F04
  Q6/10/14/17/27, F05 Q5/11/18/20/28, F06 Q4/12/15/19/29), C03 items for A2 lessons, and the lesson only for earlier
  B2 lessons until C05 exists.
- Level fences per lesson (learner lines): G01-G03 no third conditional / would have, no I wish, no tense-shifted reported
  speech, no non-defining relative clauses, no participle clauses; G01 also no must / should have + past participle.
- Traps: G01 *I work here since 2019* and *The report has been send*; G02 *He must forgot* and must have for a past duty;
  G03 *I suggest you to ~* and *It's cheaper, however it takes longer*.
- Vocabulary stays in work and public-life topics (projects, suppliers, deliveries, offices, budgets, energy, clients).

## B1 自立 — route（built）

PLAN: "Hold a conversation, tell a story, give opinions with reasons, read longer texts." A2 gave the learner the
present continuous, should, comparison, the present perfect (experience; just / already / yet), the past continuous,
have to / must, Would you mind ~ing? and if + present. B1 finishes the PLAN grammar chain (infinitive and gerund →
passive → relative clauses → conditionals) and moves each skill to its B1 step: a story told in order, an opinion with a
reason and an example, a short talk followed with a graphic, two linked documents, and a paragraph instead of a note.
Settings shift from services to conversation, community and work: weekends and trips, classes and volunteering,
meetings, building notices, introducing people, negotiating by phone.

| Id | Title (working) | Main content | Builds on | Minutes |
|---|---|---|---|---|
| F01 | 出来事を順序立てて話す（過去完了・when / while / before / after） | telling a story in order: past simple for the events, past continuous for the background (E05), had + past participle for what happened earlier (The train had already left when I got there.); when / while / before / after / by the time; first / then / after that / in the end; How did it go? / What happened next? Scene: Monday at work, telling a colleague about a weekend trip that went wrong; reading: a rail company's delay notice and a passenger's refund e-mail (two linked documents); talk: a museum guide on the history of an old station building; writing: an 80–110 word e-mail telling a friend what happened on a trip | D02 (past), E05 (past continuous, already), E04 (have + past participle), C02 Q3/Q8/Q14/Q20/Q21, C03 Q4/Q13/Q14/Q16/Q25/Q26 and Q5/Q12/Q19/Q24 | 70 |
| F02 | 好きなこと・始めたいことを話す（動名詞と不定詞・used to） | enjoy / finish / stop / keep ~ing; want / hope / decide / plan / need to ~; I'm interested in ~ing / good at ~ing (after a preposition, -ing); to for purpose (I joined the class to meet people.); used to ~ (I used to play the piano, but I don't now.); It's ~ to ~. Scene: applying for a community-center class or volunteer program and talking with the staff; reading: a program flyer and an FAQ; talk: a voicemail about a class change, with a class timetable as the graphic; writing: an application message (why, what you enjoy or are good at, one question) | D03 (want to, going to, I'd love to), E04 (experience), E06 (have to), C02 Q4/Q9/Q12/Q15/Q22, C03 Q5/Q12/Q19/Q24 and Q6/Q8/Q17/Q27/Q28 | 70 |
| F03 | 意見を言う・ていねいに反対する（I think / I don't think・because / so / although） | I think (that) ~ / I don't think ~ (not *I think ~ not*); In my opinion, ~; because + clause / because of + noun; so; although (never with but); For example, ~; I agree. / I see your point, but ~. / I'm not sure that's a good idea. / What about ~? Scene: a team meeting choosing between two options for a team event; reading: two staff opinion posts and a survey notice; talk: a manager presenting survey results, with a result list as the graphic; writing: an opinion paragraph of 80–120 words (opinion, two reasons, one example, a closing sentence) | E03 (comparison), E02 (should), E06 (if), F02 (It's ~ to ~), C03 Q7/Q11/Q18/Q20/Q23, Q1/Q2/Q10/Q22, Q6/Q8/Q17/Q27/Q28 | 70 |
| F04 | お知らせを読んで伝える（受け身・says that・asked us to） | is / are + past participle in notices and instructions (The elevator will be closed. Visitors are asked to ~. The room was booked by ~.); by + agent only when it matters; The notice says (that) ~. / The manager asked us to ~. / She told me to ~. Scene: telling a colleague who missed the meeting about a building maintenance notice; reading: a building notice and a follow-up e-mail; talk: an announcement about a schedule change; writing: an e-mail passing on a notice to a team | E06 (must, have to), F01 (past), C03 E06 items | 70 |
| F05 | 人や物を説明する（関係詞 who / which / that / where） | the person who ~, the bag which / that ~, the office where ~; contact clauses (the book I bought); describing someone you are meeting or recommending; Do you know anyone who ~? Scene: introducing colleagues at a work event, then recommending someone for a job; reading: a job posting and an application e-mail; talk: a tour of a new office, with a floor plan as the graphic; writing: a message recommending a person or a place | E01 (describing people now), E03, E04, F02 (good at ~ing) | 70 |
| F06 | 条件を出して交渉する（if：現実の条件と仮定・Would it be possible to ~?） | If we order ~, can you ~? (real condition, E06) and If I were you, I'd ~. / If we had more time, we could ~. (unreal condition); Would it be possible to ~? / Could we ~ instead? / That might work. / I'm afraid we can't ~. Scene: a phone call negotiating a delivery date and a price with a supplier; reading: a price quote and a reply e-mail; talk: a voicemail with a counter-offer; writing: an e-mail making a counter-proposal | E06 (if, Would you mind), E03 (comparison), F03 (although, I see your point), F04 | 70 |
| C04 | B1のまとめチェック | cumulative F01–F06 in the C03 shape plus the B1 parts (a talk with a graphic, two linked documents read under time, word forms): about 30 receptive items tagged by unit (and by A2 lesson where it carries the item), an unscripted role-play with a story turn and an opinion turn, an opinion paragraph, routing; doubles as the skip check for the stage; no cards | all | 50 |

First increment: this map + F01, F02, F03. Second: F04, F05, F06. Third: C04.
Built 2026-12-13: 5015275 F01–F03, 04093f6 F04–F06, then C04 (F03's last routing row links F04; F06's links C04).

## What B1 adds to the unit (one step along each PLAN chain)

- **Talk with a graphic (説明を聞く, new section 11):** one track `<unit>-l4`, a single speaker (a guide, a voicemail,
  a manager, an announcement) of about 70–90 seconds, `repeat: 2`. A small printed graphic (a schedule, a list of
  results, a floor plan, a timetable) sits above the 3 questions, and one question can only be answered by combining
  the talk with the graphic. The learner reads the questions and the graphic first (PLAN listening chain: following a
  talk and predicting from the question first).
- **Quick replies grow indirect:** still 5 items in `<unit>-l3`, but at least 2 keys answer indirectly (I'm not sure.
  Let me ask Sam. / It depends on the weather.), the way real replies often do; the traps stay the A2 ones.
- **Reading = two linked documents:** 150–220 words in all (a notice and an e-mail, a flyer and an FAQ, a posting and an
  application), a target time of 5 minutes, 4 questions: one needs both documents, one finds a number or day in the
  other document, one asks the meaning of a word in context. Chunk reading left to right stays (`chunks`).
- **Word forms:** two of the 標準 choice items pick the right member of a word family (decide / decision, comfortable /
  comfort, reserve / reservation) in a sentence from the lesson, so parts of speech grow before any test practice.
- **Speaking:** the unscripted role-play keeps 6 turns but has **two long turns**: a story turn (`pause: 20`, 30 in the
  retry) and an opinion or reason turn (`pause: 15`, 25 in the retry) that needs a reason and an example. 課題 2 asks for
  the story in order with at least three events and the opinion with a reason. The retry frames give the order words
  (First, ~. Then ~. In the end, ~.) and the opinion frame (I think ~ because ~. For example, ~.).
- **Writing:** a paragraph or e-mail of 80–120 words with a stated purpose and 3 named points, scored with the same
  4-criterion rubric; 構成 is judged inside 明瞭さ (an opening, the points in order, a closing).
- **Section order:** 1 ふりかえり, 2 会話を聞く, 3 文法, 4 8つの表現, 5 自然な速さで聞こえる形, 6 声に出して繰り返す,
  7 練習, 8 読む, 9 話してみる（台本なし, with もう一度）, 10 聞き取りの確認, 11 説明を聞く, 12 応答を選ぶ,
  13 書いてみる, 14 確認, 15 次に進む, 16 表現のカード. Minutes: explain 10, practice 9, listening 15, reading 8,
  writing 10, speaking 15, check 3 = 70. Tracks: l1, l2, l3, l4, rp, rp2, s1 (8 audio clips with the slow s1 copy).

## How C03 routing feeds B1

- C03's pass row and its skip row link F01 (B1 published) instead of the review plan. The other rows still send the
  learner back into A2.
- Openers name C03 items for A2 lessons (C03 item map: E01 Q3/9/15/21, E02 Q1/2/10/22, E03 Q7/11/18/20/23, E04
  Q5/12/19/24, E05 Q4/13/14/16/25/26, E06 Q6/8/17/27/28), C02 items for A1+ lessons; for earlier B1 lessons the lesson
  only, until C04 exists.
- Traps: F01 *When I arrived, the train already left* (past perfect missing) and *While I was arrived* (while + an
  action that has no length); F02 *I enjoy to cook* and *I'm interested in learn*, *I use to play* for the past
  habit; F03 *I think it isn't a good idea* (Japanese order) and *Although it's cheap, but ~*.
- Role-play long turns: F01 "So what happened? Tell me everything." (story, 20 s) and "Would you go there again? Why or
  why not?" (reason, 15 s); F02 "How did you get interested in it?" (story with used to, 20 s) and "Why do you want to
  join this program?" (reason and purpose with to, 15 s); F03 "What do you think we should do, and why?" (opinion with
  a reason and an example, 20 s) and "Some people say it's too expensive. What do you think?" (polite disagreement or
  agreement with although / I see your point, but, 15 s).
- Vocabulary stays in the adult topics TOEIC uses (travel, classes, meetings, offices, notices, suppliers); no exam
  names on the pages and no score promises.

## A2 実用 — route（built）

PLAN: "Handle services, appointments, travel problems, simple workplace talk and e-mails." A1+ gave the learner present,
past, going to / will, phone requests and there is; A2 adds the tense and aspect, modals and comparison those service
and workplace situations need (PLAN grammar chain: tense and aspect → modals → comparison), and grows each skill one step
along the PLAN chains.

| Id | Title (working) | Main content | Builds on | Minutes |
|---|---|---|---|---|
| E01 | いま起きていることを伝える（現在進行形） | I'm waiting at ~ / I'm wearing ~ / Where are you? / What are you doing? — I'm ~ing; isn't / aren't ~ing; Are you ~ing?; now vs usually (present simple vs continuous); I'm calling about ~; arrangements: I'm meeting a client at three. Scene: meeting a visitor you have never met at Riverside Station by phone; reading: a building notice about work in progress; writing: a message telling someone where you are and what you are wearing | D01 (present simple to contrast), D04 (phone), A01E (places), C02 Q7/Q13/Q18/Q19 and Q1/Q10/Q23, C01 Q5/Q6/Q11/Q24 | 60 |
| E02 | 体調を伝える・病院と薬局で（should） | What's the matter? — I have a headache / a fever / a cough. My ~ hurts. I feel sick. It started yesterday. / since Monday; You should ~ / You shouldn't ~; Should I ~?; Take one tablet three times a day after meals. Scene: a clinic visit and a pharmacy; reading: a medicine label and instructions; writing: an e-mail to a manager saying you are sick, what you will do, and a request | D02 (past for when it started), D04 (making an appointment), D05 (problems, Could you ~?), C02 Q3/Q8/Q14/Q20 and Q5/Q11/Q16 | 60 |
| E03 | 比べて選ぶ（比較） | cheaper, faster, bigger, better; more convenient, more expensive; the cheapest, the most popular, the best; Which is ~er, A or B?; as ~ as / not as ~ as; too ~ / not ~ enough. Scene: choosing a phone plan at a shop; reading: a comparison table of three plans; writing: a reply recommending one of two options with reasons | A01C (too small, Do you have ~?), D03 (How about ~? / I'll ~), D05 (store returns), C01 Q1/Q9/Q20, C02 Q4/Q9/Q22 and Q6/Q24 | 60 |
| E04 | 経験を話す・すすめる（現在完了：経験） | Have you ever ~? — Yes, I have. / No, I haven't. I've been to ~ twice. I've never ~. been / seen / eaten / tried (past participles taught as a third column of the D02 list); You should try ~. Scene: taking a visiting colleague to dinner; reading: short reviews; writing: a recommendation message | D02 (past forms), E02 (should), E03 (comparison) | 60 |
| E05 | 旅行のトラブル（現在完了 just / already / yet・過去進行形） | My bag hasn't arrived yet. I've lost my ~. I've just ~. I was waiting at the gate when ~. When did you last see it? Telling what happened in 3–4 sentences (one long turn of about 15 s). Scene: a baggage desk and a hotel booking problem; reading: a delay notice with a voucher; writing: a lost-item report e-mail | D02, D05, E01 (continuous), E04 (have + past participle) | 60 |
| E06 | 職場の依頼とメール（have to・must・Would you mind ~ing?・if） | Could you ~ by Friday? / Would you mind ~ing? — Not at all. / I have to ~. / You must ~. (rules) / If you have any questions, please let me know. / If it rains, we'll ~. / I'm writing to ~. Scene: a colleague asking you to cover a task; reading: an e-mail thread (two linked messages); writing: an e-mail rescheduling a meeting | D03 (have to as a reason, will), D04 (Could you ~?), A01F, E02 | 60 |
| C03 | A2のまとめチェック | cumulative E01–E06 in the C02 shape plus the two new A2 parts (quick replies, a longer talk, linked documents): about 28 receptive items tagged by unit (and by A1+ lesson where it carries the item), an unscripted role-play with a 15 s story turn, an e-mail, routing; doubles as the skip check for the stage; no cards | all | 45 |

First increment: this map + E01, E02, E03. Second: E04, E05, E06. Third: C03.
Built 2026-12-13: c97da98 E01–E03, 7c155a6 E04–E06, then C03 (A2 stage complete).

## What A2 adds to the unit (one step along each PLAN chain)

- **Quick replies (応答を選ぶ, new section):** one track `<unit>-l3`, 5 items. Each item is a short question or remark,
  then three spoken replies said as "A. … B. … C. …", then 4 s of silence. The printed options are only A / B / C, so
  the learner chooses by ear; the transcript sits in the closed details. This trains answering within a few seconds
  (PLAN listening chain), with distractors from typical confusions: a sound-alike word, the wrong question word
  (When / Where), a reply to a different question, a yes/no answer to a wh-question.
- **Longer listening:** `<unit>-l2` becomes 14–18 lines (about a minute) or a recorded message or announcement, with
  `repeat: 2` and 4 questions the learner reads **before** listening; the task line says so (predicting from the
  question first).
- **Reading:** a real-format document (notice, label, comparison table, e-mail) of 8–12 lines, with a target time of
  3–4 minutes and one question that needs scanning for a number or day in a different part of the text.
- **Writing:** a short e-mail or message of 40–70 words with a stated purpose (inform, ask, recommend), still scored with
  the same 4-criterion rubric; the 課題 line names the 3 points it must contain.
- **Section order:** 1 ふりかえり, 2 会話を聞く, 3 文法, 4 8つの表現, 5 自然な速さで聞こえる形, 6 声に出して繰り返す,
  7 練習, 8 読む, 9 話してみる（台本なし, with もう一度）, 10 聞き取りの確認, 11 応答を選ぶ, 12 書いてみる, 13 確認,
  14 次に進む, 15 表現のカード. Minutes: explain 10, practice 9, listening 12, reading 6, writing 8, speaking 12,
  check 3 = 60.

## How C02 routing feeds A2

- C02's pass row and its skip row now link E01 (A2 published) instead of saying A2 is not out. The other rows still send
  the learner back into A1+.
- Openers name C02 items for A1+ lessons and C01 items for A1 lessons (C02 item map: D01 Q7/13/18/19, D02 Q3/8/14/20/21,
  D03 Q4/9/12/15/22, D04 Q1/2/10/17/23, D05 Q5/6/11/16/24). C03 will carry the same unit and earlier-lesson columns.
- Traps: E01 *I'm work here every day* (continuous for a routine) and *I wait now*; E02 *I have a headache from
  yesterday* (from for a start point) and *You should to ~*; E03 *more cheaper* and *the most good*.
- Role-play surprise turns: E01 "I can't see you. What are you wearing?" (needs continuous to describe); E02 the
  pharmacist's "Are you taking any other medicine now?" (continuous for a current treatment, Yes/No + detail); E03 "This
  one is cheaper, but it's slower. Which is more important for you?" (comparison in a free answer).

## A1+ 毎日の暮らし（built 2026-12-13: 555aac0 D01–D03, 20368e4 D04–D05 and C02）

| Id | Title | Grammar and functions | Scene / reading / writing |
|---|---|---|---|
| D01 | 毎日のことを話す（現在形） | present simple, he / she + -s, doesn't / Does, frequency words, How often | break-room small talk / community-center schedule / self-introduction reply |
| D02 | 週末のことを話す（過去形） | -ed sounds, 16 irregular verbs, didn't / Did, was / were, How was | Monday small talk / a friend's day-trip message / weekend reply |
| D03 | 予定を立てて誘う（be going to・will） | going to for plans, I'll for offers, Would you like to ~? / I'd love to. / Sorry, I can't. I have to ~. | invitation / night-market flyer / reply to an invitation |
| D04 | 電話で予約・連絡をする | This is ~, Can I ~? / Could you ~?, I'd like to ~, spelling and numbers, messages | clinic booking / clinic hours card / message at an office |
| D05 | 困ったことを伝える | there is / there are, It doesn't work / It broke, I ordered ~, but ~, Can I get a refund? | hotel call / returns policy / complaint message |
| C02 | A1+のまとめチェック | 24 receptive items tagged by D lesson with an A1 column, role-play mixing past, present and plans, written message; skip check for D01–D05 | — |
