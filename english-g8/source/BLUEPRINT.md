# Course blueprint — 中2英語（中1の総点検から）

Owner Posts 228387 and 233400 (2026-12-12): extend the school course from Grade 7 through junior-high completion and
entrance-exam preparation; quality decides length; no fixed total and no score target. Post 232516: Gemini writes the
learner-facing prose; Opus owns interface, editorial integration and educational QA. This file is the Grade 8 map for
authoring; it is not published. Grade 7 is `english-g7/source/BLUEPRINT.md`; the junior-high gap map is
`english-g7/source/CURRICULUM_MAP.md`.

## Course identity (decided 2026-12-13, Opus)

- Separate course `english-g8` with its own source, build report, audio and (once a unit has cards) its own Anki note
  type and deck: model 1733900000702 「英語中2（音声・つづり）」, parent deck 「英語 中2」, subdeck IDs
  1733900001000 + offset, media prefix `eg8`. Importing it never touches the Grade 7 notes, decks or review history,
  and the Grade 7 package stays byte-identical.
- One English room: the site lists Grade 7 then Grade 8 in the same sidebar and page order, so R03's next page is
  中2 S00. Unit labels carry the prefix `中2 ` (course.yaml `label`) so the sidebar never shows two plain S00 entries.
- The same builder (`english-tools/build.py <course>`), authoring rules (`english-tools/AUTHORING.md`), choice-key
  balance guard, option-type guard and site checks apply from the first page.

## Sources checked on 2026-12-13

