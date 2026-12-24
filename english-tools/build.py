#!/usr/bin/env python3
"""Build one English course (english-g7, english-g8, english-g9, english-adult) from <course>/source/.

Usage: python english-tools/build.py <course> [options]

Outputs (all committed, all published by site/build.ts):
  <course>/*.md, <course>/units/*.md   rendered study documents (Markdown + safe HTML)
  <course>/audio/*.mp3                  listening, reading and shadowing audio (Kokoro-82M TTS)
  <course>/anki/<course>.apkg           Anki package with embedded card audio (only when the course has cards)
  <course>/anki/<course>.tsv            the same notes as UTF-8 TSV
  <course>/BUILD_REPORT.json            minutes, counts, audio inventory and content-check results

Per-course settings live in <course>/source/course.yaml: the unit label, the Anki note type, deck names and IDs, the
card media prefix and the frozen subdeck offsets.

Options:
  --verify-asr    transcribe every audio file with faster-whisper and compare with its transcript
  --verify-anki   import the APKG and TSV into fresh collections with the official Anki backend
Neither verification is recorded as passed unless it actually ran.
"""
from __future__ import annotations

import argparse
import hashlib
import html
import json
import os
import re
import shutil
import sqlite3
import subprocess
import sys
import tempfile
import unicodedata
import zipfile
from collections import Counter
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import yaml

# Shared build host: keep each worker single-threaded (ONNX Runtime, OpenMP, BLAS); parallelism comes from --jobs.
for _var in ("OMP_NUM_THREADS", "OPENBLAS_NUM_THREADS", "MKL_NUM_THREADS"):
    os.environ.setdefault(_var, "1")

REPO = Path(__file__).resolve().parents[1]
# Set by configure() for the course being built; ProcessPoolExecutor workers inherit them (fork).
ROOT = SRC = AUDIO = ANKI = CACHE = Path()
COURSE: dict = {}
# Raw transcripts keyed by the audio content hash, shared by every course (the name predates english-g8).
ASR_CACHE = Path.home() / ".cache" / "eng-g7-asr" / "small.en-int8-beam5"
MODEL_DIR = Path(os.environ.get("KOKORO_DIR", Path.home() / ".cache" / "eng-g7-models"))


def configure(course_id: str) -> dict:
    """Point the build at REPO/<course_id> and load its course.yaml."""
    global ROOT, SRC, AUDIO, ANKI, CACHE, COURSE
    if not re.fullmatch(r"english-[a-z0-9-]+", course_id) or not (REPO / course_id / "source" / "course.yaml").exists():
        raise SystemExit(f"unknown course {course_id!r}: expected a directory with source/course.yaml")
    ROOT = REPO / course_id
    SRC, AUDIO, ANKI = ROOT / "source", ROOT / "audio", ROOT / "anki"
    CACHE = Path.home() / ".cache" / course_id
    COURSE = yaml.safe_load((SRC / "course.yaml").read_text(encoding="utf-8"))
    if COURSE.get("id") != course_id:
        raise ContentError(f"{SRC / 'course.yaml'}: id must be {course_id}")
    return COURSE


def label(uid: str) -> str:
    """Unit label shown in titles and lists: the course prefix (中2 for english-g8) plus the id (S00, U14A)."""
    return f"{COURSE.get('label', '')}{uid.upper()}"

MODEL_FILES = {"kokoro-v1.0.onnx": "7d5df8ecf7d4b1878015a32686053fd0eebe2bc377234608764cc0ef3636a6c5",
               "voices-v1.0.bin": "bca610b8308e8d99f32e6fe4197e7ec01679264efed0cac9140fe9c29f1fbf7d"}

CATEGORIES = [("explain", "解説"), ("practice", "練習"), ("listening", "聞く"), ("reading", "読む"),
              ("writing", "書く"), ("speaking", "話す"), ("check", "確認")]
CAST = {  # speaker label -> Kokoro voice. All characters are original to this course.
    "Narrator": "af_heart", "Mika": "af_sarah", "Ken": "am_michael", "Emma": "af_bella",
    "Mr. Brown": "am_fenrir", "Ms. Green": "af_heart", "Mom": "af_kore", "Dad": "am_puck",
    "Tom": "am_puck", "Lisa": "af_kore", "Clerk": "am_eric", "Daniel": "am_adam", "Yuki": "af_kore",
    # english-adult: role labels only (adult service situations, no school characters)
    "Barista": "af_sarah", "Customer": "am_michael", "Staff": "am_fenrir", "Visitor": "af_bella",
    # Woman is af_kore: af_nicole paused about 0.9 s inside sentences and spoke at 115 wpm against 168 (measured, t01-l2)
    "Woman": "af_kore", "Man": "am_adam",
    # english-adult B2: the third speaker in a three-person discussion, a voice distinct from Woman and Man
    "Woman 2": "af_bella", "Man 2": "am_michael",
}
CARD_VOICE = "af_bella"
LEVELS = {"基本": "basic", "標準": "standard", "入試": "exam"}
LEVEL_LABEL = {"基本": "基本", "標準": "標準", "入試": "入試チャレンジ"}
KANA = "アイウエオカキク"
CONTRACTIONS = [("I'm", "I am"), ("you're", "you are"), ("he's", "he is"), ("she's", "she is"),
                ("it's", "it is"), ("we're", "we are"), ("they're", "they are"), ("that's", "that is"),
                ("what's", "what is"), ("who's", "who is"), ("where's", "where is"), ("how's", "how is"),
                ("isn't", "is not"), ("aren't", "are not"), ("don't", "do not"), ("doesn't", "does not"),
                ("can't", "cannot"),
                # will (english-g8 U01 on): no Grade 7 or S00 source contains these, so their pages do not change
                ("I'll", "I will"), ("you'll", "you will"), ("he'll", "he will"), ("she'll", "she will"),
                ("it'll", "it will"), ("we'll", "we will"), ("they'll", "they will"), ("won't", "will not"),
                # present perfect (english-g9 U01 on): "have not" / "has not" occur only before a past participle in the courses
                ("haven't", "have not"), ("hasn't", "has not"),
                # past and modal negatives (english-g7 U17 on): didn't, wasn't / weren't, couldn't, would / should / must not.
                # Not in the ASR word folding below, so audio checks stay unchanged.
                ("didn't", "did not"), ("wasn't", "was not"), ("weren't", "were not"), ("couldn't", "could not"),
                ("wouldn't", "would not"), ("shouldn't", "should not"), ("mustn't", "must not")]
ASR_CONTRACTIONS = CONTRACTIONS[:CONTRACTIONS.index(("didn't", "did not"))]
# I've / you've / we've / they've stand for have only as a helping verb: "I have a dog" never becomes "I've a dog",
# so the full form is shortened only before never / ever / been or a past participle (-ed or one listed here).
PERFECT_SHORT = [("I've", "I have"), ("you've", "you have"), ("we've", "we have"), ("they've", "they have")]
# he's / she's / it's ... also stand for has, written short only before "been" in the courses (She's been there twice).
HAS_SHORT = [(f"{w}'s", f"{w} has") for w in ("he", "she", "it", "that", "what", "who", "where")]
# hadn't stands for had not only before a past participle in the courses (I hadn't checked the weather).
HAD_SHORT = [("hadn't", "had not")]
PARTICIPLE = re.compile(r"(?:never|ever|been|[a-z]{2,}ed|eaten|seen|taken|given|written|spoken|sung|swum|ridden|met|heard|"
                        r"read|made|bought|found|taught|told|built|sent|left|lost|brought|caught|had|done|gone|known)(?![A-Za-z'])", re.I)


class ContentError(Exception):
    pass


def esc(text) -> str:
    return html.escape(str(text), quote=True)


def inline(text) -> str:
    """Tiny, safe inline markup for YAML strings: **bold**, ___ blank, `code`."""
    out = esc(text)
    # An English phrase quoted inside a Japanese question: <span lang="en">...</span> survives escaping.
    out = re.sub(r"&lt;span lang=&quot;en&quot;&gt;(.+?)&lt;/span&gt;", r'<span lang="en">\1</span>', out)
    out = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", out)
    out = re.sub(r"`(.+?)`", r"<code>\1</code>", out)
    out = re.sub(r"[(（]___[)）]", "（　　　）", out)  # "(___)" in a question is one blank, not "(（　　　）)"
    out = out.replace("___", "（　　　）")
    return out


def lines(text) -> str:
    """A question or passage: its own line breaks separate sentences (i), (ii) or a passage from the task, so keep them."""
    return "<br>".join(inline(x) for x in str(text).strip().split("\n"))


def en(text) -> str:
    return f'<span lang="en">{inline(text)}</span>'


JA = re.compile(r"[ぁ-んァ-ヶ一-龠]")


def opt(text) -> str:
    """A choice option: English options are tagged lang="en"; Japanese options (内容一致など) are not."""
    return inline(text) if JA.search(str(text)) else en(text)


def norm_words(text: str) -> list[str]:
    text = text.lower().replace("’", "'")
    text = re.sub(r"[^a-z0-9' ]+", " ", text)
    return [w.strip("'") for w in text.split() if w.strip("'")]


# A subject + be / will / have contraction cannot end a clause: "Yes, I am." never becomes "Yes, I'm.", nor "what time
# it is?" "what time it's?" (answers-checklist). Negatives can: "No, I don't."
CLAUSE_END = r"(?=\s*(?:[.,!?;:—]|$))"
BEFORE_PARTICIPLE = r"(?= " + PARTICIPLE.pattern + ")"
INVERTED = r"(?! (?:I|you|he|she|it|we|they)\b)"  # not "there": Ken wasn't there.


def _cased(word: str, like: str) -> str:
    return word[0].upper() + word[1:] if like[0].isupper() else (word if word.startswith("I") else word.lower())


def contraction_sites(sentence: str) -> tuple[list[tuple[str, tuple[str, str]]], list[str]]:
    """Every single contraction toggle in a sentence as (new sentence, (short, full)), and the full forms that stay
    long because they end a clause."""
    out, kept_long = [], []

    def toggle(short, full, both=r"", full_only=r"", not_after=r""):
        subject_verb = not short.endswith("n't")
        for a, b in ((short, full), (full, short)):
            ahead = both + (full_only if a == full else "")
            behind = not_after if a == full else ""
            for m in re.finditer(r"(?<![A-Za-z'])" + behind + re.escape(a) + r"(?![A-Za-z'])" + ahead, sentence, re.I):
                if a == full and subject_verb and re.match(CLAUSE_END, sentence[m.end():]):
                    kept_long.append(full)
                    continue
                out.append((sentence[:m.start()] + _cased(b, m.group(0)) + sentence[m.end():], (short, full)))

    for short, full in CONTRACTIONS:
        # he's / it's / what's ... before "been" is has (She's been there twice), never "is been".
        # A negative before its subject (Didn't you go? / ..., isn't it?) cannot be written "Did not you".
        ahead = r"(?! been\b)" if short.endswith("'s") else INVERTED if short.endswith("n't") else ""
        toggle(short, full, both=ahead)
    for short, full in PERFECT_SHORT:
        toggle(short, full, full_only=BEFORE_PARTICIPLE, not_after=r"(?<!and )")  # not "Ken and I've"
    for short, full in HAS_SHORT:
        toggle(short, full, both=r"(?= been\b)")
    for short, full in HAD_SHORT:
        toggle(short, full, both=INVERTED + BEFORE_PARTICIPLE)
    return out, kept_long


