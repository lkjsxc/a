// Independent checks of every published English course (english-g7, english-g8, english-g9, english-adult): minutes, audio, transcripts, Anki files.
// It reads only committed files and _site/, never the Python generator, so a generator bug cannot hide itself.
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { inflateRawSync } from 'node:zlib';
import { DatabaseSync } from 'node:sqlite';
import { tmpdir } from 'node:os';
import { mkdtemp, writeFile, rm, access } from 'node:fs/promises';
import { parseHTML } from 'linkedom';
import { parse } from 'csv-parse/sync';

const root = path.resolve(import.meta.dirname, '..'), out = path.join(root, '_site');
const siteBase = JSON.parse(await readFile(path.join(out, 'build.json'), 'utf8')).base as string;
const errors: string[] = [];
const fail = (m: string) => errors.push(m);
const exists = (p: string) => access(p).then(() => true, () => false);

// 2. MP3 decoding: walk every MPEG frame header; the stream must be continuous and long enough.
const rates = [[11025, 12000, 8000], [0, 0, 0], [22050, 24000, 16000], [44100, 48000, 32000]];
const bitrates: Record<string, number[]> = { v1: [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320], v2: [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160] };
function mp3(buf: Buffer, name: string): { seconds: number; rate: number; mono: boolean } {
  let at = 0;
  if (buf.subarray(0, 3).toString('latin1') === 'ID3') at = 10 + ((buf[6] & 127) << 21 | (buf[7] & 127) << 14 | (buf[8] & 127) << 7 | (buf[9] & 127));
  let frames = 0, samples = 0, rate = 0, mono = true;
  while (at + 4 <= buf.length) {
    if (buf[at] !== 0xff || (buf[at + 1] & 0xe0) !== 0xe0) { if (frames) break; throw new Error(`${name}: no MPEG frame sync`); }
    const version = (buf[at + 1] >> 3) & 3, layer = (buf[at + 1] >> 1) & 3, bi = buf[at + 2] >> 4, ri = (buf[at + 2] >> 2) & 3, pad = (buf[at + 2] >> 1) & 1;
    if (layer !== 1 || version === 1 || bi === 0 || bi === 15 || ri === 3) throw new Error(`${name}: invalid Layer III header at ${at}`);
    rate = rates[version][ri];
    const kbps = (version === 3 ? bitrates.v1 : bitrates.v2)[bi], perFrame = version === 3 ? 1152 : 576;
    mono &&= (buf[at + 3] >> 6) === 3;
    const size = Math.floor((perFrame / 8) * kbps * 1000 / rate) + pad;
    at += size; frames++; samples += perFrame;
  }
  if (at < buf.length - 128) throw new Error(`${name}: ${buf.length - at} trailing bytes after the last frame`);
  return { seconds: samples / rate, rate, mono };
}
function unzip(buf: Buffer): Map<string, Buffer> {
  const files = new Map<string, Buffer>();
  let end = buf.length - 22;
  while (end >= 0 && buf.readUInt32LE(end) !== 0x06054b50) end--;
  let at = buf.readUInt32LE(end + 16);
  for (let i = 0, n = buf.readUInt16LE(end + 10); i < n; i++) {
    const method = buf.readUInt16LE(at + 10), size = buf.readUInt32LE(at + 20), nameLen = buf.readUInt16LE(at + 28), extra = buf.readUInt16LE(at + 30), comment = buf.readUInt16LE(at + 32), local = buf.readUInt32LE(at + 42);
    const name = buf.subarray(at + 46, at + 46 + nameLen).toString('utf8');
    const start = local + 30 + buf.readUInt16LE(local + 26) + buf.readUInt16LE(local + 28);
    const data = buf.subarray(start, start + size);
    files.set(name, method === 8 ? inflateRawSync(data) : Buffer.from(data));
    at += 46 + nameLen + extra + comment;
  }
  return files;
}

