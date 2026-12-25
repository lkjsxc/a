# Authoring guide (every English course: english-g7, english-g8, english-g9, english-adult)

Edit only `<course>/source/`; `python english-tools/build.py <course>` generates `<course>/*.md`, `units/*.md`, `audio/`,
`anki/` (the deck files only when the course has cards). Check while writing:
`python english-tools/build.py <course> --draft --only-check` (venv `~/.cache/eng-g7-venv`). It must print JSON with
no `content error`; every word in `spelling` must be a real proper noun (add it to `source/wordlist-<unit>.txt`, one per line) or fixed.
A release build is `python english-tools/build.py <course> --verify-asr --verify-anki`; then `npm run verify` and `npm run test:browser`.

Pronunciation: `PRONUNCIATION` in build.py holds the words eSpeak misreads. `rhotic: true` in course.yaml puts the American r into the vowel of nurse,
work, first, her, which eSpeak writes without it (english-adult; the school courses keep their audio as it is).

Speech check (`--verify-asr`): faster-whisper small.en transcribes every track and card clip; script and transcript are compared as
canonical words (`asr_canon`: contractions, spelling variants in `ASR_SPELLING`, numbers spelled out). When that leaves errors, a
second pass compares numbers as digit strings (`digit_runs`), because Whisper writes spoken digits as numerals that cannot be spelled
back ("five five five two one eight" → 555-218, "ten forty" → 10:40); a wrong digit still counts as an error. A track with
`repeat: 2` is counted per playing: each copy of the script is compared with its own part of the transcript, split where the
two parts match best, and `AUDIO_TEST.json` gives `errorsByPass` (one diff over the doubled script can slide across the repeat
after a skipped line and report hundreds of errors for a few slips). This changes only the count, not which decode is kept, so
review entries stay valid. A word missed in one playing and heard in the other is usually a recognizer slip; still recheck it
with medium.en before listing it. Anything left must be
fixed in the text or listed in `source/asr-review.yaml` with `heard` exactly equal to small.en's transcript and a `reason` that cites the
reviewed phonemes and a medium.en recheck. Any change to the audio invalidates the entry.

## Course file `source/course.yaml`

`id` (the directory name), `title`, `label` (prefix of unit labels in titles: empty for Grade 7, `中2 ` for Grade 8, `中3 ` for Grade 9, so the
shared English sidebar never shows two plain S00), `units` with their sidebar `group`, and `anki`: note type `model_id` and
`model_name`, parent `deck` name, `deck_base_id`, card `media_prefix`, `note_prefix` and `deck_offsets`. `note_prefix` (Grade 8: `g8-`, Grade 9: `g9-`, Grade 7: none)
starts the NoteID field, which is also the TSV GUID column: card ids restart at `u01-001` in each course, and without the prefix a
Grade 8 TSV row replaced the Grade 7 TSV note with the same id on import (Anki 26.11). APKG GUIDs hash course id + card id. Each course has its own note type
and deck, so importing one course never changes another course's notes or study records. Never change a published ID or
deck name: Anki keys decks by ID and a renamed parent splits learners' subdecks on upgrade (tested with Anki 26.11, b2f1b04).
The site lists the courses in `site/build.ts` (`englishCourses`) and checks each in `site/check-english.ts` (add the course's `note_prefix` to its `notePrefix` map).
`english-adult` (label `大人 `, deck 大人の英語, NoteID prefix `ad-`) is its own site room, section 大人の英語 (`site/render.ts`): its lessons and
page turns never chain into the school course, and the course's design notes live in `english-adult/source/PLAN.md`.

## Unit file `units/<id>.md`

A supplementary lesson takes the id of the unit it follows plus a letter (`u14a`), is listed after that unit in `course.yaml`,
and its id is appended to `anki.deck_offsets` in `course.yaml` once it has cards, so existing URLs, note IDs and subdeck IDs never move.
Minutes are per-unit estimates; the course has no fixed total and no score target (owner Post 233400).

Front matter: `id`, `title`, `minutes` with keys from explain, practice, listening, reading, writing, speaking, check.
The sum must equal the unit's total in BLUEPRINT.md exactly. Do not write the H1; the build adds `# U06　title`.
Put `{{unit_minutes}}` right after the goals list. Follow `english-g7/source/units/u06.md` for section order and tone.

Fenced blocks (YAML inside; quote any string containing `? : # — [ ] { }` or starting with a quote):
- `pattern`: `rows` of `[role, word, kind]`, where kind is s (subject), v (verb), n (not), c (rest), q (question word, conjunction or that). Optional `caption`, `note`.
- `practice`: `level` (基本|標準|入試, omit only for the end-of-unit check), `type`, `instruction`, `items`. Every item needs `a` and `note` (Japanese explanation); `trap` is optional.
  - `fill`: `q` uses `___` per blank (Japanese prompt line, then `\n`, then the English line). `a` is a string or list (one per blank). `full` is the complete English sentence; the build checks that the answers produce it and shows it in the answer as 完成文.
  - `choice`: `options` list (2–4); `a` must be one of them. Quote options YAML would read as true/false/null (`"no"`, `"yes"`, `"on"`, `"off"`). Japanese options are rendered without `lang="en"`.
    The build fails when a page's keys lean on one letter: with 8 or more choice items, the most common letter may exceed its share under an even key (from each item's option count; a trailing わからない does not count) by 10 points at most, and no letter may be the answer 4 times in a row. Move the key by swapping options; keep options in their natural order where one exists (numbers, times, syllable stress, frequency scales, わからない last).
  - `order`: `words`; `a` must use exactly those words (case-insensitive); set `extra: 1` if one word is unused.
  - `correct`: `q` has exactly one error; `a` is the corrected sentence. If the error is a misspelling, list it in `misspelled: [word]` so the spelling check skips only that word.
  - `translate` / `write`: `a` is the model answer; `alt` lists other fully correct answers. Do not write contraction variants (I'm/I am, don't/do not…) as `alt`:
    for `translate`, `write`, `short` and `correct` the answer shows one line naming the pairs that may be written either way, each independently
    (`contraction_forms` in build.py; `english-tools/test_contractions.py`), and drops an `alt` that differs from an earlier answer only by contractions.
    A subject + be / will / have form at the end of a clause stays long (`Yes, I am.`, `what time it is?`), and the answer says so.
    Negatives (don't, didn't, wasn't, couldn't, mustn't, hadn't…) may end a clause (`No, I didn't.`) but stay short before their subject (`Didn't you go?`).
    Set `strict: "理由"` if only one form may be accepted.
  - `tf`: `a` is T or F. `short`: free short answer (Japanese or English).
  - Inline markup in `q`, options and notes: `**bold**`, `` `code` ``, `___` (a blank), and `<span lang="en">…</span>` for an English phrase quoted inside a Japanese question (all other HTML is escaped).