def contraction_forms(sentence: str) -> tuple[set[str], list[tuple[str, str]], list[str]]:
    """Every sentence reachable by toggling contractions (the sentence itself included), the (short, full) pairs that
    apply and the full forms that must stay long. Each listed pair may be written either way, independently."""
    seen, todo, pairs, kept_long = {sentence}, [sentence], [], []
    while todo:
        sites, long_ = contraction_sites(todo.pop())
        kept_long += [x for x in long_ if x not in kept_long]
        for s, pair in sites:
            if pair not in pairs:
                pairs.append(pair)
            if s not in seen:
                seen.add(s)
                todo.append(s)
    order = CONTRACTIONS + PERFECT_SHORT + HAS_SHORT + HAD_SHORT
    return seen, sorted(pairs, key=order.index), kept_long


# --------------------------------------------------------------------------- audio jobs
# eSpeak (Kokoro's phonemizer) misreads these. Found by phonemizing every segment and
# reviewing names, Ms./Mr. and heteronyms; speech recognition cannot see a heteronym error.
# (pattern, IPA, audio ids the rule is limited to or None)
PRONUNCIATION = [
    (r"\bMs\.", "mˈɪz", None),                    # eSpeak spells out "em-es"
    (r"\bMr\.", "mˈɪstɚ", None),                 # the period otherwise ends the sentence: 260 ms stop before the name (measured)
    (r"\b[Ee]xcuse(?= me\b)", "ɪkskjˈuːz", None), # the verb, not the noun /ɛkskjˈuːs/
    (r"\bjersey\b", "dʒˈɜːzi", None),             # eSpeak gives /s/; the word has /z/
    (r"\bKobe\b", "kˈoʊbeɪ", None),               # not "robe"
    (r"\bKuro\b", "kˈʊɹoʊ", None),                # not "kyur-oh"
    (r"\bKyoto\b", "kiˈoʊɾoʊ", None),             # not "kai-oh-toe"
    (r"\bhiragana\b", "hˌɪɹəɡˈɑːnə", None),       # not "her-a-gana"
    (r"\blives\b", "lˈɪvz", None),                # verb, not the plural of life
    (r"^live$", "lˈɪv", None),                     # vocabulary card: the verb
    (r"^use$", "jˈuːz", None),                     # vocabulary card: the verb
    (r"^Close\b", "klˈoʊz", None),                 # imperative verb
    (r"\bread\b", "ɹˈɛd", r"eg7-u17-016-[ws]"),   # past tense card
    (r"\bheard\b", "hˈɜɹd", r"(eg7-)?u17a-.*"),   # eSpeak en-us gives non-rhotic /hˈɜːd/ (heard as "hard", "third"); A/B: "Heard" in small.en and medium.en
    (r"^I'll$", "ˈaɪl", r"eg8-u01-004-w"),        # vocabulary card alone: eSpeak gives unstressed /aɪl/ (heard as "Vile")
    (r"^if$", "ˈɪf", r"eg8-u02-002-w"),           # vocabulary card alone: stressed citation form (eSpeak gives unstressed /ɪf/); reviewed in asr-review.yaml
    (r"^than$", "ðˈæn", r"eg8-u08-009-w"),        # vocabulary card alone: strong citation form (eSpeak gives the weak /ðɐn/, heard as "then")
    (r"\bclose(?= the\b)", "klˈoʊz", r"eg8-.*"),  # the verb (close the window); eSpeak gives the adjective /klˈoʊs/. Grade 8 cards only: Grade 7 audio stays byte-identical
    (r"\bHokkaido\b", "hoʊkˈaɪdoʊ", r"r01-.*"),   # eSpeak gives /həkˈeɪdoʊ/ (heard as "hakado" in r01-r1). Limited to R01 so earlier audio stays byte-identical
    (r"\blive(?= far away\b)", "lˈɪv", r"r01-.*"),  # the verb; eSpeak gives the adjective /lˈaɪv/ before "far away" (heard as "lie"). Grade 8 R01 only
    # Grade 8 U05 teaches have to / has to as [hæftə] / [hæstə]; eSpeak voices /hæv tə/ and /hɐz tə/. Sentences only (site audio and
    # card examples): a card word alone keeps the citation form, since /hˈæftə/ alone was heard as "After". Grade 7 U05 has no have / has to,
    # so earlier audio stays byte-identical.
    (r"\b[Hh]ave to\b", "hˈæftə", r"u05-.*|eg8-u05-\d+-s"),
    (r"\b[Hh]as to\b", "hˈæstə", r"u05-.*|eg8-u05-\d+-s"),
    (r"\bmiso\b", "mˈiːsoʊ", r"u07-.*|eg8-u07-.*"),  # eSpeak stresses the second syllable /mɪsˈoʊ/ (heard as "Misso"). U07 only, so earlier audio stays byte-identical
    # eSpeak stresses the first syllable (/kˈæfeɪ/); American English is /kæfˈeɪ/. english-adult audio only (p00, a01…, ead- cards).
    (r"\b[Cc]afe\b", "kæfˈeɪ", r"(p\d\d|a\d\d[a-z]?)-.*|ead-.*"),
    # eSpeak gives non-rhotic /ʃˈɜːt/ for "shirt" (small.en heard "shart"). english-adult audio only, so school audio stays byte-identical.
    (r"\b[Ss]hirt\b", "ʃˈɜɹt", r"(s\d\d|a\d\d[a-z]?)-.*|ead-.*"),
    # U08D teaches used to as one word with a silent d; eSpeak voices /jˈuːzd tə/ (heard as "Use to"). None of these pages has the passive "is used to do".
    (r"\b[Uu]sed to\b", "jˈuːstə", r"(eg9-)?(u08d|v\d\d|m0[23])-.*"),
    # The same in the adult course: F02 teaches it. Every "used to" on these pages is this word or "be used to".
    (r"\b[Uu]sed to\b", "jˈuːstə", r"(c04|f02|f05|w25|w39|w45|w46)-[lrs].*|c05-l2|g03-rp2?|g05-l4|ead-f02-0(02|10)-[ws]|ead-w43-031-s"),
    (r"\buse to(?= live)", "jˈuːstə", r"f02-l3|ead-f02-010-s"),
    # eSpeak gives non-rhotic /ˈɜːn/ for "earn" (heard as "Learn").
    (r"\b[Ee]arn\b", "ˈɜɹn", r"(eg9-)?v05-.*"),
    (r"\b[Ee]arns\b", "ˈɜɹnz", r"(eg9-)?v05-.*"),
    # eSpeak gives /dʒˈʌn/ (heard as "John"), /lˈuːɪs/ (heard as "Lewis") and /dˈaɪəz/ for these names. Only english-adult has them.
    (r"\bJun\b", "dʒˈuːn", None),
    (r"\bLuis\b", "luːˈiːs", None),
    (r"\bDiaz\b", "dˈiːæz", None),
    (r"\bat(?= a university\b)", "ˈæt", r"ead-w24-022-s"),  # unstressed it was lost after "science"
    (r"\bankle\b", "ˈæŋkl", r"w12-s1.*"),  # eSpeak gives /ˈæŋkəl/, heard as "ankles" in the voice af_kore
    (r"\bElena's\b", "ɛlˈeɪnəz", r"(ead-)?w\d\d-.*"),  # whole: a marked word followed by 's is read "Elena S"
    (r"\bElena\b(?!')", "ɛlˈeɪnə", r"(ead-)?w\d\d-.*"),  # eSpeak gives /ᵻlˈiːnə/ (heard as "Alina" in small.en and medium.en)
    # Words with two readings where eSpeak picks the wrong one. Speech recognition cannot see most of these: found by reading the phonemes of
    # every such word in english-adult (2026-12-24). The W lessons get the rule for the whole series, other units only for the clips that were wrong.
    (r"^close$", "klˈoʊz", r"ead-b06-008-w"),
    (r"\bclose(?= (?:your|the|at)\b)", "klˈoʊz", r"(ead-)?w\d\d-.*|b06-r1|ead-b06-008-s"),
    (r"(?<!\bI )(?<!\bwill )\b[Uu]se(?= (?:an?|the|our|it)\b)", "jˈuːz", r"(ead-)?w\d\d-.*|c05-l2|e03-rp2?|g01-l2|g06-l2|t01-l[16]|ead-g03-013-s|ead-v05-023-s"),
    (r"(?<!\bI )\blive(?= (?:near|on|there)\b)", "lˈɪv", r"(ead-)?w\d\d-.*"),
    (r"\bI read\b", "aɪ ɹˈɛd", r"w18-r1|w42-r1|w(27|28|31|34)-l1|ead-(e04-016|f01-011|w16-037|w27-012)-s"),  # past tense
    (r"\bread(?= only the name| a story aloud)", "ɹˈɛd", r"w34-r1|ead-w34-039-s"),  # past tense
    (r"^permit$", "pɚmˈɪt", r"ead-w28-014-w"),  # the verb
    (r"^insert$", "ɪnsˈɜːt", r"ead-w43-026-w"),  # the verb
    (r"\bInsert(?= a coin)", "ɪnsˈɜːt", r"ead-w43-026-s"),
    (r"^protest$", "pɹətˈɛst", r"ead-w41-022-w"),  # the verb
    (r"^estimate$", "ˈɛstᵻmˌeɪt", r"ead-w37-016-w"),  # the verb
    (r"^delegate$", "dˈɛlɪɡət", r"ead-w38-009-w"),  # the noun
    (r"\bdelegates\b", "dˈɛlɪɡəts", r"w38-r1|ead-w38-009-s"),
    (r"\blive(?= longer)", "lˈɪv", r"ead-w39-002-s"),
    (r"\buse(?= less)", "jˈuːz", r"ead-w43-006-s"),
    (r"\band read\b", "ænd ɹˈɛd", r"ead-d02-004-s"),
    (r"^[Tt]ear(?=[.!]?$)", "tˈɛɹ", r"ead-w\d\d-.*"),          # to rip, not the drop from an eye
    (r"^increase$", "ɪŋkɹˈiːs", r"ead-w\d\d-.*"),  # the verb
    (r"^decrease$", "dɪkɹˈiːs", r"ead-g05-013-w"),  # the verb
    (r"\bdecreased\b", "dɪkɹˈiːst", r"ead-g05-013-s"),
    (r"\bgraduate\b", "ɡɹˈædʒuːˌeɪt", r"ead-w24-023-w"),  # the verb
    (r"\buses\b", "jˈuːzᵻz", r"r01-r1|w33-l1|ead-v03-016-s|ead-w45-010-s|ead-w19-036-s"),
    (r"^coordinate$", "koʊˈɔːɹdɪnˌeɪt", r"ead-v05-027-w"),  # the verb
    (r"\brefund\b", "ɹˈiːfʌnd", r"f02-l4|ead-d05-012-w|ead-(f01-016|g02-006)-[ws]"),  # the noun
    (r"\bproject(?= (?:or|are)\b)", "pɹˈɑːdʒɛkt", r"(c05|g01|g06)-rp2?"),        # the noun
]