const summary: Record<string, unknown>[] = [];
// NoteID prefixes (course.yaml anki.note_prefix) keep TSV GUIDs unique across courses; Grade 7 has none.
const notePrefix: Record<string, string> = { 'english-g7': '', 'english-g8': 'g8-', 'english-g9': 'g9-', 'english-adult': 'ad-' };
for (const id of Object.keys(notePrefix)) await checkCourse(id);

async function checkCourse(id: string) {
  const dir = path.join(root, id);
  const report = JSON.parse(await readFile(path.join(dir, 'BUILD_REPORT.json'), 'utf8'));
  // 1. Units and time estimates. Each unit's activities are counted once and its page states its estimate.
  // The course has no fixed total duration and no score target (owner Post 233400, 2026-12-12).
  type Unit = { id: string; minutes: Record<string, number>; total: number };
  const units = report.units as Unit[];
  for (const u of units) {
    const sum = Object.values(u.minutes).reduce((a, b) => a + b, 0);
    if (sum !== u.total) fail(`${id} ${u.id}: minutes ${sum} != total ${u.total}`);
    const page = await readFile(path.join(dir, 'units', `${u.id}.md`), 'utf8');
    if (!page.includes(`<strong>${u.total}分</strong>`) && !page.includes(`**${u.total}分**`)) fail(`${id} ${u.id}: unit page does not state its ${u.total} minutes`);
  }
  const total = units.reduce((a, u) => a + u.total, 0);
  const unitPages = (await readdir(path.join(dir, 'units'))).filter(f => f.endsWith('.md')).map(f => f.slice(0, -3)).sort();
  if (JSON.stringify(unitPages) !== JSON.stringify(units.map(u => u.id).sort())) fail(`${id}: unit pages ${unitPages} do not match the report's units`);
  for (const f of (await readdir(dir, { recursive: true })).filter(f => f.endsWith('.md'))) {
    const text = await readFile(path.join(dir, f), 'utf8');
    for (const promise of ['偏差値65', '20時間', '1,200分']) if (text.includes(promise)) fail(`${id}/${f}: obsolete promise "${promise}"`);
  }

  const audio = report.audio as { id: string; file: string; duration: number; transcript: string; kind: string }[];
  const audioByPath = new Map(audio.map(a => [`${id}/${a.file}`, a]));
  const published = new Set((await readdir(path.join(out, id, 'audio'))).map(f => `${id}/audio/${f}`));
  for (const a of audio) {
    const name = `${id}/${a.file}`;
    if (!published.has(name)) { fail(`${name}: not published`); continue; }
    try {
      const info = mp3(await readFile(path.join(out, name)), name);
      if (info.rate !== 24000 || !info.mono) fail(`${name}: expected mono 24 kHz`);
      if (info.seconds < 0.5) fail(`${name}: too short (${info.seconds}s)`);
      // The first frame may be a Xing/Info header, so allow one frame of difference.
      if (Math.abs(info.seconds - a.duration) > 0.15) fail(`${name}: decoded ${info.seconds.toFixed(2)}s, report ${a.duration}s`);
    } catch (e) { fail((e as Error).message); }
  }
  for (const f of published) if (!audioByPath.has(f)) fail(`${f}: published audio that no page or report owns`);

  // 3. Every <audio> on the site is native, points at a reported file, and its page shows the transcript.
  const words = (s: string) => s.toLowerCase().replace(/[’]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').split(/\s+/).filter(Boolean).join(' ');
  const used = new Set<string>();
  let audioTags = 0;
  for (const file of (await readdir(path.join(out, id), { recursive: true })).filter(f => f.endsWith('.html'))) {
    const { document } = parseHTML(await readFile(path.join(out, id, file), 'utf8'));
    // Block boundaries are word boundaries: "<p>Park</p><p>a tall" must not read as "parka tall".
    for (const el of document.querySelectorAll('main p, main li, main td, main th, main h1, main h2, main h3, main div')) el.append(' ');
    const text = words(document.querySelector('main')?.textContent || '');
    for (const el of document.querySelectorAll('audio')) {
      audioTags++;
      const src = el.getAttribute('src')!;
      const name = decodeURIComponent(src).slice(siteBase.length);
      const a = audioByPath.get(name);
      if (!a) { fail(`${file}: <audio> ${src} not in report`); continue; }
      used.add(name);
      if (!el.hasAttribute('controls') || el.getAttribute('preload') !== 'metadata' || el.hasAttribute('autoplay')) fail(`${file}: ${name} is not a native, non-autoplay player`);
      if (!el.querySelector('a[href]')) fail(`${file}: ${name} has no download fallback link`);
      for (const sentence of a.transcript.split(/(?<=[.?!]"?)\s+/)) if (!text.includes(words(sentence))) { fail(`${file}: transcript sentence missing from page: ${sentence}`); break; }
    }
  }
  for (const a of audio) if (!used.has(`${id}/${a.file}`)) fail(`${a.file}: audio not used on any page`);

  // 4. Speech-recognition evidence must cover every file, with each mismatch reviewed.
  const asr = JSON.parse(await readFile(path.join(dir, 'AUDIO_TEST.json'), 'utf8'));
  if (!asr.passed || Object.keys(asr.unresolved).length) fail(`${id}/AUDIO_TEST.json: unresolved transcript mismatches`);
  if (asr.files !== audio.length + 2 * report.counts.cards) fail(`${id}/AUDIO_TEST.json covers ${asr.files} files, expected ${audio.length + 2 * report.counts.cards}`);

  // 5–6. Deck files exist exactly when the course has cards (english-g8 opens with an entry check and no cards).
  const deckFiles = ['anki/' + id + '.apkg', 'anki/' + id + '.tsv', 'ANKI_IMPORT_TEST.json'];
  let anki: { notes: number; cards: number; media: number; import: string } = { notes: 0, cards: 0, media: 0, import: 'no deck' };
  if (!report.counts.cards) {
    for (const f of deckFiles) if (await exists(path.join(dir, f))) fail(`${id}/${f}: deck file for a course without cards`);
  } else {
    // 5. TSV: Anki headers, unique stable IDs, nine fields, hierarchical tags.
    const tsvText = await readFile(path.join(dir, 'anki', `${id}.tsv`), 'utf8');
    assert(tsvText.startsWith('#separator:tab\n#html:true\n#guid column:1\n#tags column:9\n'), 'TSV must start with Anki file headers');
    const rows = parse(tsvText, { delimiter: '\t', quote: false, comment: '#', comment_no_infix: true, relax_column_count: true }) as string[][];
    const ids = new Set<string>();
    for (const r of rows) {
      if (r.length !== 9) fail(`TSV ${r[0]}: ${r.length} fields`);
      const prefix = notePrefix[id];
      const m = r[0].startsWith(prefix) ? r[0].slice(prefix.length).match(/^([a-z]\d\d[a-z]?)-\d{3}$/) : null;
      if (!m || ids.has(r[0])) fail(`TSV: bad or duplicate id ${r[0]}`);
      ids.add(r[0]);
      if (!m || !r[8].split(' ').includes(`${id}::${m[1]}`) || !new RegExp(`${id}::(word|phrase|sentence)`).test(r[8])) fail(`TSV ${r[0]}: tags ${r[8]}`);
      if (r.slice(1, 5).some(v => !v.trim())) fail(`TSV ${r[0]}: empty required field`);
      if (/\{\{|TODO|TBD|XXX/.test(r.join(' '))) fail(`TSV ${r[0]}: placeholder text`);
    }
    if (rows.length !== report.counts.cards) fail(`TSV has ${rows.length} notes, report ${report.counts.cards}`);

    // 6. APKG: unzip natively, open the collection, compare with the TSV.
    const zip = unzip(await readFile(path.join(dir, 'anki', `${id}.apkg`)));
    const media = JSON.parse(zip.get('media')!.toString('utf8')) as Record<string, string>;
    const mediaNames = new Set(Object.values(media));
    for (const [k, v] of Object.entries(media)) {
      if (!zip.get(k)?.length) fail(`APKG media ${v}: missing or empty`);
      else try { mp3(zip.get(k)!, v); } catch (e) { fail(`APKG media ${(e as Error).message}`); }
    }
    const tmp = await mkdtemp(path.join(tmpdir(), `${id}-`));
    await writeFile(path.join(tmp, 'c.anki2'), zip.get('collection.anki2')!);
    const db = new DatabaseSync(path.join(tmp, 'c.anki2'), { readOnly: true });
    const notes = db.prepare('SELECT guid, flds, tags FROM notes').all() as { guid: string; flds: string; tags: string }[];
    const cardCount = (db.prepare('SELECT count(*) AS n FROM cards').get() as { n: number }).n;
    const models = JSON.parse((db.prepare('SELECT models FROM col').get() as { models: string }).models);
    db.close(); await rm(tmp, { recursive: true });
    const model = Object.values(models)[0] as { flds: { name: string }[]; tmpls: unknown[] };
    if (model.flds.length !== 10 || model.tmpls.length !== 2) fail(`${id}: APKG note type must have 10 fields and 2 templates`);
    if (notes.length !== rows.length) fail(`APKG ${notes.length} notes, TSV ${rows.length}`);
    if (cardCount !== 2 * notes.length) fail(`APKG ${cardCount} cards, expected ${2 * notes.length}`);
    if (new Set(notes.map(n => n.guid)).size !== notes.length) fail('APKG duplicate GUIDs');
    const tsvById = new Map(rows.map(r => [r[0], r]));
    for (const n of notes) {
      const f = n.flds.split('\x1f');
      if (f.length !== 10) { fail(`APKG note ${f[0]}: ${f.length} fields`); continue; }
      const t = tsvById.get(f[0]);
      if (!t || t[1] !== f[1] || t[2] !== f[2] || t[3] !== f[3]) fail(`APKG note ${f[0]} differs from TSV`);
      for (const m of (f[7] + f[8]).matchAll(/\[sound:([^\]]+)\]/g)) if (!mediaNames.has(m[1])) fail(`APKG note ${f[0]}: missing media ${m[1]}`);
      if (!/\[sound:/.test(f[7]) || !/\[sound:/.test(f[8])) fail(`APKG note ${f[0]}: missing audio reference`);
    }
    const ankiTest = JSON.parse(await readFile(path.join(dir, 'ANKI_IMPORT_TEST.json'), 'utf8'));
    if (!ankiTest.passed || ankiTest.apkg.notes !== rows.length || ankiTest.tsv.notes !== rows.length) fail(`${id}/ANKI_IMPORT_TEST.json does not match the current files`);
    anki = { notes: notes.length, cards: cardCount, media: mediaNames.size, import: ankiTest.anki };
  }
  for (const name of ['README.md', 'SOURCES.md']) if ((await readFile(path.join(dir, name), 'utf8')).includes('検証中')) fail(`${id}/${name}: remove the 検証中 (verification pending) notice`);

  // 7. Pages: no unresolved placeholders, answers in native details.
  for (const file of (await readdir(path.join(out, id), { recursive: true })).filter(f => f.endsWith('.html'))) {
    const html = await readFile(path.join(out, id, file), 'utf8');
    if (/\{\{|TODO|TBD|XXX|undefined|NaN/.test(html.replace(/<[^>]+>/g, ' '))) fail(`${id}/${file}: placeholder text`);
  }
  summary.push({ course: id, englishUnits: units.length, minutes: total, audioFiles: audio.length, audioTags, audioSeconds: Math.round(audio.reduce((a, x) => a + x.duration, 0)), ankiNotes: anki.notes, ankiCards: anki.cards, apkgMedia: anki.media, asrExact: asr.exact, asrReviewed: Object.keys(asr.reviewed).length, ankiImport: anki.import });
}

assert.equal(errors.length, 0, `${errors.length} English course errors:\n${errors.slice(0, 60).join('\n')}`);
console.log(JSON.stringify(summary, null, 2));
