import { marked } from 'marked';
import sanitize from 'sanitize-html';
import Slugger from 'github-slugger';
import { parseHTML } from 'linkedom';
import posix from 'node:path/posix';
import { route, type Page, groups } from './model.ts';
import { rubyHTML } from './ruby.ts';

// CommonMark leaves **関連語：**発芽 as literal asterisks: a closing ** after punctuation needs a space behind it, which Japanese
// text does not have. Read every closed **…** pair on one line as strong text, whatever stands beside it.
marked.use({ extensions: [{
  name: 'strongBesideJapanese', level: 'inline',
  start: src => { const at = src.indexOf('**'); return at < 0 ? undefined : at; },
  tokenizer(src) {
    const match = /^\*\*(?![\s*])([^*`\n]*[^\s*`])\*\*(?!\*)/.exec(src);
    return match ? { type: 'strong', raw: match[0], text: match[1], tokens: this.lexer.inlineTokens(match[1]) } : undefined;
  },
}] });
export function clean(html: string): string {
  return sanitize(html, {
    allowedTags: [...sanitize.defaults.allowedTags, 'ruby', 'rt', 'rp', 'details', 'summary', 'img', 'figure', 'figcaption', 'audio'],
    allowedAttributes: { '*': ['id', 'class', 'lang'], a: ['href', 'title'], audio: ['src', 'controls', 'preload'], img: ['src', 'alt', 'width', 'height', 'loading', 'decoding'], th: ['align', 'colspan', 'rowspan', 'scope'], td: ['align', 'colspan', 'rowspan'], details: ['open'] },
    allowedSchemes: ['https', 'http', 'mailto'], allowProtocolRelative: false,
  });
}
export function plain(html: string, readings = false): string {
  const { document } = parseHTML(`<html><body>${html}</body></html>`);
  if (!readings) document.querySelectorAll('rt,rp').forEach(x => x.remove());
  return document.body.textContent!.replace(/\s+/g, ' ').trim();
}
export function localTarget(href: string, source: string): { path: string; suffix: string } | null {
  if (!href || href.startsWith('#') || /^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(href)) return null;
  const at = href.search(/[?#]/), name = at < 0 ? href : href.slice(0, at), suffix = at < 0 ? '' : href.slice(at);
  let decoded: string;
  try { decoded = decodeURIComponent(name); } catch { return null; }
  const path = posix.normalize(decoded.startsWith('/') ? decoded.slice(1) : posix.join(posix.dirname(source), decoded));
  if (path === '..' || path.startsWith('../') || path.includes('\\')) throw new Error(`Outside-repository URL in ${source}: ${href}`);
  return { path, suffix };
}
// Estimated width in px that a table needs on a phone at the table-dense size (12.8px text, 9px padding and border per cell).
// A column needs its longest unbreakable run; unless the table is part of an exam passage, where comparing down a column
// matters more than short lines, it also gets up to five characters of room so that text does not run one or two per line.
const textWidth = (text: string) => Array.from(text).reduce((sum, ch) => sum + (ch.charCodeAt(0) > 0x2e7f ? 12.8 : 7.2), 0);
// Cell text without the readings above it: furigana adds no width to a column.
const cellText = (cell: Element): string => Array.from(cell.childNodes).map(node => node.nodeType === 3 ? node.textContent : /^(rt|rp)$/i.test(node.nodeName) ? '' : cellText(node as Element)).join('').trim();
function phoneWidth(table: Element, tokensOnly: boolean) {
  const columns: number[] = [];
  for (const row of table.querySelectorAll('tr')) Array.from(row.children).forEach((cell, i) => {
    const text = cellText(cell);
    const runs = text.length <= 4 ? [text] : text.match(/[^\s\u2e80-\uffff]+|[\u2e80-\uffff]/g) || [];
    const need = Math.max(0, ...runs.map(textWidth), tokensOnly ? 0 : Math.min(textWidth(text), 64));
    columns[i] = Math.max(columns[i] || 0, need);
  });
  return columns.reduce((sum, width) => sum + width + 9, 0);
}
export function render(source: string, markdown: string, sources: Set<string>, files: Set<string>, images: Map<string, string>, base: string): Page {
  const { document } = parseHTML(`<html><body>${rubyHTML(clean(marked.parse(markdown, { async: false }) as string))}</body></html>`);
  const heading = document.querySelector('h1');
  const title = plain(heading?.innerHTML || posix.basename(source, '.md'));
  heading?.remove();
  const slugger = new Slugger();
  const headings: Page['headings'] = [];
  let haveH2 = false;
  for (const el of Array.from(document.querySelectorAll('h1'))) {
    const replacement = document.createElement('h2'); replacement.innerHTML = el.innerHTML; el.replaceWith(replacement);
  }
  for (const el of Array.from(document.querySelectorAll('h2,h3,h4,h5,h6'))) {
    // Some original lessons begin with h3; keep the initial reading sections at h2.
    if (el.localName === 'h2') haveH2 = true;
    let node = el;
    if (!haveH2 && el.localName === 'h3') {
      node = document.createElement('h2'); node.innerHTML = el.innerHTML; el.replaceWith(node);
    }
    const text = plain(node.innerHTML), id = slugger.slug(text);
    node.id = id;
    if (node.localName === 'h2' || node.localName === 'h3') headings.push({ id, text });
  }
  for (const anchor of document.querySelectorAll('a[href]')) {
    const href = anchor.getAttribute('href')!;
    const target = localTarget(href, source);
    if (!target) continue;
    const dirIndex = `${target.path.replace(/\/$/, '')}/README.md`;
    if (sources.has(target.path)) anchor.setAttribute('href', `${base}${encodeURI(route(target.path))}${target.suffix}`);
    else if (sources.has(dirIndex)) anchor.setAttribute('href', `${base}${encodeURI(route(dirIndex))}${target.suffix}`);
    else if (files.has(target.path)) anchor.setAttribute('href', `${base}${encodeURI(target.path)}${target.suffix}`);
    else anchor.setAttribute('href', `https://github.com/lkjsxc/a/blob/main/${encodeURI(target.path)}${target.suffix}`);
  }
  for (const image of document.querySelectorAll('img')) {
    const target = localTarget(image.getAttribute('src') || '', source);
    if (target) {
      if (!files.has(target.path)) throw new Error(`Missing image: ${source} -> ${target.path}`);
      image.setAttribute('src', `${base}${encodeURI(images.get(target.path) || target.path)}`);
    }
    image.setAttribute('loading', 'lazy'); image.setAttribute('decoding', 'async');
  }
  // Native audio controls only: the file must be published, and nothing autoplays.
  for (const audio of document.querySelectorAll('audio')) {
    const target = localTarget(audio.getAttribute('src') || '', source);
    if (!target || !files.has(target.path)) throw new Error(`Missing audio: ${source} -> ${audio.getAttribute('src')}`);
    audio.setAttribute('src', `${base}${encodeURI(target.path)}`);
    audio.setAttribute('controls', ''); audio.setAttribute('preload', 'metadata');
  }
  for (const table of document.querySelectorAll('table')) {
    const wrapper = document.createElement('div'); wrapper.className = 'table-scroll';
    wrapper.setAttribute('tabindex', '0'); wrapper.setAttribute('role', 'region'); wrapper.setAttribute('aria-label', '横にスクロールできる表');
    table.replaceWith(wrapper); wrapper.append(table);
    table.querySelectorAll('thead th').forEach(th => th.setAttribute('scope', 'col'));
    const heads = Array.from(table.querySelectorAll('thead th')).map(th => (th.textContent || '').trim());
    const cells = Array.from(table.querySelectorAll('tbody td'));
    const mean = cells.reduce((sum, td) => sum + cellText(td).length, 0) / Math.max(1, cells.length);
    // Part-of-speech and question-number cells (形容詞, 第1問) otherwise wrap to one character per line on a phone.
    table.querySelectorAll('th, td').forEach(cell => {
      const text = cellText(cell);
      if (text.length <= 4) cell.classList.add('short');
      if (text === '' && !cell.querySelector('img')) cell.classList.add('empty');
      // A URL may break anywhere, and so may Japanese text: browsers overlook the breaks beside furigana when they size a column.
      if (/[!-~]{24,}/.test(text) || (cell.querySelector('ruby') && !/[A-Za-z]{5,}/.test(text))) cell.classList.add('long-run');
    });
    // Phones (style.css, below 640px): a table either keeps its columns or, when they cannot fit, shows each row as a labelled
    // card (table-stack), so nothing is hidden behind a sideways scroll.
    // Sentence tables of 4+ columns (rubrics, sample answers) always stack: they would squeeze to one word per line.
    const stack = heads.length >= 4 && (mean >= 18 || phoneWidth(table, !!table.closest('.passage')) > 326);
    // A term of 8+ characters under one reading (日米修好通商条約) cannot break, so its table needs the smaller type as well.
    const longTerm = Array.from(table.querySelectorAll('ruby')).some(ruby => cellText(ruby).length >= 8);
    // Three columns can be too tight as well: a word table with a 16-letter word both in the word and in its example (misunderstanding).
    const tight = heads.length === 3 && phoneWidth(table, false) > 315;
    if (!stack && (heads.length >= 4 || longTerm || tight)) table.classList.add('table-dense');
    if (stack) {
      if (mean < 18) table.classList.add('table-pairs');
      table.classList.add('table-stack'); table.setAttribute('role', 'table');
      table.querySelectorAll('thead, tbody').forEach(group => group.setAttribute('role', 'rowgroup'));
      table.querySelectorAll('tr').forEach(tr => tr.setAttribute('role', 'row'));
      table.querySelectorAll('thead th').forEach(th => th.setAttribute('role', 'columnheader'));
      table.querySelectorAll('tbody tr').forEach(tr => Array.from(tr.children).forEach((cell, i) => {
        cell.setAttribute('role', cell.localName === 'th' ? 'rowheader' : 'cell');
        if (heads[i]) cell.setAttribute('data-label', heads[i]);
        if (cellText(cell).length > 40) cell.classList.add('wide'); // a sentence takes the whole row of a two-column card
      }));
    }
  }
  for (const pre of document.querySelectorAll('pre')) pre.setAttribute('tabindex', '0');
  // A static print copy works even in engines that hide a closed details shadow tree.
  for (const details of Array.from(document.querySelectorAll('details'))) {
    if (details.parentElement?.closest('details')) continue;
    const printed = document.createElement('div'); printed.className = 'print-answer';
    for (const child of Array.from(details.children)) {
      if (child.localName === 'summary') {
        const label = document.createElement('p'); label.className = 'answer-label'; label.innerHTML = child.innerHTML; printed.append(label);
      } else printed.append(child.cloneNode(true));
    }
    printed.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
    details.after(printed);
  }
  const social = source.startsWith('social-studies/');
  const english = source.match(/^english-(g[789]|adult)\//);
  if (english) {
    const lesson = /^english-[a-z0-9]+\/units\/[a-z]\d\d[a-z]?\.md$/.test(source); // u14a: a supplementary lesson after u14
    const adult = english[1] === 'adult';
    return { source, path: route(source), title, section: adult ? '大人の英語' : '英語', group: lesson ? '' : adult ? '大人の英語の資料' : '英語の資料', body: document.body.innerHTML, headings, lesson };
  }
  const code = posix.basename(source, '.md');
  const category = source.split('/')[2];
  const lesson = social ? /^textbook\/[FGHC]\d\d\.md$/.test(source.slice(15)) : source.startsWith('000005/reading/') && !source.endsWith('README.md');
  return { source, path: route(source), title, section: social ? '社会' : '理科', group: social ? (groups[code[0]] && /^[FGHC]\d\d$/.test(code) ? groups[code[0]] : '社会の資料') : (groups[category] || '理科の資料'), body: document.body.innerHTML, headings, lesson };
}