def pronounce(aid: str, text: str) -> str:
    """Mark overridden words as [word](/IPA/); _synth turns marked text into phonemes."""
    text = text.replace("?.", "?").replace("!.", "!")
    text = re.sub(r"\b(\d{1,2}):00\b", r"\1 o'clock", text)  # eSpeak reads 8:00 as "eight zero zero"
    for pat, ipa, ids in PRONUNCIATION:
        if ids is None or re.fullmatch(ids, aid):
            text = re.sub(pat, lambda m: f"[{m.group(0)}](/{ipa}/)", text)
    return text


# eSpeak en-us writes the vowel of nurse, work, first, her as /ɜː/ with no r; Kokoro's American voices were trained on /ɜɹ/.
# course.yaml `rhotic: true` (english-adult) puts the r in; courses without it keep their audio byte-identical.
NO_R = re.compile(r"ɜː(?!ɹ)")
_phonemizer = None


def rhotic(phonemes: str) -> str:
    return NO_R.sub("ɜɹ", phonemes)


def lacks_r(text: str) -> bool:
    global _phonemizer
    if _phonemizer is None:
        from types import SimpleNamespace
        from kokoro_onnx.tokenizer import Tokenizer
        _phonemizer = SimpleNamespace(tokenizer=Tokenizer())
    return bool(NO_R.search(to_phonemes(_phonemizer, text)))


def to_phonemes(tts, text: str) -> str:
    out = []
    for i, part in enumerate(re.split(r"\[[^\]]+\]\(/([^/]+)/\)", text)):
        if i % 2:
            out.append(part)
        elif re.search(r"[A-Za-z0-9]", part):
            out.append(tts.tokenizer.phonemize(part, "en-us"))
        elif part.strip():
            out.append(part.strip())
    return re.sub(r"\s+([.,?!])", r"\1", " ".join(out)).strip()


class Audio:
    def __init__(self):
        self.jobs: dict[str, dict] = {}

    def add(self, aid: str, segments: list[tuple[str, str, float]], transcript: str, kind: str, speed: float, display: str = "",
            passes: int = 1, cut: int = 0) -> str:
        if not re.fullmatch(r"[a-z0-9-]+", aid):
            raise ContentError(f"bad audio id {aid}")
        if aid in self.jobs:
            raise ContentError(f"duplicate audio id {aid}")
        for voice, text, _ in segments:
            if not text.strip():
                raise ContentError(f"empty audio segment in {aid}")
        segments = [(v, pronounce(aid, t), p) for v, t, p in segments]
        add_r = bool(COURSE.get("rhotic")) and any(lacks_r(t) for _, t, _ in segments)  # part of the key: only these clips are made again
        key = hashlib.sha256(json.dumps([segments, speed, MODEL_FILES] + ([cut] if cut else []) + (["rhotic"] if add_r else []),
                                        ensure_ascii=False).encode()).hexdigest()
        self.jobs[aid] = {"id": aid, "segments": segments, "transcript": transcript, "kind": kind, "speed": speed,
                          "key": key, "file": f"audio/{aid}.mp3", "display": display or transcript, "passes": passes, "cut": cut, "rhotic": add_r}
        return f"audio/{aid}.mp3"


def passage_html(paras: list[str]) -> str:
    """Reading text as paragraphs. A run of lines containing " | " is a small table inside a document (a status table,
    survey results); its first line is the header row."""
    out, rows = [], []

    def flush():
        if rows:
            head = "".join(f'<th scope="col">{esc(c.strip())}</th>' for c in rows[0].split(" | "))
            body = "".join("<tr>" + "".join(f"<td>{esc(c.strip())}</td>" for c in r.split(" | ")) + "</tr>" for r in rows[1:])
            out.append(f'<div class="table-scroll"><table><thead><tr>{head}</tr></thead><tbody>{body}</tbody></table></div>')
            rows.clear()

    for p in paras:
        if " | " in p:
            rows.append(p)
        else:
            flush()
            out.append(f"<p>{esc(p)}</p>")
    flush()
    return "".join(out)


def audio_tag(rel: str, label: str) -> str:
    return (f'<audio controls preload="metadata" src="{esc(rel)}">'
            f'<a href="{esc(rel)}">{esc(label)}（MP3）</a></audio>')