- `listen`: `id` `<unit>-l1`…, `title`, `task`, `lines` [{s: speaker, en, ja}], optional `repeat: 2`, `questions` (a practice block), `after`.
  Speakers: Narrator, Mika, Ken, Emma, Mr. Brown, Ms. Green, Mom, Dad, Tom, Lisa, Clerk, Daniel, Yuki; english-adult uses role labels only:
  Barista, Customer, Staff, Visitor, Woman, Man, and Woman 2 / Man 2 for the third speaker of a B2 three-person discussion. A line's optional `pause` (seconds) is the silence after it, kept also after the last line:
  an unscripted role-play track leaves about 6 seconds (9 in an easier retry) for the learner's own answer. Optional `speed` (default 0.9) slows a track. Optional `say` voices a line differently from `en`: a one-word line ending in a stop keeps its period in `en` but is voiced without it (`say: Ship`), since Kokoro voices a lone "Ship." with a vowel after the p (measured, P00).
- `reading`: `id` `<unit>-r1`, `title`, `voice`, `text` (paragraph list), `glossary`, `questions`, `chunks` [[en, ja]], `translation`. Consecutive `text` lines containing ` | ` render as a table inside the passage (first line = header row; separate list items or the lines of one `|-` block; a header alone fails the build), e.g. a status table in a multi-document reading; such a reading needs `audio: false`.
  `text` is plain: `**bold**` is printed as asterisks and voiced as "asterisk", so name a word a question asks about by quoting its sentence in the question (中3 E06).
  `voice: speakers` voices a dialogue passage: every paragraph is `Name: line` with a cast name, read in that speaker's voice
  (pick speakers whose voices differ; Lisa / Yuki / Mom / Woman share one, Ms. Green shares the Narrator's).
- `speak`: `id` `<unit>-s1`, `title`, `lines` [{s, en, ja}], `tip`. Produces a full track and a repeat-after-me track.
- `cards`: list of {id `<unit>-001`…, en, ja, ex, exja, kind word|phrase|sentence, optional hint, note}. 15–30 per grammar unit. In `en`, `~` marks a slot and `~ing` an -ing slot; both are silent in the card audio (`be good at ~` is read "be good at", `enjoy ~ing` "enjoy"). Use `say` to voice something else (the speech check then compares against `say`); a slot card that ends in a function word (`Is this the train to ~?`) is clearer voiced concrete (`say: Is this the train to Riverside?`), since a final bare "to" is heard as "too". Keep slots out of the middle of a pattern card: `It is ~ to ~.` is voiced "it is to", so write it concrete up to the last slot (`It is fun to ~.`). The voice puts a short murmur before the first consonant of some lone words (`face` heard as "vase"): `cut: 80` drops the first 80 ms of the word clip (80 to 110 so far). Otherwise try another `voice` (it also reads the example). A verb misheard alone in every voice (`assess`, `weaken`) is clear with `say: to assess`. A card that is a lone function word (`if`, `than`, `I'll`) gets eSpeak's weak form (/ðɐn/, heard as "then"); add a strong-form `PRONUNCIATION` override in `build.py` scoped to that card's `-w` id.

## Content rules
- english-adult: Japanese for adults (です・ます, no school or exam framing, no score, level or duration promise); A1 phrases taught as fixed units;
  productive tasks are an unscripted role-play track and a written reply, each with a 4-criterion rubric (0–2 points, 8 in total), samples at
  several levels and an assessor other than the learner where possible. A criterion of 課題 at 0 fails the task whatever the total.
  Receptive (choice) scores and productive (rubric) scores are recorded and routed separately.
- Japanese: warm, precise, plain style (です・ます), for a student who has just entered junior high. No childish address, no hype.
- Teach before testing: use only grammar from earlier units (see BLUEPRINT order). New words in a passage go in `glossary`.
- English must be natural American English. Original characters only (Mika, Ken, Emma Wilson from Canada, Mr. Brown the ALT, Ms. Green, Daniel, Yuki, Tom, Lisa).
  Avoid the name "Aoi" (the voice reads it as "AI"). Avoid symbols such as ~ inside audio lines. Write numbers in audio lines as words unless they are times (7:30) or ordinals (May 5th).
- Each grammar unit: 25–40 practice items across 基本/標準/入試, at least 2 listening tracks (one entrance-exam style with `repeat: 2`), 1 reading, 1 writing task with model answer and a 4-point self-check rubric table, 1 speak block, a 5-item end check, and cards.
- Answer keys must be unambiguous. If two answers are correct, list both in `alt`, or reword the question.
- Entrance-exam habits: exact spelling, capitals and punctuation, error diagnosis, listening discrimination, chunk reading, cumulative mixed review.
