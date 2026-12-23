# Adult English course: plan of the whole path

Owner Post 233400 (2026-12-12): a separate, efficient long-horizon path from zero English toward TOEIC Listening &
Reading 800, with everyday conversation and independent development of listening, reading, speaking and writing.
Eiken Grade Pre-1 is a rough reference for the broader skills. Quality decides length. The course is built like the
school course (`english-tools/build.py english-adult`) but published as its own site room (section 大人の英語), so its page
turns never chain into the school course. This plan lives in `source/` and is not published.

## The path as one design (2026-12-23)

**Learner.** A Japanese-speaking adult who starts from zero, or who keeps only scraps of school English, studies alone
in short sessions, and wants to talk with people as well as reach TOEIC L&R 800. The first case was not served until
now: S01-S03 teach letters and sounds, then A01 opened with a cafe dialogue at natural speed, and no page before D01
explained a sentence. Stage B (土台, foundation) fills that gap.

**Order.** Sounds and letters (S) → foundation sentences and first words (B) → service scenes (A) → daily life (D) →
practical errands (E) → conversation and stories (F) → work and public life (G) → timed sets, performance sets, wider
vocabulary and long sentences (T, K, M, V, R). A check (C) ends each stage and also lets a learner skip it.

**One lesson.** One situation carries everything. The learner recalls earlier material, hears a short dialogue, sees the
one or two sentence forms that made it work, learns the words it needs, says the lines aloud, practises, then reads,
listens to, speaks and writes new messages built from the same forms and words. The unscripted spoken task and the written
task are the goal of the lesson; the exercises before them exist to make them possible.

**Review, on three clocks.**
1. Inside a lesson: a form is met in the dialogue, explained, practised, then needed again in reading, speech and writing.
2. Across lessons: every lesson opens with recall of earlier lessons, and from B02 on its last practice set mixes old
   forms with the new one, so the learner must choose the form and not only fill it in.
3. Across days: the deck brings cards back at growing intervals. A stage check sends each miss to the lesson that taught it.

**Reused from the school course:** the build, voices, speech check, card format, and the order of the core grammar.
**Different:** no school year, textbook map or entrance-exam format; adult situations; phrases for repair and politeness
from the first scenes; speaking and writing tasks scored by rubric; stages that can be skipped by a check.

### What should make it efficient, checked against research

Claim: for the same hours, this order and review should leave more usable English than working through a textbook series
one topic at a time. **This is a design argument, not a measured result.** No study has compared this course with any
other, and nobody has calibrated it with real learners. The studies below support the parts, mostly over days or weeks.

| Design choice | Evidence | What it does not show |
|---|---|---|
| Explain a form briefly, then use it | Explicit instruction beat implicit instruction in three meta-analyses [1][2][3] | The size of the gain: it depends on the kind of test used [1] |
| Spread review over days | Spacing had a medium-to-large effect; longer gaps won on delayed tests; equal and expanding gaps did equally well (48 experiments, 3,411 learners) [4] | An ideal interval for this course |
| Mix old and new forms in practice | 115 Japanese learners, five English structures: mixed practice gave more errors in training and better results a week later [5] | Effects beyond one week, or on speech |
| Learn words deliberately, then meet them again | Word-focused activities gave about 60% on immediate meaning recall but 39% later [6]; words met only through input: 9-18% at once, 6-17% later [7] | That cards alone are enough: a quarter of forms were recalled on delayed tests |
| Teach sounds early | Pronunciation teaching had a large average effect (86 reports), larger with feedback [8], clearest for specific sounds in careful speech [9] | Better spontaneous speech overall. This site cannot give feedback |
| Repeat a speaking task | 32 Japanese learners grew more fluent over repeated tellings, mostly in the first three [10] | Lasting gains, or better accuracy |
| Cover frequent words on purpose | Japanese senior high school textbooks used mostly frequent words but few of them: most missed part of the first 560, and none covered half of any later 560-word band [11] | Anything about commercial series for adults |