# --------------------------------------------------------------------------- page compiler
class Compiler:
    def __init__(self):
        self.audio = Audio()
        self.cards: list[dict] = []
        self.issues: list[str] = []
        self.stats = Counter()
        self.ids: set[str] = set()
        self.english: list[tuple[str, str]] = []  # (where, text) for spelling and vocabulary checks
        self.keys: dict[str, list[tuple[int, list[str]]]] = {}  # page -> (key index, options) for every choice item

    def uid(self, value: str, where: str):
        if value in self.ids:
            raise ContentError(f"{where}: duplicate id {value}")
        self.ids.add(value)

    def rel(self, page_path: str, target: str) -> str:
        return os.path.relpath(ROOT / target, (ROOT / page_path).parent).replace(os.sep, "/")

    # -- practice ---------------------------------------------------------------
    def check_item(self, kind: str, item: dict, where: str):
        a = item.get("a")
        if a in (None, "", []):
            raise ContentError(f"{where}: missing answer")
        if not item.get("note"):
            raise ContentError(f"{where}: every item needs a Japanese explanation (note)")
        if kind == "fill":
            q = item["q"]
            answers = a if isinstance(a, list) else [a]
            if q.count("___") != len(answers):
                raise ContentError(f"{where}: {q.count('___')} blanks but {len(answers)} answers")
            if "full" in item:
                filled = q
                for x in answers:
                    filled = filled.replace("___", x, 1)
                if f" {' '.join(norm_words(item['full']))} " not in f" {' '.join(norm_words(filled))} ":
                    raise ContentError(f"{where}: answer does not produce full sentence: {filled!r} vs {item['full']!r}")
        elif kind == "choice":
            bad = [o for o in item["options"] if isinstance(o, bool) or not isinstance(o, (str, int))]
            if bad:  # YAML reads bare no / yes / on / off / null as booleans or null ("False" would be shown)
                raise ContentError(f"{where}: option {bad[0]!r} is not text; quote it")
            if a not in item["options"]:
                raise ContentError(f"{where}: answer {a!r} not in options")
            if len(set(item["options"])) != len(item["options"]):
                raise ContentError(f"{where}: duplicate options")
        elif kind == "order":
            words = [w.lower() for w in item["words"]]
            target = Counter(w.lower() for w in norm_words(a))
            given = Counter(w for x in words for w in norm_words(x))
            extra = given - target
            if target - given:
                raise ContentError(f"{where}: answer uses words not given: {sorted((target - given).elements())}")
            if sum(extra.values()) != item.get("extra", 0):
                raise ContentError(f"{where}: unexpected unused words {sorted(extra.elements())}")
        elif kind == "correct":
            if item["q"].strip() == str(a).strip():
                raise ContentError(f"{where}: correction equals the original")
        elif kind == "tf":
            if a not in ("T", "F"):
                raise ContentError(f"{where}: tf answer must be T or F")

    def practice(self, block: dict, where: str, heading_level: int = 4) -> str:
        kind = block.get("type", "fill")
        level = block.get("level")
        if level and level not in LEVELS:
            raise ContentError(f"{where}: unknown level {level}")
        items = block.get("items") or []
        if not items:
            raise ContentError(f"{where}: practice without items")
        if "pages/" in where:  # supplementary drills: outside the 1,200-minute route and its counts
            self.stats["drill_items"] += len(items)
        else:
            self.stats["practice_items"] += len(items)
            if level:
                self.stats[f"practice_{LEVELS[level]}"] += len(items)
        head = ""
        if level:
            head += f'<span class="level level-{LEVELS[level]}">{LEVEL_LABEL[level]}</span> '
        head += inline(block.get("instruction", ""))
        qs, ans = [], []
        for n, item in enumerate(items, 1):
            loc = f"{where} item {n}"
            self.check_item(kind, item, loc)
            q = item.get("q", "")
            body = ""
            if kind == "fill":
                parts = q.split("\n")
                body = "<br>".join(en(p) if re.search(r"[A-Za-z]", p) and not re.search(r"[ぁ-んァ-ヶ一-龠]", p) else inline(p) for p in parts)
                for p in parts:
                    if re.search(r"[A-Za-z]", p) and not re.search(r"[ぁ-んァ-ヶ一-龠]", p):
                        self.english.append((loc, p.replace("___", " ")))
            elif kind == "choice":
                opts = "　".join(f"{KANA[i]}&nbsp;{opt(o)}" for i, o in enumerate(item["options"]))
                body = f'{lines(q)}<br><span class="options">{opts}</span>'
            elif kind == "order":
                body = (f'{lines(q)}<br><span class="words" lang="en">［ {" / ".join(esc(w) for w in item["words"])} ］</span>'
                        + ('<span class="extra">（1語不要）</span>' if item.get("extra") == 1 else
                           f'<span class="extra">（{item["extra"]}語不要）</span>' if item.get("extra") else ""))
            elif kind == "correct":
                body = f'{en(q)}'
                # A deliberate misspelling (the error to fix) is exempt only where it is listed.
                self.english.append((loc, re.sub(r"\b(" + "|".join(map(re.escape, item.get("misspelled", []))) + r")\b", " ", q) if item.get("misspelled") else q))
            elif kind == "tf":
                body = en(q) if not re.search(r"[ぁ-んァ-ヶ一-龠]", q) else inline(q)
            else:  # translate, write, short
                body = lines(q)
            qs.append(f"<li>{body}</li>")
            # answer
            a = item["a"]
            if kind == "fill":
                shown = " ／ ".join(en(x) for x in (a if isinstance(a, list) else [a]))
                if item.get("full"):
                    shown += f'<br><span class="full">完成文：{en(item["full"])}</span>'
            elif kind == "choice":
                shown = f"{KANA[item['options'].index(a)]}（{opt(a)}）"
                self.keys.setdefault(where.split(":")[0], []).append((item["options"].index(a), [str(o) for o in item["options"]]))
            elif kind == "tf":
                shown = "〇（正しい）" if a == "T" else "×（正しくない）"
            elif kind in ("translate", "write", "order", "correct"):
                shown = en(a)
            else:
                shown = en(a) if re.search(r"[A-Za-z]", str(a)) and not re.search(r"[ぁ-んァ-ヶ一-龠]", str(a)) else inline(a)
            if kind in ("translate", "write", "order", "correct") or (kind == "short" and not re.search(r"[ぁ-んァ-ヶ一-龠]", str(a))):
                self.english.append((loc, str(a)))
            alts = [str(x) for x in item.get("alt") or []]
            for x in alts:
                self.english.append((loc, x))
            extra = ""
            if kind in ("translate", "write", "short", "correct") and not item.get("strict"):
                # Contractions are not listed as separate answers: one line names the pairs that may be written either
                # way, each independently (a seven-sentence answer otherwise listed every combination, up to 36,000
                # characters). An alt that differs from the answer or an earlier alt only by contractions is dropped.
                covered, pairs, long_ = set(), [], []
                kept = []
                for base in [str(a)] + alts:
                    if base in covered:
                        continue
                    forms, p, l = contraction_forms(base)
                    covered |= forms
                    pairs += [x for x in p if x not in pairs]
                    long_ += [x for x in l if x not in long_]
                    kept.append(base)
                alts = kept[1:]
                pairs.sort(key=(CONTRACTIONS + PERFECT_SHORT + HAS_SHORT + HAD_SHORT).index)
            else:
                pairs, long_ = [], []
            if alts:
                extra += f'<br><span class="alt">別解：{"／".join(en(x) for x in alts)}</span>'
            if pairs:
                extra += ('<br><span class="alt">短縮形と元の形は、どちらで書いても正解です：'
                          + "、".join(f"{en(s)}／{en(f)}" for s, f in pairs) + "</span>")
            if long_:
                extra += ('<br><span class="alt">文の終わりや「,」の前に来る ' + "、".join(en(f) for f in long_)
                          + " は、短縮形にしません。</span>")
            if item.get("strict"):
                extra += f'<br><span class="alt">{inline(item["strict"]) if isinstance(item["strict"], str) else "この問題は指定の形だけを正解とします。"}</span>'
            note = f'<br>{inline(item["note"])}'
            trap = f'<br><span class="trap">注意：{inline(item["trap"])}</span>' if item.get("trap") else ""
            ans.append(f"<li>{shown}{extra}{note}{trap}</li>")
        label = block.get("answer_label", "解答・解説")
        return (f'<div class="practice"><p class="practice-head">{head}</p><ol>{"".join(qs)}</ol>'
                f'<details><summary>{esc(label)}</summary><ol>{"".join(ans)}</ol></details></div>')

    # -- audio blocks ------------------------------------------------------------
    def listen(self, block: dict, page: str, where: str) -> str:
        aid = block["id"]
        self.uid(aid, where)
        lines = block["lines"]
        repeat = int(block.get("repeat", 1))
        speed = float(block.get("speed", 0.9))
        segs, words = [], []
        # A line's optional `pause` (seconds) is the silence after it: a role-play leaves time for the learner's own
        # unscripted answer. It is kept as written, also after the last line; other lines use the default gaps.
        for _ in range(repeat):
            for i, line in enumerate(lines):
                s = line.get("s", "Narrator")
                if s not in CAST:
                    raise ContentError(f"{where}: unknown speaker {s}")
                if not line.get("ja"):
                    raise ContentError(f"{where}: line without Japanese translation")
                segs.append((CAST[s], line.get("say", line["en"].replace("—", ",")), float(line.get("pause", 0.55))))
                words.append(line["en"])
            if "pause" not in lines[-1]:
                segs[-1] = (segs[-1][0], segs[-1][1], 2.5)
        if "pause" not in lines[-1]:
            segs[-1] = (segs[-1][0], segs[-1][1], 0.3)
        for line in lines:
            self.english.append((where, line["en"]))
        rel = self.rel(page, self.audio.add(aid, segs, " ".join(words), "listening", speed, passes=repeat))
        title = block.get("title", "")
        out = [f'<div class="listening"><p class="audio-title">音声 {esc(aid.upper())}：{inline(title)}'
               + ("（2回流れます）" if repeat == 2 else "") + "</p>", audio_tag(rel, "音声ファイル")]
        if block.get("task"):
            out.append(f"<p>{inline(block['task'])}</p>")
        if block.get("questions"):
            out.append(self.practice(block["questions"], f"{where} questions"))
        rows = "".join(f'<tr><td>{esc(l.get("s", "Narrator") if l.get("s", "Narrator") != "Narrator" else "")}</td><td>{en(l["en"])}</td><td>{inline(l["ja"])}</td></tr>' for l in lines)
        out.append(f'<details><summary>スクリプトと和訳</summary><table><thead><tr><th>話す人</th><th>英語</th><th>日本語</th></tr></thead><tbody>{rows}</tbody></table>'
                   + (f'<p>{inline(block["after"])}</p>' if block.get("after") else "") + "</details></div>")
        self.stats["listening_tracks"] += 1
        return "".join(out)

    def speak(self, block: dict, page: str, where: str) -> str:
        aid = block["id"]
        self.uid(aid, where)
        lines = block["lines"]
        speed = float(block.get("speed", 0.9))
        normal, rep = [], []
        for line in lines:
            voice = CAST[line.get("s", "Narrator")]
            text = line.get("say", line["en"])
            normal.append((voice, text, 0.6))
            gap = max(1.6, 0.11 * len(text) + 0.8)  # time to repeat aloud after each sentence
            rep.append((voice, text, gap))
            self.english.append((where, line["en"]))
        transcript = " ".join(l["en"] for l in lines)
        r1 = self.rel(page, self.audio.add(aid, normal, transcript, "speaking", speed))
        r2 = self.rel(page, self.audio.add(aid + "-r", rep, transcript, "repeat", speed))
        rows = "".join(f'<tr><td>{en(l["en"])}</td><td>{inline(l["ja"])}</td></tr>' for l in lines)
        self.stats["speaking_tracks"] += 2
        return (f'<div class="speaking"><p class="audio-title">音読 {esc(aid.upper())}：{inline(block.get("title", ""))}</p>'
                f'<p class="audio-label">通して聞く</p>{audio_tag(r1, "通しの音声")}'
                f'<p class="audio-label">リピート用（1文ごとに言う時間があります）</p>{audio_tag(r2, "リピート用の音声")}'
                f'<table><thead><tr><th>英語</th><th>日本語</th></tr></thead><tbody>{rows}</tbody></table>'
                + (f'<p>{inline(block["tip"])}</p>' if block.get("tip") else "") + "</div>")

    def reading(self, block: dict, page: str, where: str) -> str:
        # AUTHORING.md requires these fields; an explicitly empty glossary is
        # sufficient when the passage introduces no new vocabulary.
        if not isinstance(block, dict):
            raise ContentError(f"{where}: reading must be a mapping")
        required = ("id", "title", "voice", "text", "glossary", "questions", "chunks", "translation")
        missing = [key for key in required if key not in block or block[key] is None
                   or (key != "glossary" and not block[key])]
        if missing:
            raise ContentError(f"{where}: reading missing or empty required fields: {', '.join(missing)}")
        if not isinstance(block["glossary"], dict):
            raise ContentError(f"{where}: reading glossary must be a mapping")
        rid = block["id"]
        self.uid(rid, where)
        # Table rows may be separate list items or the lines of one block scalar.
        paras = [line for p in block["text"] for line in (p.splitlines() if " | " in p else [p])]
        for i, p in enumerate(paras):
            if " | " in p and not (i and " | " in paras[i - 1]) and not (i + 1 < len(paras) and " | " in paras[i + 1]):
                raise ContentError(f"{where}: a table in a reading needs a header row and at least one more row, got {p[:40]!r}")
        if block.get("audio", True) and any(" | " in p for p in paras):
            raise ContentError(f"{where}: table rows (' | ') in a reading need audio: false (the voice would read the bars)")
        out = [f'<div class="reading"><p class="audio-title">読解 {esc(rid.upper())}：{inline(block.get("title", ""))}</p>']
        if block.get("audio", True):
            voice = block.get("voice", "Narrator")
            if voice == "speakers":  # a dialogue passage: every paragraph is "Name: line", voiced by that cast member
                segs = []
                for p in paras:
                    name, sep, line = p.partition(": ")
                    if not sep or name not in CAST:
                        raise ContentError(f"{where}: voice: speakers needs every paragraph as 'Name: line' with a cast name, got {p[:40]!r}")
                    segs.append((CAST[name], line, 0.8))
            else:
                segs = [(CAST[voice], p, 0.8) for p in paras]
            rel = self.rel(page, self.audio.add(rid, segs, " ".join(s[1] for s in segs), "reading", float(block.get("speed", 0.9))))
            out.append(audio_tag(rel, "本文の音声"))
        out.append('<div class="passage" lang="en">' + passage_html(paras) + "</div>")
        for p in paras:
            self.english.append((where, p))
        if block.get("glossary"):
            out.append('<p class="gloss">' + "　".join(f'{en(k)}：{inline(v)}' for k, v in block["glossary"].items()) + "</p>")
        if block.get("questions"):
            out.append(self.practice(block["questions"], f"{where} questions"))
        if block.get("chunks"):
            rows = "".join(f'<tr><td>{en(c[0])}</td><td>{inline(c[1])}</td></tr>' for c in block["chunks"])
            out.append(f'<details><summary>意味のまとまりごとの訳</summary><table><thead><tr><th>英語</th><th>日本語</th></tr></thead><tbody>{rows}</tbody></table></details>')
        if block.get("translation"):
            out.append(f'<details><summary>全文の和訳</summary>{"".join(f"<p>{inline(t)}</p>" for t in block["translation"])}</details>')
        self.stats["reading_passages"] += 1
        return "".join(out) + "</div>"

    def pattern(self, block: dict, where: str) -> str:
        rows = []
        for row in block["rows"]:
            slots = "".join(f'<span class="slot{" slot-" + esc(s[2]) if len(s) > 2 else ""}"><span class="role">{inline(s[0])}</span><span class="word" lang="en">{esc(s[1])}</span></span>' for s in row)
            rows.append(f'<div class="pattern-row">{slots}</div>')
            self.english.append((where, " ".join(s[1] for s in row)))
        cap = f'<figcaption>{inline(block["caption"])}</figcaption>' if block.get("caption") else ""
        note = f'<p class="pattern-note">{inline(block["note"])}</p>' if block.get("note") else ""
        self.stats["diagrams"] += 1
        return f'<figure class="pattern">{"".join(rows)}{note}{cap}</figure>'

    def cards_block(self, block: list, unit: dict, where: str) -> str:
        rows = []
        for c in block:
            for k in ("id", "en", "ja", "ex", "exja"):
                if not c.get(k):
                    raise ContentError(f"{where}: card missing {k}: {c}")
            if not re.fullmatch(rf"{unit['id']}-\d{{3}}", c["id"]):
                raise ContentError(f"{where}: card id {c['id']} must look like {unit['id']}-001")
            self.uid(c["id"], where)
            c = dict(c, unit=unit["id"], unit_title=unit["title"], tags=f"{COURSE['id']}::{unit['id']} {COURSE['id']}::{c.get('kind', 'word')}")
            self.cards.append(c)
            self.english.append((where, c["en"]))
            self.english.append((where, c["ex"]))
            rows.append(f'<tr><td>{en(c["en"])}</td><td>{inline(c["ja"])}</td><td>{en(c["ex"])}<br>{inline(c["exja"])}</td></tr>')
        return ('<table class="cards"><thead><tr><th>英語</th><th>意味</th><th>例文</th></tr></thead><tbody>'
                + "".join(rows) + "</tbody></table>")

    # -- page --------------------------------------------------------------------
    def page(self, src: Path, out_rel: str, meta: dict, body: str) -> str:
        def block(m):
            lang, content = m.group(1), m.group(2)
            where = f"{src.relative_to(ROOT)}:{lang}"
            try:
                data = yaml.safe_load(content)
            except yaml.YAMLError as e:
                raise ContentError(f"{where}: YAML error {e}")
            if lang == "practice":
                return "\n" + self.practice(data, where) + "\n"
            if lang == "listen":
                return "\n" + self.listen(data, out_rel, where) + "\n"
            if lang == "speak":
                return "\n" + self.speak(data, out_rel, where) + "\n"
            if lang == "reading":
                return "\n" + self.reading(data, out_rel, where) + "\n"
            if lang == "pattern":
                return "\n" + self.pattern(data, where) + "\n"
            if lang == "cards":
                return "\n" + self.cards_block(data, meta, where) + "\n"
            raise ContentError(f"{where}: unknown block")
        # marked (CommonMark) does not close **bold** when the closing ** follows Japanese punctuation and precedes a
        # letter (**前提：**U07), so prose bold is emitted as <strong>; where marked already succeeds the HTML is identical.
        parts = re.split(r"(^```[a-z]+\n.*?^```\s*$)", body, flags=re.S | re.M)
        body = "".join(x if i % 2 else re.sub(r"\*\*(?=\S)([^\n]+?)(?<=\S)\*\*", r"<strong>\1</strong>", x) for i, x in enumerate(parts))
        out = re.sub(r"^```(practice|listen|speak|reading|pattern|cards)\n(.*?)^```\s*$", block, body, flags=re.S | re.M)
        # A block whose closing fence is missing would otherwise render as a code listing and silently drop its
        # cards or items (english-g9 U03 lost its 26 cards this way).
        left = re.search(r"^```(practice|listen|speak|reading|pattern|cards)\s*$", out, flags=re.M)
        if left:
            raise ContentError(f"{src.relative_to(ROOT)}: ```{left.group(1)} block is never closed")
        return out