| Source | Used for |
|---|---|
| MEXT 学習指導要領解説 外国語編 (see CURRICULUM_MAP) | the Grade 8 grammar items (文構造, 助動詞, 不定詞, 動名詞, 比較, 受け身) |
| 日野第一中 令和7年度 2年 年間指導計画 ([PDF](https://www.hino-tky.ed.jp/j-hino1/wysiwyg/file/download/1/6055)); the plan does not name the textbook; its unit features (Daily Life, Active Grammar, You Can Do It!, Let's Read) match NEW HORIZON | Apr U1 past, when, look/sound + adj; May U2 gerund, to-inf (noun), I think that; Jun U3 be going to, will, if; Sep U4 There is, SVOO, to-inf (adj); Oct U5 must, have to, It ~ to; U6 to-inf (purpose, emotion), because; U7 comparison; U8 want/make + O + adj |
| 江戸川区内中学 令和8年度用 SUNSHINE 2 年間指導計画 ([PDF](https://edogawa.schoolweb.ne.jp/1320040/download/document/18281263)) | Apr P1 future, gerund; May P2 that, when, if; Jun P3 to-inf (three uses); Sep P4 to-inf (emotion), must, have to; Oct P5 how to, look + adj, give + 人 + 物; Nov P6 comparison; Jan P7 like ~ better, teach/tell + 人 + how to; Feb P8 passive |
| NEW CROWN 2, Here We Go! 2 | not confirmed this round (no readable 2025 plan found); confirm before writing their columns |

Both readable plans put the future, conjunctions and infinitives/gerunds in Term 1, modals and sentence patterns in
Term 2, comparison in November, and (SUNSHINE) the passive in February.

## Route (S00–R03 staged; the whole Grade 8 route)

| Id | Title (working) | Group | Main content | Builds on (Grade 7) | Textbook placement |
|---|---|---|---|---|---|
| S00 | はじめに・中2の入口チェック (45 min) | 中2 第1部 | Grade 8 map, how the part works, 25-minute check of the Grade 7 foundations, routing table to Grade 7 units, review plan; no cards | U06–U17B | before Term 1 |
| U01 | 未来の文 be going to / will (57 min, staged) | 中2 第1部 | be going to + base (am/is/are by subject), will / won't, Will you ~? (request vs question), plans vs decisions on the spot, tomorrow / next ~ / this weekend, weather forecast listening | U06, U09 (modal + base), U16, U17B | SS P1 Apr; NH-type U3 Jun |
| U02 | 接続詞 when / if / that / because (60 min, staged) | 中2 第1部 | when + past (I was ~ing when ...), if + present for the future, I think / know / hope that ~, because vs so, comma rules | U13, U17A, U17B, U01 | SS P2 May; NH-type U1–U3 |
| U03 | to不定詞①（〜すること）と動名詞 (60 min, staged) | 中2 第1部 | want / like / try / need / hope / decide to; enjoy / finish / stop -ing; like to vs like -ing; gerund as subject | U07, U16 | SS P1/P3; NH-type U2 May |
| U04 | to不定詞②（〜するために・〜するための・感情の原因） (60 min, staged) | 中2 第1部 | purpose (went to ~ to ~), Why? — To ~., something to drink, time to ~, glad / sad to ~ | U13 (why / because), U03 | SS P3–P4; NH-type U4/U6 |
| R01 | 中2 1学期のまとめテスト (85 min, staged) | 中2 第1部 | cumulative U01–U04 + Grade 7 recycling, written-answer listening, e-mail reply | S00–U04 | end of Term 1 |
| U05 | 助動詞 must / have to / should / may・会話の表現 (63 min, staged) | 中2 第2部 | must / must not vs don't have to, has to, had to, should, may (permission, possibility), Shall I / we ~?, Would you like ~?, Could you ~? | U09, U15, U17 | SS P4 Sep; NH-type U5 Oct |
| U06 | 文の形　look ＋ 形容詞・give ＋ 人 ＋ 物・call ＋ A ＋ B (63 min, staged) | 中2 第2部 | look / sound / feel / become / get + adj, look like + noun, give / show / tell / teach / send / buy / make + 人 + 物 (to / for, it / them), call / name + O + C, make + O + adj | U14, U16, U17A, 中2 U03 | SS P5 Oct; NH-type U4/U8 |
| U07 | It is ～ (for ～) to ～・how to ～ (63 min, staged) | 中2 第2部 | It is easy / difficult / hard / important / necessary (for + object pronoun) to ~, Is it ~ for you to ~?, the same meaning as a gerund subject; how / what / where to ~ after know / learn / decide; tell / teach / show + 人 + how to ~; asking and giving the way (get to, Go straight, turn left / right, on your left) | U14, U17A, 中2 U02–U04, U06 | NH-type U5; SS P5/P7 |
| U08 | 比較①　-er / -est・as ～ as (63 min, staged) | 中2 第2部 | spelling (bigger, easier, larger), than, the -est in / of, as ~ as, not as ~ as, Which / Who is ~er, A or B? — A is. / A does. | U10, U13, U14, U15, U16 | SS P6 Nov; NH-type U7 |
| U09 | 比較②　more / most・better / best (63 min, staged) | 中2 第2部 | more / most with long adjectives, good / well → better / best, many / much → more / most, like A better than B, like ~ the best, Which do you like better, A or B?, survey-graph reading | U08, U13, U15, U15A | SS P6–P7; NH-type U7 |
| R02 | 中2 2学期のまとめテスト (85 min, staged) | 中2 第2部 | cumulative U05–U09 + U01–U04 and Grade 7 recycling, written-answer listening, class table + e-mail, story, opinion writing with reasons | S00–U09 | end of Term 2 |
| U10 | 受け身（先取り）　be ＋ 過去分詞・by ～ (63 min, staged) | 中2 第3部 | be + past participle (is / are / was / were by subject and time), regular -ed and irregular past participles from the 36 Grade 7 past forms (made, bought … / written, spoken, eaten, seen, taken, given, sung) plus build → built, by + object pronoun, by left out for people in general, made in / of / by, was given to me by ~, negatives, Is / Was ~ + pp?, When / Where was ~ + pp?, What language is spoken in ~?, active → passive in three steps, museum table + report | U06, U14, U17, U17A, U17B, 中2 U06 | SS P8 Feb; others Grade 8–9 |
| R03 | 中2総まとめテスト (85 min, staged) | 中2 第3部 | cumulative Grade 8 final (U01–U10, extra weight on the U10 passive) in the R01 / R02 shape, written-answer listening, volunteer table + e-mail, story, opinion writing with a passive, error analysis by unit, Grade 9 plan | all | end of Term 3 |

Minutes are set per unit when it is written. R01–R03 here are Grade 8 pages (english-g8/units/r01.md …); their labels
read 中2 R01 and so on.

## Every Grade 8 unit

- **Retrieval opener** (3–4 items) from the S00 routing rows that feed it, written fresh, never copied: U01 ← S00
  第2問-2/-4, 第4問-4 (modal + base, be agreement); U02 ← 第1問 問2, 第2問-5, 第3問B-3, 第6問 (past progressive,
  because); U03/U04 ← 第1問 問3, 第2問-7, 第4問-1/-3 (want to + base, -ing); U05 ← 第2問-1/-8 (third person, doesn't);
  U06/U07 ← 第3問A-1/A-2, B-1 (object pronouns, give + 人 + 物); U08/U09 ← 第2問-1, 第3問A-2 (third person, Ken's / mine).
  The same rows map to R03's error-analysis table, so a learner's R03 and S00 marks feed one review list.
- **Vocabulary**: 15–30 cards per grammar unit, prioritising the CEFR-J A1 words measured absent in CURRICULUM_MAP
  (Grade 8 units take could / must / should / would / than, the family, health, town and school nouns, and the
  adjectives easy, difficult, important, different, famous, expensive, delicious, excited / exciting, boring, angry).
  Re-measure coverage after each unit.
- **Skills strand** (CURRICULUM_MAP §3): a listening track with a written English answer, one data or survey reading
  from U02 on, e-mail or opinion writing with reasons (25–50 words), story reading for feelings and actions, a speaking
  task with a model answer and rubric.
- **Checks**: the key-balance guard, a blind solve of each test page from the rendered page, independent review of
  keys, alternatives and prerequisite order, `--verify-asr --verify-anki`, `npm run verify`, `npm run test:browser`,
  and an APKG compare proving the Grade 7 deck unchanged.

## S00 entry check (staged 2026-12-13)

Learner prose: Gemini Neon Web Task (run ask-p1l8sbrp) from the editor's design; editor decisions: option order, part
labels (A/B, 問1–3) matching the routing table, LINK lines appended to each explanation, the opening paragraph
reworded so it does not go stale when U01 appears. 25 items: listening 3 (2 choice + 1 written answer checking
wants to), verb forms 8, pronouns 2 + word order 3, error correction 4, reading 3 (2 choice + 1 written answer),
writing 2. Twelve choice keys, ア3 イ3 ウ3 エ3, no letter twice in a row. When U01 is published, update S00 §6's
"公開されしだい" line to link it.

## U01 future (staged 2026-12-13)

Learner prose: Gemini Neon Web Task (run ask-npxi5_g3, "4 Neon", Deeper analysis) from the editor's section-by-section
design; Opus edited it and placed the choice keys. Editor changes: a Grade 9 form removed from a transfer model
(help + O + base), unknown words replaced (too ~ for, arrive, won), a repeated example replaced, the three weather items
varied (Saturday rain vs Sunday sun in the exam listening, the morning in the dialogue item), a defensible distractor
(Yes, I will help.) replaced, card hints written in the course style. Retrieval opener from S00 第2問-2 (can + base),
第2問-4 / 第4問-4 (were, be agreement), plus is + -ing. 26 cards create the first Grade 8 subdeck (deck_offsets [u01]).
NoteIDs carry the course prefix `g8-` (course.yaml `anki.note_prefix`): without it a Grade 8 TSV row u01-001 overwrote
the Grade 7 TSV note u01-001 on import (Anki 26.11). Will-contractions (I'll, won't, ...) are accepted automatically.
Next: U02 when / if / that・because, opening with S00 第1問 問2, 第2問-5, 第3問B-3, 第6問.

## U02 conjunctions (staged 2026-12-13)

Learner prose: Gemini Neon Web Task (run ask-8izlvzn5, "4 Neon", Deeper analysis) from the editor's section-by-section
design; Opus edited it and placed the choice keys. Retrieval opener from S00 第1問 問2 / 第2問-5 / 第6問A (past
progressive, written fresh), 第3問B-3 (because inside a sentence) and U01 will, so `If it rains tomorrow, I'll ~.` is the
bridge. Teaching decisions: if versus when is decided by context only (a past event or a sure future → when; a
condition that may not happen → if); a present habit never offers both; because versus so is decided by meaning (the
wrong word reverses reason and result); one comma rule everywhere (when / if / because part first → comma, second → none;
comma before so; no sentence starts with So); think / know / hope stay in the present before that, so tense agreement
(Grade 9) never arises; `Because ~.` alone only answers Why ~?. Editor changes: Gemini's leaked self-corrections removed
(six fields), a gerund (practiced running), glad to ~ (U04), What if, instead and By the way replaced, an ambiguous
distractor (`I read a book when ...` is also past) replaced by reads, the order items shuffled and given the course's
capitalisation, need (U03) kept out of the transfer models. Blind solve (fresh Sonnet, rendered page + transcripts): all 29 choice
keys and both T/F matched; it exposed an odd order item (If you have time, I will help you → If I have time), an
L3 rain plan split over two lines (now one if-sentence) and a vague reading line (quiet things → stay home). The first Grade 8 data reading: a 30-student survey table
plus Mika's talk, one item from the table only, one needing table and text (11 − 4), one linking a person to a row.
28 cards append the U02 subdeck (deck_offsets [u01, u02]); a learner who imported the U01-only deck keeps its notes,
schedules and review log when importing this one. Next: U03 to-infinitive (noun) and gerund, opening with S00 第1問 問3,
第2問-7, 第4問-1 / -3.

## U03 to-infinitive (noun) and gerund (staged 2026-12-13)

Learner prose: Gemini Neon Web Task (run ask-zc5qo_xz, "4 Neon", Deeper analysis) from the editor's section-by-section
design; Opus edited it and placed the choice keys. Retrieval opener from S00 第1問 問3 / 第2問-7 / 第4問-1 (want to + base,
wants with a third-person subject), 第2問-6 / 第4問-3 (be + -ing, written fresh) and U02 because, so `I want to ~ because ~.`
is the bridge to opinion writing. Teaching decisions: three verb groups (want / hope / decide / need → to only; enjoy /
finish / stop → -ing only; like / love / start / begin → both, same meaning); a choice item never offers both to and -ing
after a verb that takes both, never offers `stop to` (grammatical with another meaning) and never offers `My hobby is to`
or `My dream is being`; a gerund subject takes is / was; the gerund is told from the progressive by the verb before -ing
and a time word (now, Look!); after at / about always -ing (be good at ~ing, How about ~ing?, both known with nouns from
Grade 7); hope to ~ (the subject's own action) versus U02's hope (that) ~. Purpose / emotion to-infinitives (U04), It is
~ to (U07), try / remember / forget -ing and go -ing stay out. Editor changes: `happy to be a member` (U04) removed from
the written-answer listening, unknown words replaced (instrument, baking, chef, pilot, nurse, hallway, coins, jokes),
an ambiguous fill (`My dream is to ___` accepts be and become) moved to the `is to` blanks, Japanese prompts added to the
order items, the story's `fingers felt bad` made `were sore` (glossed), the disagreeing writing model rewritten so its
reason supports the opinion, the rubric given the course's 観点 form. Blind solve (fresh Sonnet, rendered page + transcripts): all 31 choice and T/F keys matched; from its flags, `Stop playing ~, please.` and `It is important to get up early.` became accepted answers, the writing conditions now ask for a because-reason plus a For example, and the disagreeing model gives its reason with because, and a note says `stop to ~` has another meaning (U04 purpose). Builder: a card's `~ing` is silent like `~` (`enjoy ~ing` is read "enjoy"; the bare "ing" was voiced as "enjoying"). The first Grade 8 story reading for feelings and
actions (Ken and the guitar: happy → sad → glad → enjoys) and the first opinion writing with reasons (agree and disagree
models, 30–50 words). 28 cards append the U03 subdeck (deck_offsets [u01, u02, u03]). Next: U04 to-infinitive (purpose,
adjective use, emotion), opening with S00 第3問B-2 (There were ~) and U03 want to / decide to.

## U04 to-infinitive (purpose, after a noun, cause of a feeling) (staged 2026-12-13)

Learner prose: Gemini Neon Web Task (run ask-itzlcfbd, "4 Neon", Deeper analysis) from the editor's section-by-section
design; Opus edited it and placed the choice keys. Retrieval opener from S00 第3問B-2 (There were + a past time word,
written fresh), U03 want to / decide to / My dream is to and U13 / U02 Why — Because, so `Why ~? — To ~.` is the bridge.
Teaching decisions: the four uses are told apart by the word just before to (a verb → 〜すること; a noun or something /
anything / nothing → 〜するための; a sentence that could end there → 〜するために; glad / happy / sad / surprised / sorry →
〜して); `Why ~?` accepts both `To ~.` and `Because ~.`, so a choice item never offers a correct Because-answer as a
distractor and every written Why item lists both forms; glad and happy never share a choice item and every うれしい item
accepts both; `I want something to drink.` and `I want to drink something.` are both accepted; no order item can also form
`have to`; `stop to ~` is explained (U03 promised it) but never offered as a distractor. Kept out: It is ~ to (U07),
how / what to (U07), an adjective between something and to, too ~ to / enough to, would like. Editor changes: a reading
question that the e-mail alone answered replaced by one that needs the notice row and the e-mail (start time 10:00 versus
the 9:30 meeting time); the exam text's old friend renamed (Lisa is a classmate elsewhere); card hints that spelled the
whole word replaced in the course style; `very delicious` made plain; chunk splits rebuilt so the chunks cover the e-mail;
a front-placed purpose (`To borrow two books, I went ~.`), `In my town, there are ~` and the reading's tour-guide reason
accepted. The first Grade 8 notice-plus-e-mail data reading (a four-row library table with a Bring column) and the first
e-mail reply with a recommendation (two models). 28 cards append the U04 subdeck (deck_offsets [u01, u02, u03, u04]).
Next: R01, the Term 1 cumulative test (U01–U04 with Grade 7 recycling, written-answer listening, an e-mail reply).

## R01 Term 1 cumulative test (staged 2026-12-13)

Learner prose: Gemini Neon Web Task (run ask-256gi2fr, "4 Neon", Deeper analysis) from the editor's item-by-item design;
Opus edited it, placed the choice keys and wrote the answer table, the time plan and the integration. Shape and point
split follow Grade 7 R03 (50-minute test + 35 minutes of marking and review, 85 min; listening 20, grammar 16, order 12,
correction 8, table + text 12, story 16, writing 16). Every section mixes U01–U04, so most items need a decision between
two Grade 8 forms (will versus the present after if, to versus -ing, purpose to versus noun + to, because versus so)
or between a Grade 8 form and a Grade 7 form (be agreement, past progressive, taught). The U01–U04 teaching decisions hold:
no choice item offers two fully correct forms; every Why item accepts To ~. and Because ~.; glad and happy are both
accepted; the translation with 〜するつもりです accepts will and be going to, a book / books / some books, and the if-part
in either place. Editor changes: the survey talk no longer repeats the table's numbers (the table-only question asks
for the grandparents row; the pool question needs 12 − 5 from table and text); the story's brother is unnamed (Tom is a
classmate elsewhere) and the party moved to the same evening; Ken answers Mom's Why with To ~. in the listening; a cap
replaces a bag brought "because it will be hot"; the card examples were written fresh (the draft repeated each card
sentence). The error-analysis table links each item to its Grade 8 unit and the Grade 7 unit page. 12 cards append the
R01 subdeck (deck_offsets [u01, u02, u03, u04, r01]). Next: U05 modals (must / have to / should / may, Shall I ~?).

## U05 modals (staged 2026-12-13)

Learner prose: Gemini Neon Web Task (run ask-kylsp3s9, "4 Neon", Deeper analysis) from the editor's section-by-section
design; Opus edited it and placed the choice keys. Retrieval opener from S00 第2問-1 / 第2問-8 (third-person -s, doesn't with a
frequency word, written fresh), Grade 7 U09 can + base and Can I ~?, and U01 Will you ~?, so modal + base, May I ~? and Could you ~?
build on known forms. Teaching decisions: must / have to are taught as the same meaning at this level (must has one form and no
past; have to changes like a general verb: has to, had to, don't / doesn't have to, Do / Does ~ have to ~?); the central contrast
must not (ban) versus don't have to (no need) is offered in one choice item only with a sentence that decides it; no choice item
offers two fully correct modals (must with have to, should with must, may with will, May I with Can I, two of Could / Can / Will
you); every しなければならない item accepts must and have to, every 必要はない item don't have to and don't need to, every
してもいいですか item May I and Can I; Shall I / Shall we and Would you like / Do you like are decided by the answer (Yes, please. /
Yes, let's. / Yes, I do.); have to versus have + noun + to (U04) is explained, and order items with have / has to use verbs
without a noun object. Kept out: might, must for certainty, will have to, had better, Would you ~? as a request, Must I ~?,
Yes, you may. Editor changes: a Basic and an end-check option `is` removed (`Lisa is to wash ~` / `Emma is to leave ~` is formal
but grammatical), an exam option `may` replaced (`I think you may visit ~` is a sensible possibility), the blog's first blank
moved to a school rule, the speech-contest answer to `Does it have to be long?` made `No, it doesn't.`, ALTs that did not say
the prompted content removed (Shall I help you? for かばんを持ちましょうか), positional references removed from notes, the
camp reading titled みどり自然教室. Builder: U05 audio voices have to / has to as [hæftə] / [hæstə] in sentences, as the page
teaches (eSpeak gave /hæv tə/); card words alone keep the citation form (/hˈæftə/ alone was heard as "After"). Blind solve
(fresh Sonnet, rendered page + transcripts): all 33 choice and T/F keys matched (mechanical diff); from its flags,
`You should take a rest.`, `stay home` forms and `help you with your bag` forms became accepted answers, the written-answer lead
now says we → they, and the speaking tip no longer mentions have to (the dialogue has none). The first rules table plus report
reading (a five-row camp rules table, one question needing the table and the report) and the first advice e-mail (should +
because, two models). 28 cards append the U05 subdeck (deck_offsets [u01, u02, u03, u04, r01, u05]). Next: U06 sentence
patterns (SVC look / become + adj, SVOO give / show / tell + 人 + 物, SVOC call / name / make), opening with S00 第3問A-1 / A-2, B-1.

## U06 sentence patterns (staged 2026-12-13)

Learner prose: Gemini Neon Web Task (run ask-funu19r4, "4 Neon", Deeper analysis) from the editor's section-by-section
design; Opus edited it and placed the choice keys. Retrieval opener from S00 第3問A-1 (object pronoun after a preposition),
第3問A-2 (Whose — Lisa's), 第3問B-1 (gave + 人 + 物, written fresh) and Grade 7 U16 look + adjective. Four explanation sections:
verb + adjective (look / sound / feel / become / get, look like + noun), verb + 人 + 物 with the to / for rewrite, call / name +
A + B and make + A + adjective, and a shape-sorting table (A ＝ B versus 人 ≠ 物: make her a cake / make her happy, call me / call
me Yuki). Teaching decisions: no choice item offers two of look / sound / feel, become with get before an adjective, or call with
name; get is offered only as a wrong option before a noun (the page says get + noun means 〜を手に入れる, as in got a puppy, not that a noun cannot follow); to / for items use only give / show / tell / teach / send (to) and buy /
make (for); when the thing is it / them only the to / for shape is correct (give me it is an error row); every translate item that
allows both shapes lists both, and got / became before an adjective are both accepted; order items give the words of one shape
only. became and sent are taught as new past forms. Kept out: make + 人 + base form (Grade 9), keep / find / leave + O + adj,
sound like + noun, smell / taste, comparatives (no feel better), It is ~ to (U07), tell + 人 + how to (U07). Editor changes: a
defensible distractor replaced (`No, I'm not. I'm tired.` after `You look sleepy.`), `You sound well.` replaced (well is also the
adjective "healthy"), unknown past forms in cards removed (wore, blew), the survey speech no longer repeats the table's numbers
(the sports and time-with-friends questions need the table), an order item that duplicated the explanation and allowed two
orders replaced, the speaking tip rewritten (it claimed the h of her drops in named her; the audio has /nˈeɪmd hɜː/). Blind solve
(fresh Sonnet, rendered page + transcripts): all 32 choice and T/F keys matched (mechanical diff); from its flags, the get + noun
rule was reworded (above), `looks like new` (an idiom) was removed from a stem, 楽しい気持ち became うれしい気持ち (it invited makes me
fun), the 名づけた item names the verb, `That sounds exciting` is accepted, model (1) gained the comma its rubric asks for, and
section 3 shows What did you name ~?. Audio: the
card example `Ken looks sleepy` was heard as "can look", Aomori as "Ayamori" and the nickname Dani as "Danny", so the sentences were
changed (Mika looks, a big box of apples, Danny). Builder: the ASR canonicaliser drops a thousands comma before numbers ("2,000 yen"
is "two thousand yen"). The first survey-plus-speech reading where one answer (Tom's) is only in the text and its count only in the
table, and the first writing about a present (two models). 28 cards append the U06 subdeck (deck_offsets [u01, u02, u03, u04, r01,
u05, u06]). Next: U07 It is ~ (for ~) to ~ and how / what / where to ~, opening with S00 第3問A-1 (for her) and U04 to-infinitives.

## U07 It is ~ (for ~) to ~ and how to ~ (staged 2026-12-13)

Learner prose: Gemini Neon Web Task (run ask-1hrp2sma, "4 Neon", Deeper analysis) from the editor's section-by-section
design; Opus edited it and placed the choice keys. Retrieval opener from S00 第3問A-1 (object pronoun after for, written fresh), U03
gerund subject (Playing the piano is fun.), U04 noun + to (homework to do) and U06 show + 人 + 物, so `It is fun to ~`, `for her` and
`show me how to ~` build on known forms. Four explanation sections: It is + adjective + to ~ (It stands for the to-part and is not
translated; the same meaning as a gerund subject; negative, question, past), It is ~ for + 人 + to ~ (for right before to; object
pronoun), how / what / where to ~ (what to + a verb without its object; how / where to + a complete verb phrase), tell / teach / show
+ 人 + how to ~ (teach for skills, tell for information in words, show by doing) with asking and giving the way. Teaching decisions:
It is the only subject offered before is ~ to ~, and This / That / There appear only as wrong options when the to-verb has an object
(never `(___) is easy to use.`); of is offered only with easy / difficult / fun / interesting / dangerous / boring (It is kind of you is
correct English), to only with easy / difficult / fun (important to me can be correct); hard and difficult never share an item and
every 難しい translation accepts both; no item offers how and where with go / get to / buy / meet; no choice item offers two of tell /
teach / show, and the one 教える translation names teach; tell / teach / show + 人 + how to ~ is never rewritten with to / for; every
〜することは…です translation accepts It ~ to ~, the gerund subject and the to subject, and for-me items also For me, it is ~. New
words: hard (adjective), necessary, get to, turn, left / right (directions; left is also U17A's past of leave), straight, corner, building,
chopsticks, miso soup, mistake, conversation, advice, at first. Kept out: It is ~ that ~, It is kind of you to ~, It takes ~ to ~, too ~
to / enough to, when / which / whether to, tell / ask / want + 人 + to ~ (Grade 9), the way to ~, How to ~ as a subject.
Editor changes: Emma's repeated "I want to make miso soup" line cut, Daniel's `she showed me slowly` (show without an object) made
`she showed me how to hold them`, `history` (unknown) made `Japanese food`, the reading questions use `said` (chose is not a known past
form), card words that learners have not met replaced (bake, bakery, term), the writing models given what to / where to or a
destination and the rubric the course's 観点 form, and the speaking tip has no sound-change claim. Audio: the slot-pattern cards
`It is ~ to ~.` / `It is ~ for me to ~.` / `Is it ~ for you to ~?` voiced as "it is to" (meaningless), so they became `It is fun to ~.`,
`It is hard for me to ~.` and `Is it easy for you to ~?`; `on this street` was heard as "on the street", so Yuki says `Go straight from
here.`. Builder: `miso` is voiced /mˈiːsoʊ/ in U07 audio only (eSpeak stressed the second syllable, heard as "Misso"). Blind solve (fresh
Sonnet, rendered page + transcripts): all 32 choice and T/F keys matched (mechanical diff); from its flags, the 危険 fill gives a first
letter, older / big brother are accepted for 兄, the E2 distractors are as long as the key, writing model (1) is 48 words, and the L3
instruction asks for a sentence with a subject and a verb. The first letter-plus-answer reading (a survey table, Tom's letter and Ms.
Green's reply; Tom's problem is only in the letter and its count only in the table, worded differently) and the first how-to e-mail
(steps with First / Then / After that; two models). 28 cards append the U07 subdeck (deck_offsets [u01, u02, u03, u04, r01, u05, u06,
u07]). Next: U08 comparison ① -er / -est and as ~ as, opening with S00 第2問-1 and 第3問A-2.

## U08 comparison ① -er / -est and as ~ as (staged 2026-12-13)

Learner prose: Gemini Neon Web Task (run ask-tlttb1r4, "4 Neon", Deeper analysis) from the editor's section-by-section
design; Opus edited it and placed the choice keys. Retrieval opener from S00 第2問-1 (third-person -s, written fresh), 第3問A-2
(mine), Grade 7 U13 `Which ~, A or B?` with one, and a Grade 7 adjective (tall), so `My sister runs faster than me`, `bigger than
mine` and `Which is bigger, ~ or ~? — The blue one is.` build on known forms. Four explanation sections: -er than with the four
spelling rules (+er, e → +r, consonant + y → ier, short vowel + one consonant doubled) and the possessive after than when things
are compared; the + -est with in (a place or one group) versus of (all, the + number, the + plural with a number); as ~ as / not as
~ as (the plain form between; not as ~ as = the other is more, rewritten with -er than); Which / Who is ~er, A or B? answered
with is / does / did. Teaching decisions: -er versus -est is decided by than or by the + in / of, never both possible; a missing
the is tested only before a noun (is tallest in his class is defensible) and never before an adverb superlative, which accepts
both forms; in and of are offered only where the noun allows one; a choice between than me and than I is never offered, and
person comparisons accept both; Who is for people and Which and Who never share an item about people (Which is taller, Ken or
Tom? is not wrong), and the one 人を比べる translation accepts Which; not as ~ as rewrites accept both the -er and the opposite
-er sentence unless the first word is given; translations never accept an antonym rewrite, and the 昨日ほど寒くない item names as
~ as. Only short adjectives take -er / -est; long adjectives appear in as ~ as only, and more / most, better / best and like ~
better stay in U09 (not even as distractors). Real-world facts are limited to true ones (Mt. Fuji highest, Lake Biwa largest
and larger than Lake Kasumigaura, the Shinano River longest and longer than the Tone River, Mt. Takao lower than Mt. Fuji, Canada
bigger than Japan, giraffes the tallest animals); numbers above 100 appear only as digits in tables and the menu. New words:
than, tall, long, short, young, high, large, slow, mountain, river, lake, world, country, the same. Kept out: much / far +
comparative, twice as ~ as, one of the ~est, the second ~est, than any other, as ~ as possible, the same as ~, the + comparative.
Editor changes: katakana place names made みどり / 北 (course style), `How long will ~?` (not taught) made `How many minutes ~?`,
the `short` card rewritten (the draft leaked a self-correction), card hints rewritten in the course style and card examples that
repeated the reading replaced, model (2)'s `easier to get to` made `it is easy for her to get there` (U07), an order item that
put the name Tom in lower case rebuilt. Builder: the lone `than` card is voiced with the strong form /ðˈæn/ (eSpeak gave the weak
/ðɐn/, heard as "then"); the rule is now in AUTHORING (cards). Audio reviews: five isolated card words (the tallest in → "Inn",
run faster than → "then" before the silent slot, tall → "stall", high → "Hi", lake → "Like"; each heard exactly in a sentence)
and Tone → "Ton" in the second play of u08-l2 only. Blind solve (fresh Sonnet, rendered page + transcripts): all 33 choice and T/F
keys matched (mechanical diff); from its flags, the L3 lead line no longer misquotes the audio, the bike dialogue was rewritten
(Your bike is nice. It's bigger than mine.), the Ken's blank and the reading write item are pinned, and the scene items accept
more forms; declined: `Tom is younger than Ken.` as a second key for `Ken is not as old as Tom.` (it reverses the relation;
the note now says so). The first comparison data reading (a time-and-price table and Tom's blog: the way is only in the blog, its
minutes only in the table) and the first recommendation e-mail comparing two places (should + -er + -est + as ~ as; two models).
28 cards append the U08 subdeck (deck_offsets [u01, u02, u03, u04, r01, u05, u06, u07, u08]). Next: U09 comparison ② more /
most, better / best, like A better than B, like ~ the best, survey-graph reading.

## U09 comparison ② more / most and better / best (staged 2026-12-13)

Learner prose: Gemini Neon Web Task (run ask-oeda4fhd, "4 Neon", Deeper analysis) from the editor's section-by-section
design; Opus edited it and placed the choice keys. Retrieval opener from S00 第2問-1 (third-person -s, Yuki likes ~, written
fresh), 第3問A-2 (Ken's), U08 -er spelling (heavier) and U08 the -est of (fastest), so `Yuki likes math better than science`,
`more useful than Ken's` and the contrast with -er build on known forms. Four explanation sections: more / the most with long
adjectives (three or more syllables and most two-syllable words; consonant + y keeps -er; never both; as ~ as keeps the plain
form), better / best from good and well and more / most from many and much (more books), like A better than B / like ~ the best
with Which do you like better, A or B? and What ~ do you like the best? (he / she likes), and a summary that chooses the form
from the word and the answer from the question's verb (is / can / like). Teaching decisions: -er versus more is decided by the
word, and wrong options are more taller, interestinger, more good, gooder, the most good; a missing the is tested only before a
noun and never before best after like; like ~ more than ~ and like ~ the most are named once (section 3) and accepted in
written answers, but more / the most are never offered as options after like; good and well never share an item; I like A the
best is never a wrong option for a two-choice question; in / of, Who / Which and not as ~ as follow U08; quiet, simple, friendly,
fun and other two-form adjectives never take a comparative. Kept out: worse / worst, less / least, much / far + comparative,
one of the most ~, more than + number, most meaning 大部分, prefer, more / most with adverbs, as well as. No real-world rankings:
every comparison is about the course's people, Midori City places or the speaker's opinion. New words: popular, useful, season,
subject, fall (秋), favorite (card), more, most, better, best. Editor changes: katakana place names made みどり (寺・モール・駅),
practice and check items that repeated an explanation or example sentence rewritten (story / shop / movie / game / test / Ms.
Green / cake), card examples with unknown words replaced (comfortable, bridge, area, café, jacket, health, leaves turn red) and
card hints rewritten in the course style, sentence-card examples made different from the card sentence, the speaking dialogue reordered so Ken does not ask Emma to choose after she has named her favorite,
the writing rubric given the course's 観点 form. Audio: the card example `Mika reads more books than Ken.` was heard as "Meeker
... than can" and became `Lisa reads more books than her brother.`; four isolated card phrases are reviewed (more interesting
than → "then", the most popular in → "inn", more books than → "then", sing better than → "than" dropped; each example heard
exactly). Blind solve (fresh Sonnet, rendered page + transcripts): all 33 choice and T/F keys matched (mechanical diff); from its
flags, the clerk's line names the bigger umbrella, each writing model has a comma (the rubric checks commas), the prerequisite
line names U14, translate 4 no longer repeats order 3, 歌えます names can, わくわく gives a first letter and the speaking tip quotes
a line in the dialogue; declined: will, when + past and umbrella as unknown (U01, U02, Grade 7), and `Spring is.` as too short
(the instruction asks for a subject and a verb, as in U08). The first survey-graph reading (a bar table of 32 students and
Lisa's report: her season is only in the report, its count only in the graph) and the first opinion writing with a reason
(books or movies; two models). 28 cards append the U09 subdeck (deck_offsets [u01, u02, u03, u04, r01, u05, u06, u07, u08, u09]).
Next: R02, the Term 2 cumulative test (U05–U09 with U01–U04 and Grade 7 recycling, data task, story, opinion writing).

## R02 Term 2 cumulative test (staged 2026-12-13)

Learner prose: Gemini Neon Web Task (run ask-rsxec55q, "4 Neon", Deeper analysis) from the editor's item-by-item design;
Opus edited it, placed the choice keys (12 points per letter, no four alike in a row) and wrote the answer table, the time
plan and the integration. Shape and point split follow R01 (50-minute test + 35 minutes of marking and review, 85 min;
listening 20, grammar 16, order 12, correction 8, table + text 12, story 16, writing 16). Every section mixes U05–U09, so
most items need a decision between two Grade 8 forms (must not versus don't have to, look versus look like, show it to me,
how to versus what to, for in It is ~ for ~ to ~, not as + plain form + as, better from well, -er versus more) or between a
Grade 8 form and a Grade 7 form (has to with Ken, must + base form, gave / bought). The U05–U09 teaching decisions hold: no
choice item offers two fully correct forms; every しなければならない answer accepts have to, must and need to; every 難しい
translation accepts difficult and hard and the -ing and to subjects; Why accepts To ~. and Because ~.; like takes better and
is never offered more. Formats: written-answer listening (have to, show + them + how to ~ with you → they / I → he), a class
table + Mika's e-mail where prices and times are only in the table (the class she wants is only in the e-mail, its day only
in the table), a story read by its connectives (Last summer, Then, One evening in October, Now, Next Sunday) with a feeling
and its cause (surprised and glad to get it) and a comparison whose direction is tested (her messages are longer than his),
and an opinion with four conditions (better, because, It is ~ for me to ~, should / must / have to; two models, morning and
night). Editor changes: every test sentence that repeated a U05–U09 sentence was rewritten (2A-2 You look cold + Shall I close
the window, 2A-3 answer this question, 2B-2 this computer, order 3 Which fruit, correction 2 Lisa looked like happy,
correction 3 Tom's dog more bigger, 7A-1 sing English songs, 7A-2 my uncle + a T-shirt, the second writing model); the
stranger in the way-finding dialogue became Emma (no unnamed voice), with "don't turn at the first corner" so the wrong option
is heard; "What about" and "so many" became known forms; the gift dialogue's cup is "usually expensive"; four cards whose
sentence or example repeated U05 / U07 / U09 were rewritten (at first is already a U07 card and became in the morning).
12 cards append the R02 subdeck (deck_offsets [..., u08, u09, r02]). Next: U10 受け身（先取り）.

## U10 passive (staged 2026-12-13)

Learner prose: Gemini Neon Web Task (run ask-e5e2lw7m, "4 Neon", Deeper analysis) from the editor's section-by-section
design; Opus edited it and placed the choice keys. The only Term 3 grammar unit (group 中2 第3部 3学期の文法), called 先取り because
SUNSHINE teaches the passive in February of Grade 8 and the other series in Grade 9. Retrieval opener from S00 第2問-4 (were with a
plural subject, written fresh), 第3問A-1 (her after for), Grade 7 U17A wrote and U06 are with two subjects, so `These cups were made`,
`by her`, `was written` and `are spoken` build on known forms. Four explanation sections: be + past participle (the object becomes
the subject; be by subject and time; regular past participle = -ed form), irregular past participles (same as the past: made, bought,
found, taught, read, built; different: written, spoken, eaten, seen, taken, given, sung; new verb build), by + object pronoun with by
left out for people in general, made in / of / by and `was given to me by ~` (中2 U06 give + 物 + to + 人), negatives, questions and
the three rewriting steps. Teaching decisions: is / are / was / were are decided by the subject and a time word, never offered without a
time clue; wrong participle options are the past form where it differs, the base form and -ing; active-versus-passive choices use only
verbs that need an object there (never open, close, start, finish, sell, change, cook, wash or read); with and from are never wrong
options after a past participle (made with my grandmother, a present from my aunt are correct); made in versus made of is decided by
place or material, made from never offered; answers to Is ~ spoken? use it is / it was; rewrites keep the tense and name the first word;
translations that an active sentence could also answer say （受け身の文で）. Kept out: participles before or after a noun (a picture taken
by ~), the present perfect, modal passives (can be seen), be born, idiomatic passives (be interested in, be known to, be made from),
passives of call / name / make + A + B, the person-subject give passive (I was given ~), By whom / Who ~ by. Real-world facts are limited
to languages (English and French in Canada; English in America, Canada, Australia, New Zealand; Japanese in Japan) and rice eaten in
many countries; everything else is Midori City. New words: build, built, wood, paper (紙), glass (ガラス), language and the seven
irregular past participles. Editor changes: katakana place names made みどり, a glass cup "made by my grandmother" in writing model (1)
made a wooden cup by the grandfather, sentence-card examples that repeated the card replaced, unnatural card examples replaced (`is seen
from our classroom` needs can be, `want to build a park` had a mismatched translation), card hints rewritten in the course style
(is + use の過去分詞 + by), a reading distractor that could be defended (Ken's grandfather used a desk like it) replaced by Ken's friends,
the diary's card made something Mika bought (so `is made of` is true now), practice items that repeated an explanation sentence
rewritten (order 2 at Midori Temple, translate 3 Australia), and the mechanical sweep's three repeats rewritten. Blind solve (fresh Sonnet, test page cut at 3. 採点と復習): 33/33 keys; applied from its flags: the table column Made in (a year) renamed Year made so made in stays place-only, a by many people exception added to the drop-by-people rule, the desk answer names Midori Junior High School, Emma's town is said to be in Canada (L1, the dialogue item) and the diary says she went back to Canada for the winter vacation, the Was / Is scene item names both openings, was not accepted beside wasn't, the visited-by card gloss shortened to 〜が訪れる, the speaking translation no longer adds オーストラリア, the preface says 3学期. Declined: the is written option for Mr. Brown wrote this book stays wrong (the item teaches keeping the tense), and the label Made in: Midori City, 1935 stays (place, then year, as on a real label). The first museum table
plus report reading (Ken's favorite is only in the report, its material only in the table) and the first show-and-tell writing (two
passives, by / made in / made of, a because-reason; two models). 28 cards append the U10 subdeck (deck_offsets [..., r02, u10]).
Next: R03, the Grade 8 final test (U01–U10, R01 / R02 shape, error analysis by unit, Grade 9 plan).

## R03 Grade 8 final test (staged 2026-12-13)

Learner prose: Gemini Neon Web Task (run ask-r1yt0wtw, "4 Neon", Deeper analysis) from the editor's item-by-item design;
a fresh agent converted the draft to source, and Opus edited it, kept the choice keys (ア4 イ4 ウ5 エ5, no four alike in a
row) and wrote the answer table, the time plan and the integration. Shape and point split follow R01 / R02 (50-minute test
+ 35 minutes of marking and review, 85 min; listening 20, grammar 16, order 12, correction 8, table + text 12, story 16,
writing 16). It covers U01–U10 with extra weight on the U10 passive (about a third of the points), so most items need a
decision between the passive and the active, was and did in a passive question, written and wrote, will and the present
after if, to and -ing after enjoy, had to and must for the past, more and -er, not as + plain form + as, or Could you +
teach me how to ~. The U01–U10 teaching decisions hold: no choice item offers two fully correct forms; Who wrote ~? accepts
the active (wrote them / did) and the passive (They were written by ~.); しなければならない accepts have to and must; Why
accepts To ~. and Because ~. and both give patterns; 雨が降ったら accepts rains and is rainy, will and be going to, stay home
and stay at home, the if-part in either place. Formats: written-answer listening (passives in a teacher's talk about letters
from New Zealand; you / our → they / their, or we / our as a class member), a volunteer table + Daniel's e-mail where times
are only in the table (the longest and the early start are only in the e-mail), a story read by its connectives (Last fall,
Then, In December, After that, In March, Now) with a feeling and its cause and three passives that say who did what, and an
opinion with four conditions (should, a passive, because, a comparison; two models, a river and a paper shop). Editor
changes: the festival ends at 3:30 so the beach cleaning is the only longest; every test sentence that repeated an earlier
page was rewritten (Did your mother buy it for you? with No, she didn't so Her mother is a heard distractor, Would you like
something to drink with that?, the castle built about four hundred years ago, how to get to the castle, She didn't know what
to buy, When was this bridge built?, My cat is not as big as yours, This box was made by my uncle, the option He will study
at the library); the second listening question names Ms. Green's students; Daniel signs the e-mail; three cards that repeated
earlier cards or U10 answers were rewritten (These chopsticks are made of wood, This river is not as long as that one, early
in the morning); ミドリ → みどり; the score bands set no target. Blind solve (fresh Sonnet, test page cut at 3. 採点と復習): 18/18 keys and every written answer accepted; applied from its flags: for playing is named as wrong in the 第4問-4 note, and the second listening answer accepts at our school. Declined: the story-order item keeps ア〜エ events with ア〜エ options (the R01 / R02 / Grade 7 R03 format), 第7問A-2 already accepts will / be going to and stay (at) home, the 第6問 問2 question does not name the letter (that would give the answer), and the short-dialogue questions stay audio-only. 12 cards append the R03 subdeck (deck_offsets
[..., u10, r03]); the 誤答分析表 links every item to its Grade 8 unit and, where the Grade 7 form is the root, the Grade 7
unit; the plan ends with a Grade 9 table (passive continued, present perfect, want + 人 + to, relative pronouns) linked to
the Grade 8 units it grows from. With R03 the whole Grade 8 route is staged. Next: Grade 9 planning, or a learner trial of
Grade 8.