**Vocabulary the goal needs.** One study put 95% coverage of TOEIC texts at about 4,000 words, or 3,000 word families
(5,500 and 4,500 for Eiken Pre-1) [12]. General reading and listening without help may need 8,000-9,000 and 6,000-7,000
families at 98% coverage [13]. The authors of the NGSL (2,809 words) and TOEIC Service List (1,250) report 98.5% coverage
of recent tests for the two together [14]. The deck has 1,032 cards with stage B. **This is the largest hole in the path**, and it is the
next work after stage B (stage W, mapped in `BLUEPRINT.md`): words taught in lessons and met again across them, not only a longer card list. The lists measure
coverage; they are not copied into the course.

**Hours.** All pages before stage B add up to about 53 hours. A table attributed to Saegusa (1985) puts 250 → 750 at about
1,150 hours; it is an old estimate, seen here only through a secondary source [15]. Whatever the true figure, these pages
alone cannot carry a beginner to 800. Learners also need wide listening, reading and conversation outside the course, and
the pages must never suggest otherwise. No page promises a duration or a score.

Sources (abstracts read 2026-12-23; full text only for 11 and 15, publisher's page for 14):
[1] Norris & Ortega 2000, doi:10.1111/0023-8333.00136. [2] Spada & Tomita 2010, doi:10.1111/j.1467-9922.2010.00562.x.
[3] Goo et al. 2015, doi:10.1075/sibil.48.18goo. [4] Kim & Webb 2022, doi:10.1111/lang.12479.
[5] Nakata & Suzuki 2019, doi:10.1111/modl.12581. [6] Webb, Yanagisawa & Uchihara 2020, doi:10.1111/modl.12671.
[7] Webb, Uchihara & Yanagisawa 2023, doi:10.1017/S0261444822000507. [8] Lee, Jang & Plonsky 2015, doi:10.1093/applin/amu040.
[9] Saito & Plonsky 2019, doi:10.1111/lang.12345. [10] Lambert, Kormos & Minn 2017, doi:10.1017/S0272263116000085.
[11] Nakayama 2022, doi:10.37546/JALTPCP2021-24. [12] Chujo & Oghigian 2009, The Journal of Asia TEFL.
[13] Nation 2006, doi:10.3138/cmlr.63.1.59. [14] Browne & Culligan, newgeneralservicelist.com/toeic-service-list.
[15] Bingham, Miyazaki Municipal University bulletin 23(1), Table 2, miyazaki-mu.repo.nii.ac.jp/record/1107.

## Ground rules

- Separate from the school course: its own placement, practice, assessments, deck (`english-adult`, tags
  `english-adult::…`) and note IDs. It may reuse verified school material where the content is the same (sound and
  spelling, core grammar explanations, the TTS/ASR/Anki pipeline), rewritten for adults: no school characters,
  no textbook mapping, adult situations (work, travel, services, health, housing).
- Receptive and productive evidence stay separate. A reading or listening score never stands in for speaking or
  writing. No conversion between exams, no score or duration promise.
- Two exams, two kinds of evidence. TOEIC L&R measures only listening and reading (multiple choice). Eiken Pre-1
  also tests writing and an interview, so speaking and writing need performance tasks with rubrics, model answers
  at several levels, and an independent assessor (a second reviewer or the learner's tutor). A static site cannot
  grade free production, so every productive task ships with a rubric, annotated sample answers and a self-check.
- Learners can skip what they already show: each stage opens with a short check, and passing it skips the stage.

## Prerequisite chains

Listening: phoneme contrasts (l/r, b/v, s/th, vowel length) → word stress and weak forms → linking and reductions
(gonna, wanna, did you → didja) → chunk listening at natural speed → answering a question within a few seconds
(TOEIC Part 2 style) → following a talk and predicting from the question first (Parts 3–4).

Reading: decoding and spelling patterns → sentence core (subject, verb, object, complement) → modifiers and clauses
(prepositional phrases, relative clauses, participles) → chunk reading left to right without translating back →
scanning forms, notices and e-mails → several linked documents under time (Part 7).

Grammar used for meaning, then for accuracy: be/do/have → tense and aspect → modals → comparison → infinitive and
gerund → passive → relative clauses → conditionals. Parts of speech and word families (decide, decision, decisive)
come early because they carry TOEIC Part 5 and help all writing.

Speaking: survival phrases → short answers with one detail → asking back and repairing a breakdown (Sorry, could you
say that again?) → telling a short past story → giving and defending an opinion with a reason and an example
(Eiken Pre-1 interview).

Writing: copying correct models → short messages (thanks, requests, scheduling) → e-mails with a clear purpose →
opinion paragraphs with reasons → summaries and essays (Eiken Pre-1 writing).

Vocabulary: measure coverage with level lists (CEFR-J A1–B2; see `english-g7/source/CURRICULUM_MAP.md` for the
method) and with the business and daily-service topics TOEIC uses (offices, meetings, travel, shopping, dining,
housing, health). Phrases and collocations are taught as units and recycled by spaced review.

## Stages

| Stage | Can do at the end | Prerequisites | Reuse from the school course |
|---|---|---|---|
| A0 Sounds and letters | Read and spell common words; hear the contrasts Japanese speakers merge | none | U01–U04 explanations and audio patterns, rewritten for adults |
| B Foundation (土台; mapped 2026-12-23, `BLUEPRINT.md`) | Say who you are, what you have and do, what and where things are; ask and answer basic questions; make simple requests, with about 240 first words | A0 | Order of U06-U14 grammar, all new adult material |
| A1 Survival | Introduce yourself, numbers, times, prices, ask for things and directions, fill in a form | A0 | Core of U05–U13 grammar (be, do, can, wh-questions, There is) in adult contexts, as fixed phrases on top of B |
| A1+ Daily life | Describe routines and the past, make plans, short messages | A1 | U15–U17 grammar |
| A2 Practical | Handle services, appointments, travel problems, simple workplace talk and e-mails | A1+ | none planned; new material |
| B1 Independent | Hold a conversation, tell a story, give opinions with reasons, read longer texts | A2 | none |
| B2 Work and public life | Follow three-person discussions and two-minute talks, read articles and three linked documents under time, speak for a minute and defend a view, write 150–200 word reports, complaints and proposals | B1 | none |
| B2+ Vocabulary breadth (V01-V08, C06; mapped 2026-12-14, V01-V08 and C06 built 2026-12-15) | Recognise and use about 240 more B1-B2 work and public-life words with their families and collocations, read 330-400 word articles in about 5 minutes | B2 | none |
| B2+ Long sentences (R01-R02; built 2026-12-15) | Find the main verb and skeleton of 30-45 word sentences, including clause subjects, conditions without if, causatives and long subjects (participles after nouns, contact clauses, the decision to ~ / the fact that ~), and restate them in short sentences | B2+ vocabulary (C06) | none |
| TOEIC L&R preparation | Timed original Part 1–7 sets, review routines, unseen progress checks | B2 | none |
| Broader reference (Eiken Pre-1 level skills) | Opinion essays and summaries, an interview with follow-up questions, wider vocabulary | B2, running alongside TOEIC preparation | none |

## First increment (pilot, built 2026-12-13: P00, A01, A01A, A01B)

1. Placement (about 10 minutes): sound contrasts, a few everyday listening items, a short reading, and one written
   reply. The result routes to A0, A1 or a later stage check; productive items are self-checked with a rubric and
   never mixed into the receptive score.
2. One everyday exchange (A1, ordering at a café or checking in at a hotel): model dialogue with audio and
   transcript, the key phrases on cards, then a prompt that needs an **unscripted** spoken reply (record and
   compare with the rubric), a listening check on a new version of the exchange, a short reading (menu or notice),
   and a written reply assessed with a 4-criterion rubric (task, accuracy, range, clarity) by someone other than the
   learner.
3. An easier retry (same situation, slower audio, sentence frames) and a new transfer scenario (a different
   service counter) using the same phrases without the frames.
4. Acceptance: checked answers and accepted alternatives, verified audio (ASR + phoneme review), tested deck
   import, a walkthrough by Opus, and no change to the school course's URLs, note IDs or other subjects.

Gemini drafts learner prose from public or original inputs. Opus owns the interface, integration and the
educational check before anything is published. Lead decides sequencing and publication scope.

Status (2026-12-13): published on main: P00 placement, A0 stage S01-S03, A1 service scenes A01, A01A (easier retry),
A01B-A01F (each with an in-page easier retry), C01, the cumulative A1 check; the A1+ stage D01-D05 (present, past,
plans, phone calls, problems) and C02, the cumulative A1+ check and skip check; and the A2 lessons mapped in
`BLUEPRINT.md`: E01 the present continuous (finding someone, what is happening now), E02 health and should (clinic and
pharmacy), E03 comparison (choosing a plan), E04 the present perfect for experience (hosting a visitor, reviews),
E05 just / already / yet and the past continuous (lost baggage, a hotel booking problem, a delay notice), E06 have to /
must / Would you mind ~ing? / if (covering for a colleague, an e-mail thread, rescheduling), each in the A1+ lesson
shape plus the A2 additions (quick replies by ear, a longer listening read question-first, a real-format document, a
40-70 word e-mail); and C03, the cumulative A2 check and skip check (28 receptive items in four parts tagged by
E lesson, an unscripted role-play with a 15-second story turn, an e-mail). C02's pass row links E01; E06 leads on to C03.
The A2 stage is complete. B1 (自立) is mapped in `BLUEPRINT.md` (F01-F06 + C04, finishing the grammar chain:
infinitive and gerund, passive, relative clauses, conditionals) and its first increment is built: F01 telling a story in
order (past perfect, when / while / before / after), F02 -ing and to after verbs and used to (classes and volunteering),
F03 opinions with reasons and polite disagreement (I don't think, because / so / although); the second increment adds
F04 passing on notices (the passive, says that, asked us to), F05 describing people and places (who / which / that /
where) and F06 negotiating with conditions (real and imagined if, Would it be possible to ~?); each in the A2 lesson shape
plus the B1 additions (a one-speaker talk followed with a printed graphic, two linked documents, word-form items, a
story turn and an opinion turn in the role-play, an 80-120 word paragraph). C03's pass and skip rows link F01; F06 leads
on to C04, the cumulative B1 check and skip check (30 receptive items in five parts, 5 per F lesson and tagged by the
A2 or A1+ lesson where it carries the item: two conversations, six quick replies by ear, a talk with a results table,
two linked documents and a newsletter article read in 10 minutes, word forms; an unscripted role-play with a story turn,
an unexpected message to pass on and an opinion turn; an 80-120 word opinion paragraph; routing back to the weak
lessons, and a skip row for F01-F06). The B1 stage is complete.
B2 (仕事と社会で使う) is mapped in `BLUEPRINT.md` (G01-G06 + C05) and its six lessons are built: G01 progress reports
(have been ~ing, has been / is being + past participle), G02 complaints (must / might / can't have + past participle,
should have, had to), G03 proposals (I suggest that we ~, so that / in order to, however / whereas / as a result), G04
meeting summaries (reported statements, questions and requests with the tense moved back), G05 describing data
(participles after nouns, non-defining which / who, rose / fell by ~ percent; a short report on a chart) and G06
reviews and balanced opinions (the third conditional, I wish, While it is true that ~; an opinion essay),
each in the B1 lesson shape plus the B2 additions (80 minutes, a three-person discussion, a two-minute talk with a
graphic, three linked documents or an article with sentence insertion, error correction items, a one-minute
unscripted explanation with a challenge and an unexpected turn, a 150-200 word piece of writing). C04's pass and skip
rows link G01; G06 leads on to C05, the cumulative B2 check and skip check (36 receptive items in five parts, 6 per G
lesson and some tagged by the B1 or A2 lesson they also lean on: three-person discussions, quick replies by ear with
statements among the prompts, a talk with a table, three linked documents and an article read in 15 minutes, error
correction and word forms; an unscripted one-minute explanation with a challenge; a 150-200 word report with a
proposal; routing back to the weak lessons, and a skip row for G01-G06). The B2 stage is complete.
The exam-format stage (試験形式の練習) has started after C05 with T01, the first timed set of original
listening and reading items in the TOEIC L&R part layout (named once, with a non-affiliation line; titles stay
exam-name-free): 66 items in about 55 minutes (about 11 minutes of audio), each track played once (Part 1 photos omitted in this version and said
so: quick replies 10, four conversations 12 (one three-person, one with a table), three talks 9 (one with a table),
incomplete sentences 12 tagged by lesson, two text-completion texts 8, single and double passages 15), static
target times (the site has no JavaScript), raw scores per part with a review routine and routing back to the G and C05
sections; no score conversion or prediction. C05's pass and skip rows link T01. T02 is the second unseen set in the
same layout (new scenes and names; the record compares with T01). K01 is the speaking and writing performance set
(no exam named; a broad reference only for its task types): a 60-70 word summary of a 230-260 word article, a
120-150 word opinion essay using two of four given points, a two-minute narration from four written steps (prep and
speaking silences in the track), and a four-question interview whose turns fit any answer; each task has its own
4-criterion rubric (0-2 each, 8 points), three samples at the three levels and reusable frames; the four results are
recorded separately and never converted. T01 and T02 route to K01; K01 routes back to G03/G04/G06/F01/F03 sections. K01's rubrics were then calibrated: two blind raters scored 40 simulated answers, the criteria where the wording did
not decide a score were rewritten as countable rules (6-word copied runs, silence seconds, error and reason counts),
and a second pair of raters checked the revision on the same answers plus 8 held-out ones; each task gained scoring steps,
and a scoring-practice section has six practice answers with hidden reference scores. Fresh raters then re-scored the 8 held-out answers on the final wording (32/32 criteria agree);
their two shared doubts (a lone 7-second silence; a late start counted twice) became countable rules. K02 is the second
performance set: the same four task types, times, limits and rubrics with new material (a summary of an article on
monthly repair cafes at a town library, an essay on a four-day week of longer days, a narration about a surprise farewell
party that has to move, and a four-question interview), three samples per task scored by those rules, and a record
table that compares each task and criterion with K01.
M01 (自分で作る実技課題) follows K02: how to make one's own set of the four tasks (choosing a 230-260 word article and
writing its three points, an essay question that can be argued either way with four viewpoints, a narration of four scenes with
bubbles, four interview questions recorded with the silences of the K tracks), the rule of doing a self-made set two or more weeks
later or swapping with a partner, scoring with K01's rubric tables (which words to replace, every count unchanged), a record
table and routing; no cards or audio (K02-N1 serves as the narration timer). K01's and K02's all-at-target rows link M01.
V01-V03 (B2+ 語彙を広げる, first increment of the V stage in BLUEPRINT.md) follow M01: hiring (V01), paying and billing
(V02) and orders and delivery (V03) at Harbor Point Supplies in Lakeview; 30 target words each (CEFR-J B1/B2 or common business
words outside it, none repeating an existing adult card), word families, collocations, 24 practice items, a 330-400 word
article read under time, two linked documents, a two-person conversation or a talk, four own-life sentences, an 8-item check and
30 cards. M01's last routing row and a new T01/T02 row for unknown words link V01.
V04-V06 (second increment) continue at the same company: selling and marketing a new own brand (V04), a trip to a
regional trade conference (V05) and a renovation of the leased head office (V06), in the same lesson shape. C06 checks
V01-V06 as a block. V07-V08 (third increment): office devices and the paid support plan (V07) and town life, health
insurance and the environment (V08); C06 then grows to cover V01-V08 and follows V08.
R01 (B2+ 長い文を読む, BLUEPRINT.md section R) follows C06: a four-step procedure for long sentences (main verb first, brackets,
skeleton, two short sentences) and three forms not taught before (What / Whether ~ as subject, Should / Had conditions without
if, have / get causatives), set in the Harbor Fix repair-service trial; C06's all-targets row links R01.
R02 follows R01: the same steps plus finding the head noun of a long subject, and three noun-phrase forms (a past participle
after a noun read apart from a past-tense verb, noun + subject + verb with that left out, the decision to ~ / the fact that ~
apart from a relative that), set in July-September after the trial; R01's pass and last routing rows link R02.
T01/T02 slow reading caused by rereading long sentences routes to R01 then R02 (a row above their slow-reading row).
Deck 大人の英語: subdecks A01, A01B, S01, S02, S03, A01C, A01D, A01E, A01F, D01-D05, E01-E06, F01-F06, G01-G06, V01-V08, R01, R02.
Next: a native-speaker listening sample across the published audio, then calibration with real learners. Lead decides
publication scope.