KEY_MIN_ITEMS, KEY_MARGIN, KEY_MAX_RUN = 8, 0.10, 3


def check_key_balance(keys: dict) -> dict:
    """Choice answers must not lean on one letter. For a page with KEY_MIN_ITEMS or more choice items, the most common
    letter may exceed its share under a perfectly even key (from each item's option count; a trailing わからない is
    not a real answer) by at most KEY_MARGIN, and no letter may be the answer more than KEY_MAX_RUN times in a row."""
    out = {}
    for page, items in sorted(keys.items()):
        if len(items) < KEY_MIN_ITEMS:
            continue
        n = len(items)
        counts = Counter(k for k, _ in items)
        even = Counter()
        for _, opts in items:
            real = [o for o in opts if o != "わからない"]
            for i in range(len(real)):
                even[i] += 1 / len(real)
        top, top_n = counts.most_common(1)[0]
        limit = max(even.values()) / n + KEY_MARGIN
        run = best = 0
        prev = None
        for k, _ in items:
            run = run + 1 if k == prev else 1
            prev, best = k, max(best, run)
        seq = "".join(KANA[k] for k, _ in items)
        out[page] = {"items": n, "keys": {KANA[k]: counts[k] for k in sorted(counts)}, "maxShare": round(top_n / n, 2),
                     "limit": round(limit, 2), "longestRun": best, "sequence": seq}
        if top_n / n > limit + 1e-9 or best > KEY_MAX_RUN:
            raise ContentError(f"{page}: choice answers lean on one letter ({seq}; {KANA[top]} {top_n}/{n}, limit "
                               f"{limit:.0%}, longest run {best}, limit {KEY_MAX_RUN}). Reorder options so the key moves.")
    return out


def split_front(text: str, path: Path) -> tuple[dict, str]:
    m = re.match(r"^---\n(.*?)\n---\n", text, re.S)
    if not m:
        raise ContentError(f"{path}: missing front matter")
    return yaml.safe_load(m.group(1)), text[m.end():]


# --------------------------------------------------------------------------- TTS worker
_tts = None


def _synth(job: dict) -> dict:
    global _tts
    import numpy as np
    import soundfile as sf
    if _tts is None:
        pass
        from kokoro_onnx import Kokoro
        import onnxruntime as ort
        opts = ort.SessionOptions()
        opts.intra_op_num_threads = opts.inter_op_num_threads = 1
        _tts = Kokoro.from_session(ort.InferenceSession(str(MODEL_DIR / "kokoro-v1.0.onnx"), opts, providers=["CPUExecutionProvider"]), str(MODEL_DIR / "voices-v1.0.bin"))
    pieces, sr = [], 24000
    for voice, text, pause in job["segments"]:
        if "](/" in text or job["rhotic"]:
            phonemes = to_phonemes(_tts, text)
            samples, sr = _tts.create(rhotic(phonemes) if job["rhotic"] else phonemes, voice=voice, speed=job["speed"], lang="en-us", is_phonemes=True)
        else:
            samples, sr = _tts.create(text, voice=voice, speed=job["speed"], lang="en-us")
        samples = np.asarray(samples, dtype=np.float32)
        nz = np.flatnonzero(np.abs(samples) > 0.004)  # trim model padding so pauses are exact
        if len(nz) == 0:
            raise RuntimeError(f"silent TTS output for {job['id']}: {text}")
        if job["cut"]:  # a murmur before the first consonant of a lone word ("face" heard as "vase"): drop it, 5 ms fade-in
            samples = samples[nz[0] + int(sr * job["cut"] / 1000): nz[-1] + 2400].copy()
            samples[:120] *= np.linspace(0, 1, 120, dtype=np.float32)
        else:
            samples = samples[max(0, nz[0] - 1200): nz[-1] + 2400]
        pieces.append(samples)
        pieces.append(np.zeros(int(sr * pause), dtype=np.float32))
    audio = np.concatenate([np.zeros(int(sr * 0.25), dtype=np.float32)] + pieces)
    peak = float(np.max(np.abs(audio)))
    audio = audio * (0.89 / peak) if peak > 0 else audio
    tmp = Path(tempfile.mkdtemp())
    wav = tmp / "a.wav"
    sf.write(wav, audio, sr, subtype="PCM_16")
    out = ROOT / job["file"]
    out.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run([ffmpeg(), "-v", "error", "-y", "-i", str(wav), "-ac", "1", "-ar", "24000", "-c:a", "libmp3lame",
                    "-b:a", "48k", "-map_metadata", "-1", "-id3v2_version", "0", "-write_xing", "1",
                    "-fflags", "+bitexact", "-flags:a", "+bitexact", str(out)], check=True)
    shutil.rmtree(tmp)
    return {"id": job["id"], "duration": round(len(audio) / sr, 2)}


def ffmpeg() -> str:
    exe = shutil.which("ffmpeg")
    if exe:
        return exe
    import imageio_ffmpeg
    return imageio_ffmpeg.get_ffmpeg_exe()


def probe_duration(path: Path) -> float:
    from mutagen.mp3 import MP3
    info = MP3(path).info
    if info.length <= 0 or info.sample_rate != 24000 or info.channels != 1:
        raise ContentError(f"invalid audio stream {path}")
    return round(info.length, 2)


# --------------------------------------------------------------------------- Anki
# Anki identity per course (course.yaml `anki`): note type ID and name, deck name and base ID, card media prefix.
# Subdeck IDs are frozen per unit id: Anki keys decks by ID, so a position-based ID would move learners' existing
# subdecks whenever a lesson is inserted. `deck_offsets` only grows at the end; never reorder it.
def media(card_id: str, kind: str) -> str:
    return f"{COURSE['anki']['media_prefix']}-{card_id}-{kind}"


CARD_CSS = """.card{font-family:system-ui,"Noto Sans JP","Hiragino Sans",sans-serif;font-size:22px;line-height:1.6;text-align:center;color:#20252c;background:#fff}
.en{font-size:30px;font-weight:600}.ja{font-size:22px}.ex{font-size:19px;margin-top:.8em}.exja{font-size:16px;color:#555e68}.note{font-size:15px;color:#424b56;margin-top:.8em;text-align:left;display:inline-block}.hint{font-size:18px;color:#424b56;margin-top:.6em}.unit{font-size:12px;color:#6b7480;margin-top:1.2em}
.nightMode .card,.night_mode .card{color:#e8eaed;background:#1e1f22}.nightMode .exja,.nightMode .note,.nightMode .hint,.nightMode .unit{color:#b4bac2}
#typeans{font-size:22px}"""
FRONT_EN = '<div class="en">{{English}}</div>{{WordAudio}}'
BACK_EN = '{{FrontSide}}<hr id="answer"><div class="ja">{{Japanese}}</div><div class="ex">{{Example}} {{ExampleAudio}}</div><div class="exja">{{ExampleJa}}</div>{{#Note}}<div class="note">{{Note}}</div>{{/Note}}<div class="unit">{{Unit}}</div>'
FRONT_JA = '<div class="ja">{{Japanese}}</div>{{#Hint}}<div class="hint">{{Hint}}</div>{{/Hint}}<div>{{type:English}}</div>'
BACK_JA = '<div class="ja">{{Japanese}}</div>{{#Hint}}<div class="hint">{{Hint}}</div>{{/Hint}}<hr id="answer"><div>{{type:English}}</div><div class="en">{{English}}</div>{{WordAudio}}<div class="ex">{{Example}} {{ExampleAudio}}</div><div class="exja">{{ExampleJa}}</div>{{#Note}}<div class="note">{{Note}}</div>{{/Note}}<div class="unit">{{Unit}}</div>'
FIELDS = ["NoteID", "English", "Japanese", "Example", "ExampleJa", "Hint", "Note", "WordAudio", "ExampleAudio", "Unit"]


