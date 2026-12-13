# Course blueprint — 大人の英語 A2 実用（and the built A1+ stage）

Owner Post 233400 (2026-12-12): a separate adult path from zero toward everyday conversation and TOEIC L&R 800, quality
deciding length, no score or duration promise. The stage table and prerequisite chains are in `PLAN.md`; this file is the
authoring map for the stage being built. It is not published. Gemini Neon drafts learner prose; Opus owns interface,
editorial integration and educational QA; lead decides publication.

## Shared for every stage after A1 (decided 2026-12-13, Opus)

- Same course `english-adult`, same deck 大人の英語 and note type; a unit's subdeck is appended to `deck_offsets` when it
  first has cards, so no published ID moves. Unit id letters: S = A0 sounds, A = A1 scenes, D = A1+ daily life,
  E = A2 practical, C = stage checks (C01 A1, C02 A1+, C03 A2).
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

## A2 実用 — route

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
