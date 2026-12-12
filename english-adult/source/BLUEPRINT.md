# Course blueprint — 大人の英語 A1+ 毎日の暮らし

Owner Post 233400 (2026-12-12): a separate adult path from zero toward everyday conversation and TOEIC L&R 800, quality
deciding length, no score or duration promise. The stage table and prerequisite chains are in `PLAN.md`; this file is the
authoring map for the A1+ stage (PLAN: "Describe routines and the past, make plans, short messages"). It is not published.
Gemini Neon drafts learner prose; Opus owns interface, editorial integration and educational QA; lead decides publication.

## Stage identity (decided 2026-12-13, Opus)

- Same course `english-adult`, same deck 大人の英語 and note type; new subdecks are appended to `deck_offsets` when a unit
  first has cards, so no published ID moves. Unit ids `d01`… (D for daily life; S = A0 sounds, A = A1 scenes, C = checks).
  Sidebar group `A1+ 毎日の暮らし`; the stage check C02 sits in group `A1+ まとめ`.
- What changes from A1: A1 taught fixed phrases inside one service scene. A1+ adds **grammar for meaning**: each unit has a
  short explanation with `pattern` tables, but every form is introduced inside a conversation an adult really has (small
  talk with a coworker or neighbor, plans with a friend, a call to a clinic), and practice asks for meaning before form.
- Kept from A1: model dialogue with a repair move, 8 key expressions, connected speech, repeat-after-me, practice, a
  reading, an **unscripted** role-play track (about 6 s per turn, one unexpected turn), an in-page **easier retry**
  (speed 0.8, about 9 s, sentence frames), a new listening with `repeat: 2`, a written reply on the 4-criterion rubric
  with three sample levels and an assessor other than the learner, a 5-item check, routing, cards. Receptive and
  productive scores stay separate.
- The learner now talks **about themselves** (routine, last weekend, plans), not only about a purchase. Role-play
  prompts let the learner choose true or invented answers; rubrics judge whether the content answers the question,
  never whether it is true.

## Route

| Id | Title (working) | Main content | Builds on | Minutes |
|---|---|---|---|---|
| D01 | 毎日のことを話す（現在形） | I work / get up / start at ~; usually, sometimes, never; on weekdays / on weekends; Do you ~? — Yes, I do.; What time do you ~?; he / she works, goes, has; doesn't, Does she ~?; How often ~? — once / twice a week. Scene: a new coworker in the break room; reading: a community-center class schedule; writing: a short self-introduction reply | A01F (times, days), S01 (numbers), C01 Q12/Q16–18/Q21 | 55 |
| D02 | 週末のことを話す（過去形） | What did you do on the weekend? — I went / had / saw / bought / stayed home; -ed sounds /t/ /d/ /ɪd/; 16 common irregular verbs; Did you ~? — Yes, I did. / No, I didn't.; was / were, How was ~? — It was great.; yesterday, last ~, ~ ago. Scene: Monday morning at work; reading: a friend's message about a day trip; writing: a reply about your weekend | D01 (do / does → did), A01C, A01D (shopping and station words reused as past events), C01 Q1/Q3/Q9/Q13 | 55 |
| D03 | 予定を立てて誘う（be going to・will） | What are you going to do on Saturday? — I'm going to ~; Are you free on ~?; Would you like to ~?; How about ~?; I'd love to. / Sorry, I can't. I have to ~.; I'll ~ for an offer on the spot (I'll send you the address); Let's meet at ~. Scene: inviting a coworker to lunch on the weekend; reading: an event flyer; writing: a reply to an invitation (accept, or decline with a reason and another day) | A01F (Is ~ okay for you? / That works for me. / Can we ~ instead?), D01, D02 | 55 |
| D04 | 電話で予約・連絡をする | Hello, this is ~. / Can I speak to ~? / I'd like to make an appointment. / Could you spell your name? / Can I leave a message? / I'll call back later. Clinic or restaurant by phone, leaving and understanding a voicemail | S01 (spelling, phone numbers), A01F, D03 | 55 |
| D05 | 困ったことを伝える | It doesn't work. / There's no ~ in my room. / I ordered ~, but this is ~. / I bought this yesterday, and it broke. / Could you ~? / I'm sorry to hear that. Hotel room, delivery, shop return; a polite written complaint | A01C (exchange), D01 (doesn't), D02 (past), D04 | 55 |
| C02 | A1+のまとめチェック | cumulative D01–D05 in the C01 shape: 24 receptive items tagged by unit (and by A1 lesson where an A1 phrase carries the item), an unscripted role-play mixing past, present and plans, a written message, routing; doubles as the skip check for the stage; no cards | all | 40 |

First increment (this branch): BLUEPRINT + D01, D02, D03. Second: D04, D05, C02.

## How C01 routing feeds A1+

- C01's last routing row (receptive at or above target, both productive tasks at or above target) now links D01. The other
  rows still send the learner back into A1 first; A1+ assumes those scene phrases, because D-unit dialogues recycle them.
- Each D unit opens with **3 retrieval items** (written fresh, never copied) on the A1 phrases it builds on, named after the
  C01 items that test the same phrases: D01 ← C01 Q12, Q16–18, Q21 (A01F days, times, rooms) and Q2/Q19 (S01 numbers); D02 ←
  Q1/Q9/Q20 (A01C) and Q3/Q13 (A01D), because the weekend story reuses buying and travelling; D03 ← Q16–18/Q21 (A01F proposing
  and accepting a time). A miss on the opener points to that A1 lesson before the new grammar.
- C02's item map will carry the same lesson column as C01, so one review list covers both checks. A learner who already
  passes C02 skips D01–D05.
- P00 is unchanged: its highest route still sends a learner to C01 first, and C01's pass row now continues into D01.

## Every A1+ unit

- **Explain** (8–10 min): 2 `pattern` tables at most, a table of forms, the 8 key expressions, one Japanese-speaker trap
  (D01: dropping -s; D02: *I goed* and *Did you went*; D03: *I'm going to Saturday*).
- **Practice** 24 items across 基本/標準 (choice, fill, order, translate); the choice-key guard applies.
- **Speaking**: one role-play with a turn that needs the new grammar (D01: "What does your partner / friend do on
  weekends?" needs third person; D02: "I called you on Sunday, but you didn't answer. Where were you?" (was / were); D03: rain on Saturday moves the plan to Friday).
- **Cards** 14–16 per unit: the 8 expressions, the forms that carry the grammar (D02 irregular past pairs as word cards),
  and situation words.
- **Checks** as A1: `--verify-asr --verify-anki` with 0 unresolved, a source-built solver packet for an independent key
  check, `npm run verify`, `npm run test:browser`, a page-turn walkthrough with screenshots, a site diff showing only
  english-adult and the shared index files changed.