def hint_for(card: dict) -> str:
    if card.get("hint"):
        return card["hint"]
    word = card["en"]
    pat = re.compile(r"(?<![A-Za-z'])" + re.escape(word) + r"(?![A-Za-z'])", re.I)
    if pat.search(card["ex"]):
        return pat.sub(lambda m: m.group(0)[0] + "＿" * max(2, len(m.group(0)) - 1) if " " not in word else "＿＿＿", card["ex"], count=1)
    return ""


def note_id(c: dict) -> str:
    """NoteID field = TSV GUID column. The course prefix (english-g8: "g8-") keeps it unique across courses: without it
    a Grade 8 TSV row u01-001 overwrote the Grade 7 TSV note u01-001 on import (tested with Anki 26.11). Grade 7 has none."""
    return COURSE["anki"].get("note_prefix", "") + c["id"]


def card_fields(c: dict, with_audio: bool) -> list[str]:
    return [note_id(c), esc(c["en"]), esc(c["ja"]), esc(c["ex"]), esc(c["exja"]), esc(hint_for(c)), esc(c.get("note", "")),
            f"[sound:{media(c['id'], 'w')}.mp3]" if with_audio else "", f"[sound:{media(c['id'], 's')}.mp3]" if with_audio else "",
            esc(f"{c['unit'].upper()} {c['unit_title']}")]


def build_apkg(cards: list[dict], units: list[dict], media_dir: Path, target: Path):
    import genanki
    cfg = COURSE["anki"]
    offsets = {uid: i for i, uid in enumerate(cfg["deck_offsets"])}
    if len(offsets) != len(cfg["deck_offsets"]):
        raise ContentError("course.yaml anki.deck_offsets: duplicate unit id")
    model = genanki.Model(cfg["model_id"], cfg["model_name"], fields=[{"name": f} for f in FIELDS],
                          templates=[{"name": "英語→意味", "qfmt": FRONT_EN, "afmt": BACK_EN},
                                     {"name": "意味→英語（入力）", "qfmt": FRONT_JA, "afmt": BACK_JA}],
                          css=CARD_CSS, sort_field_index=0)
    decks, files = [], []
    for u in units:
        uc = [c for c in cards if c["unit"] == u["id"]]
        if not uc:
            continue
        if u["id"] not in offsets:
            raise ContentError(f"{u['id']}: append the unit to anki.deck_offsets in course.yaml")
        deck = genanki.Deck(cfg["deck_base_id"] + offsets[u["id"]], f"{cfg['deck']}::{u['id'].upper()} {u['title']}")
        for c in uc:
            deck.add_note(genanki.Note(model=model, fields=card_fields(c, True), tags=c["tags"].split(), guid=genanki.guid_for(COURSE["id"], c["id"])))
            files += [media_dir / f"{media(c['id'], 'w')}.mp3", media_dir / f"{media(c['id'], 's')}.mp3"]
        decks.append(deck)
    tmp = Path(tempfile.mkdtemp())
    db = tmp / "collection.anki2"
    conn = sqlite3.connect(db)
    import itertools
    stamp = 1765497600.0  # fixed 2025-12-12T00:00:00Z so rebuilds are byte-identical
    genanki.Package(decks).write_to_db(conn.cursor(), stamp, itertools.count(int(stamp * 1000)))
    conn.commit()
    conn.execute("VACUUM")
    conn.close()
    target.parent.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(target, "w", zipfile.ZIP_DEFLATED) as z:
        def put(name, data):
            info = zipfile.ZipInfo(name, (2025, 12, 12, 0, 0, 0))
            info.compress_type = zipfile.ZIP_DEFLATED
            z.writestr(info, data)
        put("collection.anki2", db.read_bytes())
        put("media", json.dumps({str(i): p.name for i, p in enumerate(files)}, ensure_ascii=False))
        for i, p in enumerate(files):
            put(str(i), p.read_bytes())
    shutil.rmtree(tmp)
    return len(files)


def build_tsv(cards: list[dict], target: Path):
    header = ["#separator:tab", "#html:true", "#guid column:1", "#tags column:9",
              "#columns:NoteID\tEnglish\tJapanese\tExample\tExampleJa\tHint\tNote\tUnit\tTags"]
    rows = []
    for c in cards:
        f = card_fields(c, False)
        row = [f[0], f[1], f[2], f[3], f[4], f[5], f[6], f[9], c["tags"]]
        for v in row:
            if "\t" in v or "\n" in v:
                raise ContentError(f"tab/newline in card {c['id']}")
        rows.append("\t".join(row))
    target.write_text("\n".join(header + rows) + "\n", encoding="utf-8")


# --------------------------------------------------------------------------- checks
def spelling(compiler: Compiler) -> list[str]:
    from spellchecker import SpellChecker
    allow = {w for f in sorted(SRC.glob("wordlist*.txt")) for w in f.read_text(encoding="utf-8").split()}
    sp = SpellChecker()
    unknown = Counter()
    where = {}
    for loc, text in compiler.english:
        for w in re.findall(r"[A-Za-z][A-Za-z']*", text):
            base = w.lower().strip("'")
            base = re.sub(r"n't$", "", base)
            base = re.sub(r"'(s|m|re|ll|ve|t|d)$", "", base)
            if not base or base in allow or w in allow or len(base) == 1:
                continue
            if sp.unknown([base]):
                unknown[w] += 1
                where.setdefault(w, loc)
    return [f"{w} ({where[w]})" for w in sorted(unknown)]


# Spelling variants Whisper may choose for the same spoken words. Both the script and the
# transcript go through asr_canon, so these never hide a wrong word, only a different spelling.
ASR_SPELLING = {"ok": "okay", "cancelled": "canceled", "racquet": "racket", "lunchbox": "lunch box", "goodnight": "good night",
                "e mail": "email", "wanna": "want to", "m s": "ms", "maths": "math",
                "harborview": "harbor view", "over time": "overtime",
                "back order": "backorder", "back ordered": "backordered", "intransit": "in transit", "eastside": "east side",
                "co worker": "coworker", "emmy": "emi", "morey": "mori", "anna": "ana",
                "e mails": "emails", "harborfix": "harbor fix", "ridgway": "ridgeway", "meghan": "megan", "work benches": "workbenches",
                "sun rise": "sunrise", "noticable": "noticeable", "achievment": "achievement", "numerus": "numerous"}


NUM_UNITS = {w: i for i, w in enumerate("zero one two three four five six seven eight nine".split())} | {"oh": 0}
NUM_TEENS = {w: 10 + i for i, w in enumerate("ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split())}
NUM_TENS = {w: 20 + 10 * i for i, w in enumerate("twenty thirty forty fifty sixty seventy eighty ninety".split())}


def digit_runs(words: list[str]) -> list[str]:
    """Write each run of spoken digits and numbers as one digit string: "five five five two one eight" -> "555218",
    "ten forty" -> "1040", "eight seventy five" -> "875". Whisper writes such runs as numerals (555-218, 10:40, $8.75)
    that num2words cannot turn back into the spoken digits."""
    out, run, i = [], "", 0
    while i < len(words):
        w = words[i]
        if w.isdigit():
            run += w
        elif w in NUM_TENS and i + 1 < len(words) and words[i + 1] in NUM_UNITS and NUM_UNITS[words[i + 1]] and words[i + 1] != "oh":
            run += str(NUM_TENS[w] + NUM_UNITS[words[i + 1]])
            i += 1
        elif w in NUM_TENS or w in NUM_TEENS or w in NUM_UNITS:
            run += str(NUM_TENS.get(w, NUM_TEENS.get(w, NUM_UNITS.get(w))))
        else:
            if run:
                out.append(run)
                run = ""
            out.append(w)
        i += 1
    return out + ([run] if run else [])


def asr_canon(text: str, digits: bool = False) -> list[str]:
    """Canonical words for comparing a script with Whisper's transcript. With digits=True, numbers are compared as digit
    strings (digit_runs) instead of being spelled out with num2words."""
    from num2words import num2words
    if digits:
        text = re.sub(r"(?<=\d)-(?=\d)", "", text)  # phone numbers: 555-218-047
    # Fold accents (résumé, café) so the script and Whisper's plain spelling compare as the same word.
    text = "".join(c for c in unicodedata.normalize("NFKD", text) if not unicodedata.combining(c))
    text = text.replace("’", "'").replace("Mr.", "Mister").replace("Ms.", "Miz").replace("Mrs.", "Missus").replace("M.S.", "Miz")
    text = re.sub(r"(?<=\d),(?=\d{3}\b)", "", text)  # thousands separator: Whisper writes "two thousand yen" as "2,000 yen" (before the $ rule)
    text = re.sub(r"(?<=\d)\s?%", " percent", text)  # Whisper writes "eighty percent" as "80%"
    # A spoken price "seven fifty" is written $7.50 by Whisper; cents other than .00 are read as a second number.
    text = re.sub(r"\$(\d+)\.(?!00\b)(\d\d)\b", r"\1 \2", text)
    text = re.sub(r"\$(\d+)(\.00)?", r"\1 dollars", text)
    text = re.sub(r"\bNo\. (?=\d)", "number ", text).replace("o'clock", "")
    if digits:
        text = re.sub(r"(\d+)[:.](\d\d)\b", lambda m: m.group(1) + ("" if m.group(2) == "00" else m.group(2)), text)
    text = re.sub(r"(\d+)[:.](\d\d)\b", lambda m: f"{num2words(int(m.group(1)))} {'' if m.group(2) == '00' else num2words(int(m.group(2)))}", text)
    text = re.sub(r"(\d+)(st|nd|rd|th)\b", lambda m: num2words(int(m.group(1)), to="ordinal"), text)
    if not digits:
        text = re.sub(r"\d+", lambda m: num2words(int(m.group(0))), text)
    text = text.replace("-", " ")
    s = " " + " ".join(norm_words(text)) + " "
    for full, short in ASR_CONTRACTIONS:
        s = s.replace(f" {full.lower()} ", f" {short.lower()} ")
    s = s.replace(" mister ", " mr ").replace(" miz ", " ms ")
    for a, b in ASR_SPELLING.items():
        s = s.replace(f" {a} ", f" {b} ")
    # Track labels: the voice reads "Number one", Whisper often writes "1."
    s = re.sub(r" number (?=(one|two|three|four|five|six) )", " ", s)
    if digits:  # the track-label rule above, for labels Whisper wrote as numerals
        ws = digit_runs(s.split())
        return [w for i, w in enumerate(ws) if not (w == "number" and i + 1 < len(ws) and ws[i + 1].isdigit())]
    return s.split()


def asr_verify_all(jobs: dict, parts: int = 3) -> dict:
    """Each clip is judged alone, so the clips are shared out: three processes with two threads each, on about as many cores as one with
    four but in less time. The result does not depend on the split."""
    shares = [dict(sorted(jobs.items())[i::parts]) for i in range(parts)]
    with ProcessPoolExecutor(parts) as pool:
        merged = {k: v for part in pool.map(asr_verify, shares) for k, v in part.items()}
    return dict(sorted(merged.items()))


def asr_verify(jobs: dict) -> dict:
    import numpy as np
    from faster_whisper import WhisperModel
    model = None
    import difflib
    results = {}
    for aid, job in sorted(jobs.items()):
        expected = asr_canon(job["transcript"])
        audio = None

        def transcribe(vad: bool) -> str:
            nonlocal model, audio
            cached = ASR_CACHE / f"{job['key']}{'.vad' if vad else ''}.txt"
            if cached.exists():
                return cached.read_text(encoding="utf-8")
            if model is None:
                model = WhisperModel("small.en", device="cpu", compute_type="int8", cpu_threads=2)
            if audio is None:
                raw = subprocess.run([ffmpeg(), "-v", "error", "-i", str(ROOT / job["file"]), "-f", "f32le", "-ac", "1", "-ar", "16000", "-"],
                                     capture_output=True, check=True).stdout
                audio = np.frombuffer(raw, np.float32)
            segs, _ = model.transcribe(audio, beam_size=5, language="en", condition_on_previous_text=False, vad_filter=vad)
            text = " ".join(s.text.strip() for s in segs)
            ASR_CACHE.mkdir(parents=True, exist_ok=True)
            cached.write_text(text, encoding="utf-8")
            return text

        expected_digits = asr_canon(job["transcript"], digits=True)

        def diff(a: list[str], b: list[str]) -> int:
            sm = difflib.SequenceMatcher(a=a, b=b, autojunk=False)
            return sum(max(i2 - i1, j2 - j1) for tag, i1, i2, j1, j2 in sm.get_opcodes() if tag != "equal")

        passes = job.get("passes", 1)

        def scored(a: list[str], b: list[str]) -> tuple[int, list[int]]:
            """A track played twice is the script twice. One diff over the doubled text can align words of the first
            playing with the second (after a skipped line, Whisper's text slides), which multiplies the count. Score
            each playing against its own part of what was heard instead, at the best split point."""
            whole = diff(a, b)
            if passes != 2 or not whole or len(a) % 2 or a[:len(a) // 2] != a[len(a) // 2:]:
                return whole, []
            p, m = a[:len(a) // 2], len(a) // 2
            sm = difflib.SequenceMatcher(a=a, b=b, autojunk=False)
            mapped = next((j + (m - i) for i, j, n in sm.get_matching_blocks() if i <= m < i + n), len(b) // 2)
            cands = {k for k in range(len(b) + 1) if b[k:k + 2] == p[:2] or abs(k - mapped) <= 30 or abs(k - len(b) // 2) <= 30}
            best = None
            for k in sorted(cands):
                first = diff(p, b[:k])
                if best and first >= best[0]:
                    continue
                total = first + diff(p, b[k:])
                if best is None or total < best[0]:
                    best = (total, [first, total - first])
            return best

        def score(text: str) -> int:
            return diff(expected, asr_canon(text))

        heard_text = transcribe(False)
        errors = score(heard_text)
        heard = asr_canon(heard_text)
        note = ""
        # Whisper sometimes skips a repeated section after a pause; a second, independent
        # decode with voice-activity segmentation is accepted only if it matches better.
        if errors and job["kind"] != "card":
            alt = transcribe(True)
            if score(alt) < errors:
                heard_text, errors, note = alt, score(alt), "second decode (VAD segmentation)"
                heard = asr_canon(heard_text)
        # Spoken digits (phone and room numbers, "ten forty", "eight seventy-five") come back as numerals; compare
        # both sides as digit strings. This only removes number-format differences: a wrong digit still counts.
        digits = False
        if errors and (digit_errors := diff(expected_digits, asr_canon(heard_text, digits=True))) < errors:
            errors, note, digits = digit_errors, "numbers compared as digit strings (Whisper writes spoken digits as numerals)", True
        # A twice-played track is counted per playing (see scored). This changes only the reported count, never which
        # decode is kept, so a reviewed clip stays pinned to the same heard text.
        by_pass: list[int] = []
        if errors and passes == 2:
            errors, by_pass = scored(expected_digits, asr_canon(heard_text, digits=True)) if digits else scored(expected, heard)
        if errors and job["kind"] == "card" and heard[:1] in (["a"], ["the"]) and heard[1:] == expected:
            errors, note = 0, "single-word clip: Whisper prepends an article (observed for every voice and both small.en/medium.en)"
        results[aid] = {"expected": " ".join(expected), "heard": heard_text, "errors": errors, "words": len(expected), **({"note": note} if note else {}),
                        **({"errorsByPass": by_pass} if errors and by_pass else {})}
        print(f"asr {aid}: {errors} / {len(expected)}", flush=True)
    return results


def anki_verify(apkg: Path, tsv: Path, cards: list[dict]) -> dict:
    from anki.collection import Collection, ImportAnkiPackageRequest, ImportAnkiPackageOptions
    from anki import import_export_pb2 as ie
    import genanki
    tmp = Path(tempfile.mkdtemp())
    report = {}
    col = Collection(str(tmp / "a" / "collection.anki2")) if (tmp / "a").mkdir() is None else None
    col.import_anki_package(ImportAnkiPackageRequest(package_path=str(apkg), options=ImportAnkiPackageOptions(with_scheduling=False)))
    nids = col.find_notes("")
    guids = {col.get_note(n).guid for n in nids}
    expected = {genanki.guid_for(COURSE["id"], c["id"]) for c in cards}
    media_dir = Path(col.media.dir())
    missing = [f"{media(c['id'], k)}.mp3" for c in cards for k in "ws" if not (media_dir / f"{media(c['id'], k)}.mp3").stat().st_size]
    sample = col.get_note(nids[0])
    report["apkg"] = {"notes": len(nids), "cards": len(col.find_cards("")), "guidsMatch": guids == expected,
                      "fields": list(sample.keys()), "mediaFiles": len(list(media_dir.iterdir())), "missingMedia": missing,
                      "decks": len([d for d in col.decks.all_names_and_ids() if d.name.startswith(COURSE["anki"]["deck"])]),
                      "templateErrors": [c for c in col.find_cards("") if not col.get_card(c).question().strip()][:5]}
    # Re-import must update in place rather than duplicate.
    col.import_anki_package(ImportAnkiPackageRequest(package_path=str(apkg), options=ImportAnkiPackageOptions(with_scheduling=False)))
    report["apkg"]["notesAfterReimport"] = len(col.find_notes(""))
    col.close()
    (tmp / "b").mkdir()
    col = Collection(str(tmp / "b" / "collection.anki2"))
    meta = col.get_csv_metadata(str(tsv), None)
    basic = col.models.by_name("Basic") or col.models.all()[0]
    meta.global_notetype.id = basic["id"]
    meta.global_notetype.field_columns[:] = [2, 3]  # English -> Front, Japanese -> Back (1-based columns)
    meta.deck_id = 1
    req = ie.ImportCsvRequest(path=str(tsv), metadata=meta)
    col.import_csv(req)
    tnids = col.find_notes("")
    tguids = {col.get_note(n).guid for n in tnids}
    tags = sorted({t for n in tnids for t in col.get_note(n).tags})
    report["tsv"] = {"notes": len(tnids), "guidsMatchIds": tguids == {note_id(c) for c in cards},
                     "delimiter": meta.delimiter, "isHtml": meta.is_html, "guidColumn": meta.guid_column, "tagsColumn": meta.tags_column,
                     "tagSample": tags[:5], "tagCount": len(tags)}
    col.import_csv(req)
    report["tsv"]["notesAfterReimport"] = len(col.find_notes(""))
    col.close()
    shutil.rmtree(tmp)
    report["passed"] = (report["apkg"]["notes"] == len(cards) and report["apkg"]["guidsMatch"] and not missing
                        and report["apkg"]["notesAfterReimport"] == len(cards) and report["apkg"]["cards"] == 2 * len(cards)
                        and report["tsv"]["notes"] == len(cards) and report["tsv"]["guidsMatchIds"]
                        and report["tsv"]["notesAfterReimport"] == len(cards) and not report["apkg"]["templateErrors"])
    return report


# --------------------------------------------------------------------------- main
def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("course", help="course directory name, for example english-g7")
    ap.add_argument("--verify-asr", action="store_true")
    ap.add_argument("--verify-anki", action="store_true")
    ap.add_argument("--jobs", type=int, default=4)
    ap.add_argument("--only-check", action="store_true", help="compile and check content without TTS or writing")
    ap.add_argument("--draft", action="store_true", help="allow missing units while authoring (never for a release)")
    args = ap.parse_args()

    course = configure(args.course)
    comp = Compiler()
    units, outputs = [], {}
    sources = sorted((SRC / "units").glob("*.md")) + sorted((SRC / "pages").glob("**/*.md"))
    metas = {}
    for src in sources:
        meta, body = split_front(src.read_text(encoding="utf-8"), src)
        metas[src] = (meta, body)
    order = [u["id"] for u in course["units"] if args.draft is False or (SRC / "units" / f"{u['id']}.md").exists()]
    for u in [x for x in course["units"] if x["id"] in order]:
        src = SRC / "units" / f"{u['id']}.md"
        if src not in metas:
            if args.draft:
                continue
            raise ContentError(f"missing unit source {src}")
        meta = metas[src][0]
        if meta["id"] != u["id"]:
            raise ContentError(f"{src}: id mismatch")
        mins = meta.get("minutes") or {}
        if set(mins) - {k for k, _ in CATEGORIES}:
            raise ContentError(f"{src}: unknown minute category {set(mins) - {k for k, _ in CATEGORIES}}")
        units.append(dict(meta, group=u["group"], total=sum(mins.values())))
    extra_units = {m[0]["id"] for s, m in metas.items() if s.parent.name == "units"} - set(order)
    if extra_units:
        raise ContentError(f"units not listed in course.yaml: {extra_units}")
    # Minutes are per-unit estimates; the course has no fixed total (owner Post 233400, 2026-12-12).
    total = sum(u["total"] for u in units)

    # Course-wide tables used by placeholders.
    def minutes_table() -> str:
        head = "|単元|内容|" + "|".join(lbl for _, lbl in CATEGORIES) + "|目安|\n|---|---|" + "---:|" * (len(CATEGORIES) + 1) + "\n"
        rows, group = [], None
        for u in units:
            mins = u.get("minutes") or {}
            link = f"[{label(u['id'])}](units/{u['id']}.md)"
            rows.append(f"|{link}|{u['title']}|" + "|".join(str(mins.get(k, "")) if mins.get(k) else "" for k, _ in CATEGORIES) + f"|{u['total']}|")
        return head + "\n".join(rows)

    def unit_list(prefix: str) -> str:
        out, group = [], None
        for u in units:
            if u["group"] != group:
                group = u["group"]
                out.append(f"\n### {group}\n")
            out.append(f"- [{label(u['id'])}　{u['title']}]({prefix}units/{u['id']}.md)（{u['total']}分）")
        return "\n".join(out).strip()

    rendered = {}
    for src in sources:
        meta, body = metas[src]
        out_rel = ("units/" if src.parent.name == "units" else "") + (src.relative_to(SRC / "pages").as_posix() if src.parent.name != "units" else src.name)
        if src.parent.name == "units":
            u = next(x for x in units if x["id"] == meta["id"])
            mins = meta.get("minutes") or {}
            idx = order.index(meta["id"])
            prev_u = units[idx - 1] if idx else None
            next_u = units[idx + 1] if idx + 1 < len(units) else None
            table = ("|" + "|".join(lbl for k, lbl in CATEGORIES if mins.get(k)) + "|合計の目安|\n|" + "---:|" * (len([k for k, _ in CATEGORIES if mins.get(k)]) + 1)
                     + "\n|" + "|".join(f"{mins[k]}分" for k, _ in CATEGORIES if mins.get(k)) + f"|**{u['total']}分**|")
            body = body.replace("{{unit_minutes}}", table)
            body = f"# {label(meta['id'])}　{meta['title']}\n\n" + body
        body = body.replace("{{minutes_table}}", minutes_table())
        body = body.replace("{{unit_list}}", unit_list("" if src.parent.name != "units" else "../"))
        rendered[src] = (out_rel, meta, body)
    for src, (out_rel, meta, body) in rendered.items():
        outputs[out_rel] = comp.page(src, out_rel, meta if src.parent.name == "units" else {"id": "x", "title": ""}, body)
    key_balance = check_key_balance(comp.keys)

    # Card audio jobs.
    def spoken(text: str) -> str:  # symbols are for reading, not for speech ("~" would be read as "tilde")
        text = re.sub(r"\s*[—–]\s*", ". ", text)
        text = re.sub(r"~ing\b", " ", text)  # "enjoy ~ing" is read "enjoy", like "be good at ~"; a bare "ing" was voiced as "enjoying"
        return re.sub(r"\s+", " ", text.replace("~", " ")).replace(" ?", "?").replace(" .", ".").strip()
    for c in comp.cards:
        voice = c.get("voice", CARD_VOICE)
        comp.audio.add(media(c["id"], "w"), [(voice, c.get("say", spoken(c["en"])), 0.2)], c.get("say", spoken(c["en"])), "card", 0.85, cut=c.get("cut", 0))  # a card voiced with `say` is checked against what it says
        comp.audio.add(media(c["id"], "s"), [(voice, spoken(c["ex"]), 0.2)], spoken(c["ex"]), "card", 0.9)
    card_jobs = {k for k in comp.audio.jobs if k.startswith(COURSE["anki"]["media_prefix"] + "-")}
    for k in card_jobs:
        comp.audio.jobs[k]["file"] = f"../.cache-media/{k}.mp3"  # placeholder, replaced below

    # Second pass placeholders that need counts.
    counts = {"cards": len(comp.cards), "audio": len([k for k in comp.audio.jobs if k not in card_jobs]),
              "practice": comp.stats["practice_items"]}
    for k in list(outputs):
        outputs[k] = outputs[k].replace("{{card_count}}", str(counts["cards"])).replace("{{audio_count}}", str(counts["audio"])).replace("{{practice_count}}", str(counts["practice"])).replace("{{unit_count}}", str(len(units)))
        if "{{" in outputs[k]:
            raise ContentError(f"unresolved placeholder in {k}: {re.findall(r'{{[^}]*}}', outputs[k])[:3]}")

    misspelled = spelling(comp)
    if args.only_check:
        print(json.dumps({"minutes": total, "units": len(units), "cards": len(comp.cards), "audio": len(comp.audio.jobs),
                          "stats": comp.stats, "spelling": misspelled}, ensure_ascii=False, indent=1))
        return

    # Card media lives in a cache directory and is embedded only in the APKG.
    media_dir = CACHE / "media"
    media_dir.mkdir(parents=True, exist_ok=True)
    for k in card_jobs:
        comp.audio.jobs[k]["file"] = os.path.relpath(media_dir / f"{k}.mp3", ROOT)

    report_path = ROOT / "BUILD_REPORT.json"
    old = json.loads(report_path.read_text()) if report_path.exists() else {}
    old_audio = {a["id"]: a for a in old.get("audio", [])}
    old_media = json.loads((media_dir / "index.json").read_text()) if (media_dir / "index.json").exists() else {}
    for name, sha in MODEL_FILES.items():
        if not (MODEL_DIR / name).exists():
            raise SystemExit(f"Kokoro model file missing: {MODEL_DIR / name}")
    todo = []
    for aid, job in comp.audio.jobs.items():
        prev = old_media.get(aid) if aid in card_jobs else old_audio.get(aid)
        if prev and prev.get("key") == job["key"] and (ROOT / job["file"]).exists():
            job["duration"] = prev["duration"]
        else:
            todo.append(job)
    print(f"audio: {len(comp.audio.jobs)} total, {len(todo)} to synthesize", flush=True)
    if todo:
        with ProcessPoolExecutor(args.jobs) as pool:
            for r in pool.map(_synth, todo, chunksize=4):
                comp.audio.jobs[r["id"]]["duration"] = r["duration"]
    for aid, job in comp.audio.jobs.items():
        job["duration"] = probe_duration(ROOT / job["file"])
    (media_dir / "index.json").write_text(json.dumps({k: {"key": comp.audio.jobs[k]["key"], "duration": comp.audio.jobs[k]["duration"]} for k in card_jobs}, indent=0))

    # Remove stale generated files, then write documents.
    site_audio = {Path(j["file"]).name for k, j in comp.audio.jobs.items() if k not in card_jobs}
    for f in AUDIO.glob("*.mp3"):
        if f.name not in site_audio:
            f.unlink()
    for f in list(ROOT.glob("*.md")) + list((ROOT / "units").glob("*.md")) + list((ROOT / "anki").glob("*.md")):
        rel = f.relative_to(ROOT).as_posix()
        if rel not in outputs:
            f.unlink()
    for rel, text in outputs.items():
        p = ROOT / rel
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(text.rstrip() + "\n", encoding="utf-8")

    apkg, tsv = ANKI / f"{course['id']}.apkg", ANKI / f"{course['id']}.tsv"
    if comp.cards:
        media_count = build_apkg(comp.cards, units, media_dir, apkg)
        build_tsv(comp.cards, tsv)
    else:  # Deck files exist exactly when the course has cards (english-g8 starts with an entry check and no cards).
        media_count = 0
        for f in (apkg, tsv, ROOT / "ANKI_IMPORT_TEST.json"):
            f.unlink(missing_ok=True)

    site_jobs = {k: j for k, j in comp.audio.jobs.items() if k not in card_jobs}
    report = {
        "course": course["title"],
        "units": [{"id": u["id"], "title": u["title"], "group": u["group"], "minutes": u.get("minutes") or {}, "total": u["total"]} for u in units],
        "counts": {"units": len(units), "cards": len(comp.cards), "ankiCards": 2 * len(comp.cards), "apkgMedia": media_count,
                   "siteAudio": len(site_jobs), "siteAudioSeconds": round(sum(j["duration"] for j in site_jobs.values()), 1),
                   **{k: v for k, v in sorted(comp.stats.items())}},
        "audio": [{"id": k, "file": j["file"], "kind": j["kind"], "duration": j["duration"], "key": j["key"], "transcript": j["transcript"]} for k, j in sorted(site_jobs.items())],
        "spellingUnknown": misspelled,
        "choiceKeyBalance": key_balance,
        "tts": {"engine": "kokoro-onnx 0.6.1", "model": "Kokoro-82M v1.0 (Apache-2.0)", "files": MODEL_FILES, "voices": sorted(set(CAST.values()))},
    }
    report_path.write_text(json.dumps(report, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(json.dumps(report["counts"], ensure_ascii=False, indent=1))
    if misspelled:
        print("UNKNOWN ENGLISH WORDS (add to source/wordlist.txt if correct):", ", ".join(misspelled))

    if args.verify_asr:
        res = asr_verify_all(comp.audio.jobs)
        bad = {k: v for k, v in res.items() if v["errors"]}
        waived = yaml.safe_load((SRC / "asr-review.yaml").read_text(encoding="utf-8")) if (SRC / "asr-review.yaml").exists() else {}
        waived = waived or {}
        unresolved = {k: v for k, v in bad.items() if not (k in waived and waived[k].get("heard") == v["heard"])}
        out = {"model": "faster-whisper small.en int8", "files": len(res), "exact": len(res) - len(bad),
               "reviewed": {k: dict(v, review=waived[k]["reason"]) for k, v in bad.items() if k not in unresolved},
               "unresolved": unresolved, "passed": not unresolved}
        (ROOT / "AUDIO_TEST.json").write_text(json.dumps(out, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
        print(f"ASR: {out['exact']}/{len(res)} exact, {len(unresolved)} unresolved")
    if args.verify_anki and not comp.cards:
        print("Anki import: skipped, the course has no cards and no deck files")
    elif args.verify_anki:
        rep = anki_verify(apkg, tsv, comp.cards)
        import anki
        rep["anki"] = anki.version if hasattr(anki, "version") else "26.11"
        (ROOT / "ANKI_IMPORT_TEST.json").write_text(json.dumps(rep, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
        print("Anki import:", "passed" if rep["passed"] else "FAILED", json.dumps(rep, ensure_ascii=False)[:600])
        if not rep["passed"]:
            sys.exit(1)


if __name__ == "__main__":
    try:
        main()
    except ContentError as e:
        sys.exit(f"content error: {e}")
