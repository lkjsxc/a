import { test, expect } from '@playwright/test';
import { AxeBuilder } from '@axe-core/playwright';

const pages = ['english-g7/index.html', 'english-g7/units/s00.html', 'english-g7/units/u01.html', 'english-g7/units/u06.html', 'english-g7/units/u14a.html', 'english-g7/units/u15.html', 'english-g7/units/u15a.html', 'english-g7/units/u17a.html', 'english-g7/units/r02.html', 'english-g7/units/u17b.html', 'english-g7/units/r03.html', 'english-g7/guide.html', 'english-g7/scope.html', 'english-g7/anki/index.html', 'english-g8/index.html', 'english-g8/units/s00.html', 'english-g8/units/u01.html', 'english-g8/units/u02.html', 'english-g8/units/u03.html', 'english-g8/units/u04.html', 'english-g8/units/r01.html', 'english-g8/units/u05.html', 'english-g8/units/u06.html', 'english-g8/units/u07.html', 'english-g8/units/u08.html', 'english-g8/units/u09.html', 'english-g8/units/r02.html', 'english-g8/units/u10.html', 'english-g8/units/r03.html', 'english-g8/anki/index.html', 'english-g8/SOURCES.html', 'english-g9/index.html', 'english-g9/units/u01.html', 'english-g9/units/u02.html', 'english-g9/units/u03.html', 'english-g9/units/u04.html', 'english-g9/units/r01.html', 'english-g9/units/u05.html', 'english-g9/units/u06.html', 'english-g9/units/u07.html', 'english-g9/units/u08.html', 'english-g9/units/r02.html', 'english-g9/units/u08a.html', 'english-g9/units/u08b.html', 'english-g9/units/u08c.html', 'english-g9/units/u08d.html', 'english-g9/units/v01.html', 'english-g9/units/v02.html', 'english-g9/units/v03.html', 'english-g9/units/v04.html', 'english-g9/units/v05.html', 'english-g9/units/v06.html', 'english-g9/units/v07.html', 'english-g9/units/v08.html', 'english-g9/units/v09.html', 'english-g9/units/e01.html', 'english-g9/units/e02.html', 'english-g9/units/e03.html', 'english-g9/units/e04.html', 'english-g9/units/e05.html', 'english-g9/units/r03.html', 'english-g9/units/e06.html', 'english-g9/units/e07.html', 'english-g9/units/e08.html', 'english-g9/units/e09.html', 'english-g9/units/e10.html', 'english-g9/units/m01.html', 'english-g9/units/m02.html', 'english-g9/units/m03.html', 'english-g9/units/m04.html', 'english-g9/units/m05.html', 'english-g9/anki/index.html', 'english-g9/SOURCES.html', 'english-adult/index.html', 'english-adult/units/p00.html', 'english-adult/units/s01.html', 'english-adult/units/s02.html', 'english-adult/units/s03.html', 'english-adult/units/b01.html', 'english-adult/units/b02.html', 'english-adult/units/b03.html', 'english-adult/units/b04.html', 'english-adult/units/b05.html', 'english-adult/units/b06.html', 'english-adult/units/c00.html', 'english-adult/units/a01.html', 'english-adult/units/a01a.html', 'english-adult/units/a01b.html', 'english-adult/units/a01c.html', 'english-adult/units/a01d.html', 'english-adult/units/a01e.html', 'english-adult/units/a01f.html', 'english-adult/units/c01.html', 'english-adult/units/d01.html', 'english-adult/units/w01.html', 'english-adult/units/w02.html', 'english-adult/units/d02.html', 'english-adult/units/w03.html', 'english-adult/units/w04.html', 'english-adult/units/d03.html', 'english-adult/units/w05.html', 'english-adult/units/w06.html', 'english-adult/units/d04.html', 'english-adult/units/w07.html', 'english-adult/units/w08.html', 'english-adult/units/d05.html', 'english-adult/units/w09.html', 'english-adult/units/w10.html', 'english-adult/units/c02.html', 'english-adult/units/e01.html', 'english-adult/units/w11.html', 'english-adult/units/w12.html', 'english-adult/units/e02.html', 'english-adult/units/w13.html', 'english-adult/units/w14.html', 'english-adult/units/e03.html', 'english-adult/units/w15.html', 'english-adult/units/w16.html', 'english-adult/units/e04.html', 'english-adult/units/w17.html', 'english-adult/units/w18.html', 'english-adult/units/e05.html', 'english-adult/units/w19.html', 'english-adult/units/w20.html', 'english-adult/units/e06.html', 'english-adult/units/w21.html', 'english-adult/units/w22.html', 'english-adult/units/c03.html', 'english-adult/units/f01.html', 'english-adult/units/w23.html', 'english-adult/units/w24.html', 'english-adult/units/f02.html', 'english-adult/units/w25.html', 'english-adult/units/w26.html', 'english-adult/units/f03.html', 'english-adult/units/w27.html', 'english-adult/units/w28.html', 'english-adult/units/f04.html', 'english-adult/units/w29.html', 'english-adult/units/w30.html', 'english-adult/units/f05.html', 'english-adult/units/w31.html', 'english-adult/units/w32.html', 'english-adult/units/f06.html', 'english-adult/units/w33.html', 'english-adult/units/w34.html', 'english-adult/units/c04.html', 'english-adult/units/g01.html', 'english-adult/units/w35.html', 'english-adult/units/w36.html', 'english-adult/units/g02.html', 'english-adult/units/w37.html', 'english-adult/units/w38.html', 'english-adult/units/g03.html', 'english-adult/units/w39.html', 'english-adult/units/w40.html', 'english-adult/units/g04.html', 'english-adult/units/w41.html', 'english-adult/units/w42.html', 'english-adult/units/g05.html', 'english-adult/units/w43.html', 'english-adult/units/w44.html', 'english-adult/units/g06.html', 'english-adult/units/w45.html', 'english-adult/units/w46.html', 'english-adult/units/c05.html', 'english-adult/units/t01.html', 'english-adult/units/t02.html', 'english-adult/units/k01.html', 'english-adult/units/k02.html', 'english-adult/units/m01.html', 'english-adult/units/v01.html', 'english-adult/units/v02.html', 'english-adult/units/v03.html', 'english-adult/units/v04.html', 'english-adult/units/v05.html', 'english-adult/units/v06.html', 'english-adult/units/v07.html', 'english-adult/units/v08.html', 'english-adult/units/c06.html', 'english-adult/units/r01.html', 'english-adult/units/r02.html', 'english-adult/anki/index.html', 'english-adult/SOURCES.html'];

for (const route of pages) test(`English static document: ${route}`, async ({ page }) => {
  const active: string[] = [], errors: string[] = [];
  page.on('request', r => { if (['script', 'xhr', 'fetch', 'websocket'].includes(r.resourceType())) active.push(r.url()); });
  page.on('pageerror', e => errors.push(e.message));
  expect((await page.goto(route))?.status()).toBe(200);
  await expect(page.locator('main h1')).toHaveCount(1);
  await expect(page.locator('script,form,input,button,dialog,audio[autoplay]')).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  expect(active).toEqual([]); expect(errors).toEqual([]);
});

test('the English room links every unit in order and pages turn forward through Grade 8', async ({ page, request }) => {
  const catalog = await (await request.get('catalog.json')).json() as { path: string; section: string; lesson: boolean }[];
  const units = catalog.filter(p => p.section === '英語' && p.lesson);
  expect(units).toHaveLength(78);
  expect(units[0].path).toBe('english-g7/units/s00.html');
  expect(units.findIndex(p => p.path.endsWith('r01.html'))).toBe(units.findIndex(p => p.path.endsWith('u11.html')) + 1);
  // The supplementary lesson sits between the units it builds on and the next one.
  expect(units.findIndex(p => p.path.endsWith('u14a.html'))).toBe(units.findIndex(p => p.path.endsWith('u14.html')) + 1);
  expect(units.findIndex(p => p.path.endsWith('u15.html'))).toBe(units.findIndex(p => p.path.endsWith('u14a.html')) + 1);
  expect(units.findIndex(p => p.path.endsWith('u15a.html'))).toBe(units.findIndex(p => p.path.endsWith('u15.html')) + 1);
  expect(units.findIndex(p => p.path.endsWith('u16.html'))).toBe(units.findIndex(p => p.path.endsWith('u15a.html')) + 1);
  expect(units.findIndex(p => p.path.endsWith('u17a.html'))).toBe(units.findIndex(p => p.path.endsWith('u17.html')) + 1);
  expect(units.findIndex(p => p.path.endsWith('r02.html'))).toBe(units.findIndex(p => p.path.endsWith('u17a.html')) + 1);
  // Term 3 preview lessons follow the Term 2 final test.
  expect(units.findIndex(p => p.path.endsWith('u17b.html'))).toBe(units.findIndex(p => p.path.endsWith('r02.html')) + 1);
  // The Grade 7 final test closes the course after the last Term 3 lesson.
  expect(units.findIndex(p => p.path.endsWith('r03.html'))).toBe(units.findIndex(p => p.path.endsWith('u17b.html')) + 1);
  // Grade 8 continues in the same English room: its entry check follows the Grade 7 final test.
  expect(units.findIndex(p => p.path === 'english-g8/units/s00.html')).toBe(units.findIndex(p => p.path.endsWith('r03.html')) + 1);
  expect(units.findIndex(p => p.path === 'english-g8/units/u01.html')).toBe(units.findIndex(p => p.path === 'english-g8/units/s00.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g8/units/u02.html')).toBe(units.findIndex(p => p.path === 'english-g8/units/u01.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g8/units/u03.html')).toBe(units.findIndex(p => p.path === 'english-g8/units/u02.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g8/units/u04.html')).toBe(units.findIndex(p => p.path === 'english-g8/units/u03.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g8/units/r01.html')).toBe(units.findIndex(p => p.path === 'english-g8/units/u04.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g8/units/u05.html')).toBe(units.findIndex(p => p.path === 'english-g8/units/r01.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g8/units/u06.html')).toBe(units.findIndex(p => p.path === 'english-g8/units/u05.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g8/units/u07.html')).toBe(units.findIndex(p => p.path === 'english-g8/units/u06.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g8/units/u08.html')).toBe(units.findIndex(p => p.path === 'english-g8/units/u07.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g8/units/u09.html')).toBe(units.findIndex(p => p.path === 'english-g8/units/u08.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g8/units/r02.html')).toBe(units.findIndex(p => p.path === 'english-g8/units/u09.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g8/units/u10.html')).toBe(units.findIndex(p => p.path === 'english-g8/units/r02.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g8/units/r03.html')).toBe(units.findIndex(p => p.path === 'english-g8/units/u10.html') + 1);
  // Grade 9 follows in the same room: there is no Grade 9 entry check, so the Grade 8 final test turns to 中3 U01.
  expect(units.findIndex(p => p.path === 'english-g9/units/u01.html')).toBe(units.findIndex(p => p.path === 'english-g8/units/r03.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g9/units/u02.html')).toBe(units.findIndex(p => p.path === 'english-g9/units/u01.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g9/units/u03.html')).toBe(units.findIndex(p => p.path === 'english-g9/units/u02.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g9/units/u04.html')).toBe(units.findIndex(p => p.path === 'english-g9/units/u03.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g9/units/r01.html')).toBe(units.findIndex(p => p.path === 'english-g9/units/u04.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g9/units/u05.html')).toBe(units.findIndex(p => p.path === 'english-g9/units/r01.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g9/units/u06.html')).toBe(units.findIndex(p => p.path === 'english-g9/units/u05.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g9/units/u07.html')).toBe(units.findIndex(p => p.path === 'english-g9/units/u06.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g9/units/u08.html')).toBe(units.findIndex(p => p.path === 'english-g9/units/u07.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g9/units/r02.html')).toBe(units.findIndex(p => p.path === 'english-g9/units/u08.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g9/units/u08a.html')).toBe(units.findIndex(p => p.path === 'english-g9/units/r02.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g9/units/u08b.html')).toBe(units.findIndex(p => p.path === 'english-g9/units/u08a.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g9/units/u08c.html')).toBe(units.findIndex(p => p.path === 'english-g9/units/u08b.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g9/units/u08d.html')).toBe(units.findIndex(p => p.path === 'english-g9/units/u08c.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g9/units/v01.html')).toBe(units.findIndex(p => p.path === 'english-g9/units/u08d.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g9/units/v02.html')).toBe(units.findIndex(p => p.path === 'english-g9/units/v01.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g9/units/v03.html')).toBe(units.findIndex(p => p.path === 'english-g9/units/v02.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g9/units/v04.html')).toBe(units.findIndex(p => p.path === 'english-g9/units/v03.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g9/units/v05.html')).toBe(units.findIndex(p => p.path === 'english-g9/units/v04.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g9/units/v06.html')).toBe(units.findIndex(p => p.path === 'english-g9/units/v05.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g9/units/v07.html')).toBe(units.findIndex(p => p.path === 'english-g9/units/v06.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g9/units/v08.html')).toBe(units.findIndex(p => p.path === 'english-g9/units/v07.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g9/units/v09.html')).toBe(units.findIndex(p => p.path === 'english-g9/units/v08.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g9/units/e01.html')).toBe(units.findIndex(p => p.path === 'english-g9/units/v09.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g9/units/e02.html')).toBe(units.findIndex(p => p.path === 'english-g9/units/e01.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g9/units/e03.html')).toBe(units.findIndex(p => p.path === 'english-g9/units/e02.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g9/units/e04.html')).toBe(units.findIndex(p => p.path === 'english-g9/units/e03.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g9/units/e05.html')).toBe(units.findIndex(p => p.path === 'english-g9/units/e04.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g9/units/r03.html')).toBe(units.findIndex(p => p.path === 'english-g9/units/e05.html') + 1);
  // The upper-level reading page (中3 第4部) follows the final test; the mock papers close the school course.
  expect(units.findIndex(p => p.path === 'english-g9/units/e06.html')).toBe(units.findIndex(p => p.path === 'english-g9/units/r03.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g9/units/e07.html')).toBe(units.findIndex(p => p.path === 'english-g9/units/e06.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g9/units/e08.html')).toBe(units.findIndex(p => p.path === 'english-g9/units/e07.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g9/units/e09.html')).toBe(units.findIndex(p => p.path === 'english-g9/units/e08.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g9/units/e10.html')).toBe(units.findIndex(p => p.path === 'english-g9/units/e09.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g9/units/m01.html')).toBe(units.findIndex(p => p.path === 'english-g9/units/e10.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g9/units/m02.html')).toBe(units.findIndex(p => p.path === 'english-g9/units/m01.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g9/units/m03.html')).toBe(units.findIndex(p => p.path === 'english-g9/units/m02.html') + 1);
  expect(units.findIndex(p => p.path === 'english-g9/units/m04.html')).toBe(units.findIndex(p => p.path === 'english-g9/units/m03.html') + 1);
  expect(units.at(-1)!.path).toBe('english-g9/units/m05.html');
  // Every previously published unit URL still resolves.
  for (const id of ['s00', 'u01', 'u02', 'u03', 'u04', 'u05', 'u06', 'u07', 'u08', 'u09', 'u10', 'u11', 'r01', 'u12', 'u13', 'u14', 'u15', 'u16', 'u17', 'r02'])
    expect((await request.get(`english-g7/units/${id}.html`)).status(), id).toBe(200);
  await page.goto('english-g7/index.html');
  for (const p of units) expect(await page.locator(`main a[href$="${p.path}"]`).count(), p.path).toBeGreaterThan(0);
  await page.goto('english-g7/units/u06.html');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/u07\.html$/);
  await page.goto('english-g7/units/r03.html');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g8\/units\/s00\.html$/);
  await expect(page.locator('main h1')).toHaveText('中2 S00　はじめに・中2の入口チェック');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g8\/units\/u01\.html$/);
  await expect(page.locator('main h1')).toHaveText('中2 U01　未来の文　be going to / will');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g8\/units\/u02\.html$/);
  await expect(page.locator('main h1')).toHaveText('中2 U02　接続詞　when / if / that / because');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g8\/units\/u03\.html$/);
  await expect(page.locator('main h1')).toHaveText('中2 U03　to不定詞①（〜すること）と動名詞');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g8\/units\/u04\.html$/);
  await expect(page.locator('main h1')).toHaveText('中2 U04　to不定詞②（〜するために・〜するための・感情の原因）');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g8\/units\/r01\.html$/);
  await expect(page.locator('main h1')).toHaveText('中2 R01　1学期のまとめテスト（50分・100点）');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g8\/units\/u05\.html$/);
  await expect(page.locator('main h1')).toHaveText('中2 U05　助動詞　must / have to / should / may・会話の表現');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g8\/units\/u06\.html$/);
  await expect(page.locator('main h1')).toHaveText('中2 U06　文の形　look ＋ 形容詞・give ＋ 人 ＋ 物・call ＋ A ＋ B');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g8\/units\/u07\.html$/);
  await expect(page.locator('main h1')).toHaveText('中2 U07　It is ～ (for ～) to ～・how to ～');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g8\/units\/u08\.html$/);
  await expect(page.locator('main h1')).toHaveText('中2 U08　比較①　-er / -est・as ～ as');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g8\/units\/u09\.html$/);
  await expect(page.locator('main h1')).toHaveText('中2 U09　比較②　more / most・better / best');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g8\/units\/r02\.html$/);
  await expect(page.locator('main h1')).toHaveText('中2 R02　2学期のまとめテスト（50分・100点）');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g8\/units\/u10\.html$/);
  await expect(page.locator('main h1')).toHaveText('中2 U10　受け身（先取り）　be ＋ 過去分詞・by ～');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g8\/units\/r03\.html$/);
  await expect(page.locator('main h1')).toHaveText('中2 R03　中2総まとめテスト（3学期・50分・100点）');
});

test('pages turn forward from the Grade 8 final test through Grade 9 grammar', async ({ page }) => {
  await page.goto('english-g8/units/r03.html');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g9\/units\/u01\.html$/);
  await expect(page.locator('main h1')).toHaveText('中3 U01　現在完了①　経験　have ＋ 過去分詞・ever / never');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g9\/units\/u02\.html$/);
  await expect(page.locator('main h1')).toHaveText('中3 U02　現在完了②　完了・継続　already / yet / just・for / since・How long');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g9\/units\/u03\.html$/);
  await expect(page.locator('main h1')).toHaveText('中3 U03　人に〜してほしい・〜させる　want / ask / tell ＋ 人 ＋ to ～・let / make / help ＋ 人 ＋ 動詞の原形');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g9\/units\/u04\.html$/);
  await expect(page.locator('main h1')).toHaveText('中3 U04　文の中の疑問文（間接疑問）　I know where ～・tell ＋ 人 ＋ that ～');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g9\/units\/r01\.html$/);
  await expect(page.locator('main h1')).toHaveText('中3 R01　1学期のまとめテスト（50分・100点）');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g9\/units\/u05\.html$/);
  await expect(page.locator('main h1')).toHaveText('中3 U05　名詞を後ろから説明する①　分詞（〜している・〜された）');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g9\/units\/u06\.html$/);
  await expect(page.locator('main h1')).toHaveText('中3 U06　名詞を後ろから説明する②　関係代名詞 who / which / that（主格）');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g9\/units\/u07\.html$/);
  await expect(page.locator('main h1')).toHaveText('中3 U07　名詞を後ろから説明する③　関係代名詞 that / which（目的格）・名詞 ＋ 主語 ＋ 動詞');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g9\/units\/u08\.html$/);
  await expect(page.locator('main h1')).toHaveText('中3 U08　もしも〜なら　仮定法 I wish ～・If I were ～, I would ～.');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g9\/units\/r02\.html$/);
  await expect(page.locator('main h1')).toHaveText('中3 R02　2学期のまとめテスト（50分・100点）');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g9\/units\/u08a\.html$/);
  await expect(page.locator('main h1')).toHaveText('中3 U08A　程度と結果を表す形　too ～ to ・ enough to ・ so ～ that ・ It takes ～');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g9\/units\/u08b\.html$/);
  await expect(page.locator('main h1')).toHaveText('中3 U08B　文をつなぐことば　until / while / before / after / as soon as / though ・ both A and B ・ because of ～');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g9\/units\/u08c\.html$/);
  await expect(page.locator('main h1')).toHaveText("中3 U08C　代名詞と量のことば・確認の疑問文　myself ・ a few / few ・ another / the other ・ ～, isn't it?");
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g9\/units\/u08d\.html$/);
  await expect(page.locator('main h1')).toHaveText("中3 U08D　比べる形の仕上げと書きかえ　one of the ＋ 最上級 ・ as ～ as possible ・ be able to ・ keep ～ clean ・ I don't know if ～");
});

test('pages turn forward from Grade 9 U08D through the vocabulary pages', async ({ page }) => {
  await page.goto('english-g9/units/u08d.html');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g9\/units\/v01\.html$/);
  await expect(page.locator('main h1')).toHaveText('中3 V01　入試の語彙①　気持ちと人がら（40語）');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g9\/units\/v02\.html$/);
  await expect(page.locator('main h1')).toHaveText('中3 V02　入試の語彙②　家と町・旅（40語）');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g9\/units\/v03\.html$/);
  await expect(page.locator('main h1')).toHaveText('中3 V03　入試の語彙③　体・健康・食べ物（40語）');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g9\/units\/v04\.html$/);
  await expect(page.locator('main h1')).toHaveText('中3 V04　入試の語彙④　自然・災害・環境（40語）');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g9\/units\/v05\.html$/);
  await expect(page.locator('main h1')).toHaveText('中3 V05　入試の語彙⑤　社会・仕事・世界（40語）');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g9\/units\/v06\.html$/);
  await expect(page.locator('main h1')).toHaveText('中3 V06　入試の語彙⑥　考える・伝える（40語）');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g9\/units\/v07\.html$/);
  await expect(page.locator('main h1')).toHaveText('中3 V07　入試の語彙⑦　舞台と表現（24語）');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g9\/units\/v08\.html$/);
  await expect(page.locator('main h1')).toHaveText('中3 V08　入試の語彙⑧　調べる・話し合う・解決する（24語）');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g9\/units\/v09\.html$/);
  await expect(page.locator('main h1')).toHaveText('中3 V09　入試の語彙⑨　旅・自然・食べ物（24語）');
});

test('pages turn forward from Grade 9 V09 to the last mock paper', async ({ page }) => {
  await page.goto('english-g9/units/v09.html');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g9\/units\/e01\.html$/);
  await expect(page.locator('main h1')).toHaveText('中3 E01　3年間の文法の総整理①　動詞の形');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g9\/units\/e02\.html$/);
  await expect(page.locator('main h1')).toHaveText('中3 E02　3年間の文法の総整理②　文の形と名詞を説明する形');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g9\/units\/e03\.html$/);
  await expect(page.locator('main h1')).toHaveText('中3 E03　入試のリスニング');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g9\/units\/e04\.html$/);
  await expect(page.locator('main h1')).toHaveText('中3 E04　入試の長文読解');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g9\/units\/e05\.html$/);
  await expect(page.locator('main h1')).toHaveText('中3 E05　入試の英作文');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g9\/units\/r03\.html$/);
  await expect(page.locator('main h1')).toHaveText('中3 R03　入試形式の総合テスト（50分・100点）');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g9\/units\/e06\.html$/);
  await expect(page.locator('main h1')).toHaveText('中3 E06　上位校の長文　説明文・意見文を読む');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g9\/units\/e07\.html$/);
  await expect(page.locator('main h1')).toHaveText('中3 E07　上位校の長文②　文を並べる・2つの空所・言外の意味');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g9\/units\/e08\.html$/);
  await expect(page.locator('main h1')).toHaveText('中3 E08　上位校の英作文　経験や例を使って70〜90語で書く');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g9\/units\/e09\.html$/);
  await expect(page.locator('main h1')).toHaveText('中3 E09　上位校の長文③　長い物語から推測する');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g9\/units\/e10\.html$/);
  await expect(page.locator('main h1')).toHaveText('中3 E10　上位校のリスニング　まとまった話を聞いて要約する');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g9\/units\/m01\.html$/);
  await expect(page.locator('main h1')).toHaveText('中3 M01　上位校レベルの模試①（60分・100点）');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g9\/units\/m02\.html$/);
  await expect(page.locator('main h1')).toHaveText('中3 M02　上位校レベルの模試②（60分・100点）');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g9\/units\/m03\.html$/);
  await expect(page.locator('main h1')).toHaveText('中3 M03　上位校レベルの模試③（60分・100点）');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g9\/units\/m04\.html$/);
  await expect(page.locator('main h1')).toHaveText('中3 M04　上位校レベルの模試④（60分・100点）');
  await page.locator('.page-turn a').last().click();
  await expect(page).toHaveURL(/english-g9\/units\/m05\.html$/);
  await expect(page.locator('main h1')).toHaveText('中3 M05　上位校レベルの模試⑤　設問がすべて英語の型（60分・100点）');
  await page.goto('');
  await expect(page.getByRole('navigation', { name: 'メイン' }).getByRole('link', { name: '英語' })).toBeVisible();
});

for (const [route, min] of [['english-g7/units/u06.html', 5], ['english-g8/units/s00.html', 2], ['english-g8/units/u01.html', 6], ['english-g8/units/u02.html', 6], ['english-g8/units/u03.html', 6], ['english-g8/units/u04.html', 6], ['english-g8/units/r01.html', 7], ['english-g8/units/u05.html', 6], ['english-g8/units/u06.html', 6], ['english-g8/units/u07.html', 6], ['english-g8/units/u08.html', 6], ['english-g8/units/u09.html', 6], ['english-g8/units/r02.html', 7], ['english-g8/units/u10.html', 6], ['english-g8/units/r03.html', 7], ['english-g9/units/u01.html', 6], ['english-g9/units/u02.html', 6], ['english-g9/units/u03.html', 6], ['english-g9/units/u04.html', 6], ['english-g9/units/r01.html', 7], ['english-g9/units/u05.html', 6], ['english-g9/units/u06.html', 6], ['english-g9/units/u07.html', 6], ['english-g9/units/u08.html', 6], ['english-g9/units/r02.html', 7], ['english-g9/units/u08a.html', 5], ['english-g9/units/u08b.html', 5], ['english-g9/units/u08c.html', 5], ['english-g9/units/u08d.html', 5], ['english-g9/units/v01.html', 3], ['english-g9/units/v02.html', 3], ['english-g9/units/v03.html', 3], ['english-g9/units/v04.html', 3], ['english-g9/units/v05.html', 3], ['english-g9/units/v06.html', 3], ['english-g9/units/v07.html', 4], ['english-g9/units/v08.html', 4], ['english-g9/units/v09.html', 4], ['english-g9/units/e01.html', 6], ['english-g9/units/e02.html', 6], ['english-g9/units/e03.html', 6], ['english-g9/units/e04.html', 5], ['english-g9/units/e05.html', 3], ['english-g9/units/r03.html', 4], ['english-g9/units/e09.html', 3], ['english-g9/units/e10.html', 5], ['english-g9/units/e07.html', 3], ['english-g9/units/e08.html', 2], ['english-g9/units/e06.html', 4], ['english-g9/units/m01.html', 4], ['english-g9/units/m02.html', 4], ['english-g9/units/m03.html', 4], ['english-g9/units/m04.html', 4], ['english-g9/units/m05.html', 3], ['english-adult/units/p00.html', 2], ['english-adult/units/s01.html', 5], ['english-adult/units/s02.html', 5], ['english-adult/units/s03.html', 7], ['english-adult/units/a01.html', 5], ['english-adult/units/a01a.html', 3], ['english-adult/units/a01b.html', 3], ['english-adult/units/a01c.html', 5], ['english-adult/units/a01d.html', 5], ['english-adult/units/a01e.html', 5], ['english-adult/units/a01f.html', 5], ['english-adult/units/c01.html', 5], ['english-adult/units/d01.html', 5], ['english-adult/units/w01.html', 4], ['english-adult/units/w02.html', 4], ['english-adult/units/d02.html', 5], ['english-adult/units/w03.html', 4], ['english-adult/units/w04.html', 4], ['english-adult/units/d03.html', 5], ['english-adult/units/w05.html', 4], ['english-adult/units/w06.html', 4], ['english-adult/units/d04.html', 5], ['english-adult/units/w07.html', 4], ['english-adult/units/w08.html', 4], ['english-adult/units/d05.html', 5], ['english-adult/units/w09.html', 4], ['english-adult/units/w10.html', 4], ['english-adult/units/c02.html', 5], ['english-adult/units/e01.html', 6], ['english-adult/units/w11.html', 4], ['english-adult/units/w12.html', 4], ['english-adult/units/e02.html', 6], ['english-adult/units/w13.html', 4], ['english-adult/units/w14.html', 4], ['english-adult/units/e03.html', 6], ['english-adult/units/w15.html', 4], ['english-adult/units/w16.html', 4], ['english-adult/units/e04.html', 6], ['english-adult/units/w17.html', 4], ['english-adult/units/w18.html', 4], ['english-adult/units/e05.html', 6], ['english-adult/units/w19.html', 4], ['english-adult/units/w20.html', 4], ['english-adult/units/e06.html', 6], ['english-adult/units/w21.html', 4], ['english-adult/units/w22.html', 4], ['english-adult/units/c03.html', 5], ['english-adult/units/f01.html', 7], ['english-adult/units/w23.html', 4], ['english-adult/units/w24.html', 4], ['english-adult/units/f02.html', 7], ['english-adult/units/w25.html', 4], ['english-adult/units/w26.html', 4], ['english-adult/units/f03.html', 7], ['english-adult/units/w27.html', 4], ['english-adult/units/w28.html', 4], ['english-adult/units/f04.html', 7], ['english-adult/units/w29.html', 4], ['english-adult/units/w30.html', 4], ['english-adult/units/f05.html', 7], ['english-adult/units/w31.html', 4], ['english-adult/units/w32.html', 4], ['english-adult/units/f06.html', 7], ['english-adult/units/w33.html', 4], ['english-adult/units/w34.html', 4], ['english-adult/units/c04.html', 5], ['english-adult/units/g01.html', 7], ['english-adult/units/w35.html', 4], ['english-adult/units/w36.html', 4], ['english-adult/units/g02.html', 7], ['english-adult/units/w37.html', 4], ['english-adult/units/w38.html', 4], ['english-adult/units/g03.html', 7], ['english-adult/units/w39.html', 4], ['english-adult/units/w40.html', 4], ['english-adult/units/g04.html', 7], ['english-adult/units/w41.html', 4], ['english-adult/units/w42.html', 4], ['english-adult/units/g05.html', 7], ['english-adult/units/w43.html', 4], ['english-adult/units/w44.html', 4], ['english-adult/units/g06.html', 7], ['english-adult/units/w45.html', 4], ['english-adult/units/w46.html', 4], ['english-adult/units/c05.html', 5], ['english-adult/units/t01.html', 8], ['english-adult/units/t02.html', 8], ['english-adult/units/k01.html', 2], ['english-adult/units/k02.html', 2], ['english-adult/units/v01.html', 4], ['english-adult/units/v02.html', 4], ['english-adult/units/v03.html', 4], ['english-adult/units/v04.html', 4], ['english-adult/units/v05.html', 4], ['english-adult/units/v06.html', 4], ['english-adult/units/v07.html', 4], ['english-adult/units/v08.html', 4], ['english-adult/units/r01.html', 4], ['english-adult/units/r02.html', 4]] as const) test(`every audio player loads real audio metadata: ${route}`, async ({ page, request }) => {
  await page.goto(route);
  const players = page.locator('main audio');
  expect(await players.count()).toBeGreaterThanOrEqual(min);
  for (const audio of await players.all()) {
    await expect(audio).toHaveAttribute('controls', '');
    await expect(audio).toHaveAttribute('preload', 'metadata');
    const src = await audio.getAttribute('src');
    const response = await request.get(src!);
    expect(response.ok(), src!).toBe(true);
    expect(response.headers()['content-type']).toContain('audio/mpeg');
    expect((await response.body()).length).toBeGreaterThan(2000);
  }
  // Decoding is engine-dependent; Chromium ships an MP3 decoder, so assert real durations there.
  if (test.info().project.name.includes('chromium')) {
    const durations = await players.evaluateAll(async (els: HTMLAudioElement[]) => Promise.all(els.map(el => new Promise<number>(resolve => {
      if (el.readyState >= 1) return resolve(el.duration);
      el.addEventListener('loadedmetadata', () => resolve(el.duration), { once: true });
      el.addEventListener('error', () => resolve(-1), { once: true });
      el.load();
    }))));
    for (const d of durations) expect(d).toBeGreaterThan(1);
  }
});

test('the adult course is its own room with its own order and page turns', async ({ page, request }) => {
  // One page turn per adult page: it grows with the course, so it gets three times the default budget (CI lesson, 2026-12-14).
  test.slow();
  const catalog = await (await request.get('catalog.json')).json() as { path: string; section: string; lesson: boolean }[];
  const adult = catalog.filter(p => p.section === '大人の英語' && p.lesson).map(p => p.path);
  expect(adult).toEqual(['english-adult/units/p00.html', 'english-adult/units/s01.html', 'english-adult/units/s02.html', 'english-adult/units/s03.html', 'english-adult/units/b01.html', 'english-adult/units/b02.html', 'english-adult/units/b03.html', 'english-adult/units/b04.html', 'english-adult/units/b05.html', 'english-adult/units/b06.html', 'english-adult/units/c00.html', 'english-adult/units/a01.html', 'english-adult/units/a01a.html', 'english-adult/units/a01b.html', 'english-adult/units/a01c.html', 'english-adult/units/a01d.html', 'english-adult/units/a01e.html', 'english-adult/units/a01f.html', 'english-adult/units/c01.html', 'english-adult/units/d01.html', 'english-adult/units/w01.html', 'english-adult/units/w02.html', 'english-adult/units/d02.html', 'english-adult/units/w03.html', 'english-adult/units/w04.html', 'english-adult/units/d03.html', 'english-adult/units/w05.html', 'english-adult/units/w06.html', 'english-adult/units/d04.html', 'english-adult/units/w07.html', 'english-adult/units/w08.html', 'english-adult/units/d05.html', 'english-adult/units/w09.html', 'english-adult/units/w10.html', 'english-adult/units/c02.html', 'english-adult/units/e01.html', 'english-adult/units/w11.html', 'english-adult/units/w12.html', 'english-adult/units/e02.html', 'english-adult/units/w13.html', 'english-adult/units/w14.html', 'english-adult/units/e03.html', 'english-adult/units/w15.html', 'english-adult/units/w16.html', 'english-adult/units/e04.html', 'english-adult/units/w17.html', 'english-adult/units/w18.html', 'english-adult/units/e05.html', 'english-adult/units/w19.html', 'english-adult/units/w20.html', 'english-adult/units/e06.html', 'english-adult/units/w21.html', 'english-adult/units/w22.html', 'english-adult/units/c03.html', 'english-adult/units/f01.html', 'english-adult/units/w23.html', 'english-adult/units/w24.html', 'english-adult/units/f02.html', 'english-adult/units/w25.html', 'english-adult/units/w26.html', 'english-adult/units/f03.html', 'english-adult/units/w27.html', 'english-adult/units/w28.html', 'english-adult/units/f04.html', 'english-adult/units/w29.html', 'english-adult/units/w30.html', 'english-adult/units/f05.html', 'english-adult/units/w31.html', 'english-adult/units/w32.html', 'english-adult/units/f06.html', 'english-adult/units/w33.html', 'english-adult/units/w34.html', 'english-adult/units/c04.html', 'english-adult/units/g01.html', 'english-adult/units/w35.html', 'english-adult/units/w36.html', 'english-adult/units/g02.html', 'english-adult/units/w37.html', 'english-adult/units/w38.html', 'english-adult/units/g03.html', 'english-adult/units/w39.html', 'english-adult/units/w40.html', 'english-adult/units/g04.html', 'english-adult/units/w41.html', 'english-adult/units/w42.html', 'english-adult/units/g05.html', 'english-adult/units/w43.html', 'english-adult/units/w44.html', 'english-adult/units/g06.html', 'english-adult/units/w45.html', 'english-adult/units/w46.html', 'english-adult/units/c05.html', 'english-adult/units/t01.html', 'english-adult/units/t02.html', 'english-adult/units/k01.html', 'english-adult/units/k02.html', 'english-adult/units/m01.html', 'english-adult/units/v01.html', 'english-adult/units/v02.html', 'english-adult/units/v03.html', 'english-adult/units/v04.html', 'english-adult/units/v05.html', 'english-adult/units/v06.html', 'english-adult/units/v07.html', 'english-adult/units/v08.html', 'english-adult/units/c06.html', 'english-adult/units/r01.html', 'english-adult/units/r02.html']);
  // No school lesson turns into the adult course, and no adult lesson turns into the school course.
  await page.goto('english-g8/units/u06.html');
  await expect(page.locator('.page-turn a[href*="english-adult/"]')).toHaveCount(0);
  await expect(page.locator('.sidebar a[href*="english-adult/units/"]')).toHaveCount(0);
  await page.goto('english-adult/index.html');
  await expect(page.locator('main h1')).toHaveText('大人の英語');
  for (const p of adult) expect(await page.locator(`main a[href$="${p}"]`).count(), p).toBeGreaterThan(0);
  await page.goto('english-adult/units/p00.html');
  await expect(page.locator('main h1')).toHaveText('大人 P00　はじめに・10分の入口チェック');
  await expect(page.locator('.sidebar a[href*="english-g"]')).toHaveCount(0);
  // The placement's A0 route now stays in the adult room (S01–S03) instead of pointing at junior-high pages.
  await expect(page.locator('main a[href*="english-g7/"]')).toHaveCount(0);
  await expect(page.locator('main table a[href$="english-adult/units/s01.html"]')).toBeVisible();
  for (const [next, title] of [['s01', '大人 S01　文字の名前と数字'], ['s02', '大人 S02　日本語話者がまちがえやすい英語の音'], ['s03', '大人 S03　つづりの決まりと強弱のリズム'], ['b01', '大人 B01　自分のことを言う（I\'m ~ / Are you ~?）'], ['b02', '大人 B02　すること・持っているものを言う（I have ~ / Do you ~?）'], ['b03', '大人 B03　人や物を紹介する（This is ~ / He\'s ~ / She\'s ~）'], ['b04', '大人 B04　どこに何があるかを言う（a / the / -s・There is ~）'], ['b05', '大人 B05　たずねる（What / Where / When / Who / Why / How）'], ['b06', '大人 B06　できること・お願いを言う（can・Please ~・Could you ~?）'], ['c00', '大人 C00　土台のまとめチェック'], ['a01', '大人 A01　カフェで注文する'], ['a01a', '大人 A01A　カフェでもう一度（ゆっくり・文の型つき）'], ['a01b', '大人 A01B　美術館のチケット売り場'], ['a01c', '大人 A01C　衣料品店でサイズと色を尋ねる'], ['a01d', '大人 A01D　駅で切符を買う'], ['a01e', '大人 A01E　道を尋ねる・道を案内する'], ['a01f', '大人 A01F　職場で予定を伝える'], ['c01', '大人 C01　A1のまとめチェック'], ['d01', '大人 D01　毎日のことを話す（現在形）'], ['w01', '大人 W01　からだと毎日の手入れのことば'], ['w02', '大人 W02　食べ物と台所のことば'], ['d02', '大人 D02　週末のことを話す（過去形）'], ['w03', '大人 W03　服と色と形のことば'], ['w04', '大人 W04　天気と季節と月のことば'], ['d03', '大人 D03　予定を立てて誘う（be going to・will）'], ['w05', '大人 W05　人と人がらと気持ちのことば'], ['w06', '大人 W06　家事と家の中のことば'], ['d04', '大人 D04　電話で予約・連絡をする'], ['w07', '大人 W07　町と乗り物のことば'], ['w08', '大人 W08　動物と自然のことば'], ['d05', '大人 D05　困ったことを伝える'], ['w09', '大人 W09　楽しみとスポーツのことば'], ['w10', '大人 W10　学ぶことと学校のことば'], ['c02', '大人 C02　A1+のまとめチェック'], ['e01', '大人 E01　いま起きていることを伝える（現在進行形）'], ['w11', '大人 W11　職場の基本のことば'], ['w12', '大人 W12　からだの具合と健康のことば'], ['e02', '大人 E02　体調を伝える・病院と薬局で（should）'], ['w13', '大人 W13　買い物とお金のことば'], ['w14', '大人 W14　話すことと考えることのことば'], ['e03', '大人 E03　比べて選ぶ（比較）'], ['w15', '大人 W15　動かすことと変わることのことば'], ['w16', '大人 W16　もののようすを言うことば'], ['e04', '大人 E04　経験を話す・すすめる（現在完了：経験）'], ['w17', '大人 W17　数と量、どのくらい'], ['w18', '大人 W18　旅行のことば'], ['e05', '大人 E05　旅行のトラブル（現在完了 just / already / yet・過去進行形）'], ['w19', '大人 W19　ニュースと社会'], ['w20', '大人 W20　計画と問題'], ['e06', '大人 E06　職場の依頼とメール（have to・must・Would you mind ~ing?・if）'], ['w21', '大人 W21　人を表すことば'], ['w22', '大人 W22　動詞・形容詞からできる名詞'], ['c03', '大人 C03　A2のまとめチェック'], ['f01', '大人 F01　出来事を順序立てて話す（過去完了・when / while / before / after）'], ['w23', '大人 W23　気持ちと反応'], ['w24', '大人 W24　人生の出来事'], ['f02', '大人 F02　好きなこと・始めたいことを話す（動名詞と不定詞・used to）'], ['w25', '大人 W25　文化とメディア'], ['w26', '大人 W26　意見と判断'], ['f03', '大人 F03　意見を言う・ていねいに反対する（I think / I don\'t think・because / so / although）'], ['w27', '大人 W27　原因と結果'], ['w28', '大人 W28　規則とサービス'], ['f04', '大人 F04　お知らせを読んで伝える（受け身・says that・asked us to）'], ['w29', '大人 W29　場所と建物'], ['w30', '大人 W30　賛成と条件'], ['f05', '大人 F05　人や物を説明する（関係詞 who / which / that / where）'], ['w31', '大人 W31　形容詞の形（-ful・-less・-able・un-・in-）'], ['w32', '大人 W32　時と順序'], ['f06', '大人 F06　条件を出して交渉する（if：現実の条件と仮定・Would it be possible to ~?）'], ['w33', '大人 W33　量と変化'], ['w34', '大人 W34　伝える・やりとりする'], ['c04', '大人 C04　B1のまとめチェック'], ['g01', '大人 G01　進み具合を報告する（現在完了進行形・has been / is being ＋過去分詞）'], ['w35', '大人 W35　計画を進める'], ['w36', '大人 W36　品質と苦情'], ['g02', '大人 G02　苦情を伝え、解決を求める（must have / might have / can\'t have ＋過去分詞・should have）'], ['w37', '大人 W37　提案する'], ['w38', '大人 W38　会議'], ['g03', '大人 G03　提案する（I suggest that we ~・so that / in order to・however / whereas / as a result）'], ['w39', '大人 W39　数字と傾向'], ['w40', '大人 W40　感想とレビュー'], ['g04', '大人 G04　話し合いの内容をまとめて伝える（時制を一つ前にする伝え方：said that ~ would / asked if ~ / wanted to know whether）'], ['w41', '大人 W41　社会のしくみ'], ['w42', '大人 W42　お金と契約'], ['g05', '大人 G05　データを説明する（分詞の修飾・, which の補足・増減の言い方）'], ['w43', '大人 W43　ものを作る'], ['w44', '大人 W44　人材と研修'], ['g06', '大人 G06　ふりかえって意見を述べる（if ＋ had ＋過去分詞, would have ~・I wish ~・While it is true that ~）'], ['w45', '大人 W45　科学と環境'], ['w46', '大人 W46　動詞の形（-ize・-en・en-・-ify）'], ['c05', '大人 C05　B2のまとめチェック'], ['t01', '大人 T01　時間を計って解く練習セット1（聞く・読む）'], ['t02', '大人 T02　時間を計って解く練習セット2（聞く・読む）'], ['k01', '大人 K01　話す・書く実技セット1（要約・意見文・説明・質疑）'], ['k02', '大人 K02　話す・書く実技セット2（要約・意見文・説明・質疑）'], ['m01', '大人 M01　自分で作る実技課題（要約・意見文・説明・質疑）'], ['v01', '大人 V01　人を採用する（求人・応募・研修の語彙）'], ['v02', '大人 V02　お金を払う・請求する（経理の語彙）'], ['v03', '大人 V03　注文と配送（物流の語彙）'], ['v04', '大人 V04　宣伝して売る（販売とマーケティングの語彙）'], ['v05', '大人 V05　出張と会議・行事（予定と手配の語彙）'], ['v06', '大人 V06　建物と設備（施設管理の語彙）'], ['v07', '大人 V07　機器とサポート（ITと顧客対応の語彙）'], ['v08', '大人 V08　地域と暮らし（行政・健康・環境の語彙）'], ['c06', '大人 C06　語彙のまとめチェック'], ['r01', '大人 R01　長い文の骨組みをつかむ（主語になる節・Should / Had で始まる条件・have ＋もの＋過去分詞）'], ['r02', '大人 R02　長い主語を読む（名詞のあとの過去分詞・名詞＋主語＋動詞・the decision to ~ / the fact that ~）']]) {
    await page.locator('.page-turn a').last().click();
    await expect(page).toHaveURL(new RegExp(`english-adult/units/${next}\\.html$`));
    await expect(page.locator('main h1')).toHaveText(title);
  }
  await expect(page.locator('.page-turn div', { hasText: '次：' })).toHaveCount(0);
  await page.goto('');
  await expect(page.locator('main a[href$="english-adult/index.html"]')).toHaveCount(1);
});

test('answers, transcripts and translations open without JavaScript', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.goto('english-g7/units/u06.html');
  for (const label of ['解答・解説', 'スクリプトと和訳', '全文の和訳']) {
    const details = page.locator('.prose details').filter({ has: page.locator('summary', { hasText: label }) }).first();
    await details.locator('summary').click();
    await expect(details).toHaveAttribute('open', '');
    await expect(details.locator('ol,table,p').first()).toBeVisible();
  }
  await context.close();
});

test('English answers print without opening them', async ({ page }) => {
  await page.goto('english-g7/units/u06.html');
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('.prose .print-answer').first()).toBeVisible();
  await expect(page.locator('main audio').first()).not.toBeVisible();
  await expect(page.locator('.prose details').first()).not.toHaveAttribute('open');
});

// One test per page: a single test over every page and width outgrew the 45 s budget on CI WebKit.
for (const route of ['english-g7/units/u06.html', 'english-g7/units/u14a.html', 'english-g7/units/u15.html', 'english-g7/units/u15a.html', 'english-g7/units/u17a.html', 'english-g7/units/u17b.html', 'english-g7/units/r03.html', 'english-g7/guide.html', 'english-g7/scope.html', 'english-g8/units/s00.html', 'english-g8/units/u01.html', 'english-g8/units/u02.html', 'english-g8/units/u03.html', 'english-g8/units/u04.html', 'english-g8/units/r01.html', 'english-g8/units/u05.html', 'english-g8/units/u06.html', 'english-g8/units/u07.html', 'english-g8/units/u08.html', 'english-g8/units/u09.html', 'english-g8/units/r02.html', 'english-g8/units/u10.html', 'english-g8/units/r03.html', 'english-g9/units/u01.html', 'english-g9/units/u02.html', 'english-g9/units/u03.html', 'english-g9/units/u04.html', 'english-g9/units/r01.html', 'english-g9/units/u05.html', 'english-g9/units/u06.html', 'english-g9/units/u07.html', 'english-g9/units/u08.html', 'english-g9/units/r02.html', 'english-g9/units/u08a.html', 'english-g9/units/u08b.html', 'english-g9/units/u08c.html', 'english-g9/units/u08d.html', 'english-g9/units/v01.html', 'english-g9/units/v02.html', 'english-g9/units/v03.html', 'english-g9/units/v04.html', 'english-g9/units/v05.html', 'english-g9/units/v06.html', 'english-g9/units/v07.html', 'english-g9/units/v08.html', 'english-g9/units/v09.html', 'english-g9/units/e01.html', 'english-g9/units/e02.html', 'english-g9/units/e03.html', 'english-g9/units/e04.html', 'english-g9/units/e05.html', 'english-g9/units/r03.html', 'english-adult/units/p00.html', 'english-adult/units/s01.html', 'english-adult/units/s02.html', 'english-adult/units/s03.html', 'english-adult/units/b01.html', 'english-adult/units/b02.html', 'english-adult/units/b03.html', 'english-adult/units/b04.html', 'english-adult/units/b05.html', 'english-adult/units/b06.html', 'english-adult/units/c00.html', 'english-adult/units/a01.html', 'english-adult/units/a01a.html', 'english-adult/units/a01b.html', 'english-adult/units/a01c.html', 'english-adult/units/a01d.html', 'english-adult/units/a01e.html', 'english-adult/units/a01f.html', 'english-adult/units/c01.html', 'english-adult/units/d01.html', 'english-adult/units/w01.html', 'english-adult/units/w02.html', 'english-adult/units/d02.html', 'english-adult/units/w03.html', 'english-adult/units/w04.html', 'english-adult/units/d03.html', 'english-adult/units/w05.html', 'english-adult/units/w06.html', 'english-adult/units/d04.html', 'english-adult/units/w07.html', 'english-adult/units/w08.html', 'english-adult/units/d05.html', 'english-adult/units/w09.html', 'english-adult/units/w10.html', 'english-adult/units/c02.html', 'english-adult/units/e01.html', 'english-adult/units/w11.html', 'english-adult/units/w12.html', 'english-adult/units/e02.html', 'english-adult/units/w13.html', 'english-adult/units/w14.html', 'english-adult/units/e03.html', 'english-adult/units/w15.html', 'english-adult/units/w16.html', 'english-adult/units/e04.html', 'english-adult/units/w17.html', 'english-adult/units/w18.html', 'english-adult/units/e05.html', 'english-adult/units/w19.html', 'english-adult/units/w20.html', 'english-adult/units/e06.html', 'english-adult/units/w21.html', 'english-adult/units/w22.html', 'english-adult/units/c03.html', 'english-adult/units/f01.html', 'english-adult/units/w23.html', 'english-adult/units/w24.html', 'english-adult/units/f02.html', 'english-adult/units/w25.html', 'english-adult/units/w26.html', 'english-adult/units/f03.html', 'english-adult/units/w27.html', 'english-adult/units/w28.html', 'english-adult/units/f04.html', 'english-adult/units/w29.html', 'english-adult/units/w30.html', 'english-adult/units/f05.html', 'english-adult/units/w31.html', 'english-adult/units/w32.html', 'english-adult/units/f06.html', 'english-adult/units/w33.html', 'english-adult/units/w34.html', 'english-adult/units/c04.html', 'english-adult/units/g01.html', 'english-adult/units/w35.html', 'english-adult/units/w36.html', 'english-adult/units/g02.html', 'english-adult/units/w37.html', 'english-adult/units/w38.html', 'english-adult/units/g03.html', 'english-adult/units/w39.html', 'english-adult/units/w40.html', 'english-adult/units/g04.html', 'english-adult/units/w41.html', 'english-adult/units/w42.html', 'english-adult/units/g05.html', 'english-adult/units/w43.html', 'english-adult/units/w44.html', 'english-adult/units/g06.html', 'english-adult/units/w45.html', 'english-adult/units/w46.html', 'english-adult/units/c05.html', 'english-adult/units/t01.html', 'english-adult/units/t02.html', 'english-adult/units/k01.html', 'english-adult/units/k02.html', 'english-adult/units/m01.html', 'english-adult/units/v01.html', 'english-adult/units/v02.html', 'english-adult/units/v03.html', 'english-adult/units/v04.html', 'english-adult/units/v05.html', 'english-adult/units/v06.html', 'english-adult/units/v07.html', 'english-adult/units/v08.html', 'english-adult/units/c06.html', 'english-adult/units/r01.html', 'english-adult/units/r02.html']) test(`English page fits narrow screens: ${route}`, async ({ page }) => {
  for (const width of [320, 390, 768]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(route);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${route} ${width}`).toBe(true);
    // Rubric, sample-answer and frame tables stack into cards on phones instead of scrolling sideways.
    // Adult-course tables of two or three columns fit from 390 px; at 320 px a few with long words still scroll.
    if (width < 640) expect(await page.evaluate(() => Array.from(document.querySelectorAll(innerWidth < 390 ? '.table-stack' : '.table-scroll > table')).filter(t => t.parentElement!.scrollWidth > t.parentElement!.clientWidth + 1).length), `${route} ${width} stacked and fitted tables`).toBe(0);
  }
});

test('English downloads resolve to the Anki package and TSV', async ({ page, request }) => {
  await page.goto('downloads.html');
  for (const name of ['english-g7.apkg', 'english-g7.tsv', 'english-g8.apkg', 'english-g8.tsv', 'english-g9.apkg', 'english-g9.tsv', 'english-adult.apkg', 'english-adult.tsv']) {
    const href = await page.locator(`a[download][href$="${name}"]`).getAttribute('href');
    const response = await request.get(href!);
    expect(response.ok(), name).toBe(true);
    expect((await response.body()).length).toBeGreaterThan(1000);
  }
});

for (const route of ['english-g7/index.html', 'english-g7/units/u06.html', 'english-g7/units/u14a.html', 'english-g7/units/u15.html', 'english-g7/units/u15a.html', 'english-g7/units/u17a.html', 'english-g7/units/r02.html', 'english-g7/units/u17b.html', 'english-g7/units/r03.html', 'english-g7/scope.html', 'english-g8/index.html', 'english-g8/units/s00.html', 'english-g8/units/u01.html', 'english-g8/units/u02.html', 'english-g8/units/u03.html', 'english-g8/units/u04.html', 'english-g8/units/r01.html', 'english-g8/units/u05.html', 'english-g8/units/u06.html', 'english-g8/units/u07.html', 'english-g8/units/u08.html', 'english-g8/units/u09.html', 'english-g8/units/r02.html', 'english-g8/units/u10.html', 'english-g8/units/r03.html', 'english-g8/anki/index.html', 'english-g9/index.html', 'english-g9/units/u01.html', 'english-g9/units/u02.html', 'english-g9/units/u03.html', 'english-g9/units/u04.html', 'english-g9/units/r01.html', 'english-g9/units/u05.html', 'english-g9/units/u06.html', 'english-g9/units/u07.html', 'english-g9/units/u08.html', 'english-g9/units/r02.html', 'english-g9/units/u08a.html', 'english-g9/units/u08b.html', 'english-g9/units/u08c.html', 'english-g9/units/u08d.html', 'english-g9/units/v01.html', 'english-g9/units/v02.html', 'english-g9/units/v03.html', 'english-g9/units/v04.html', 'english-g9/units/v05.html', 'english-g9/units/v06.html', 'english-g9/units/v07.html', 'english-g9/units/v08.html', 'english-g9/units/v09.html', 'english-g9/units/e01.html', 'english-g9/units/e02.html', 'english-g9/units/e03.html', 'english-g9/units/e04.html', 'english-g9/units/e05.html', 'english-g9/units/r03.html', 'english-g9/units/e06.html', 'english-g9/units/e07.html', 'english-g9/units/e08.html', 'english-g9/units/e09.html', 'english-g9/units/e10.html', 'english-g9/units/m01.html', 'english-g9/units/m02.html', 'english-g9/units/m03.html', 'english-g9/units/m04.html', 'english-g9/units/m05.html', 'english-g9/anki/index.html', 'english-adult/index.html', 'english-adult/units/p00.html', 'english-adult/units/s01.html', 'english-adult/units/s02.html', 'english-adult/units/s03.html', 'english-adult/units/b01.html', 'english-adult/units/b02.html', 'english-adult/units/b03.html', 'english-adult/units/b04.html', 'english-adult/units/b05.html', 'english-adult/units/b06.html', 'english-adult/units/c00.html', 'english-adult/units/a01.html', 'english-adult/units/a01a.html', 'english-adult/units/a01b.html', 'english-adult/units/a01c.html', 'english-adult/units/a01d.html', 'english-adult/units/a01e.html', 'english-adult/units/a01f.html', 'english-adult/units/c01.html', 'english-adult/units/d01.html', 'english-adult/units/w01.html', 'english-adult/units/w02.html', 'english-adult/units/d02.html', 'english-adult/units/w03.html', 'english-adult/units/w04.html', 'english-adult/units/d03.html', 'english-adult/units/w05.html', 'english-adult/units/w06.html', 'english-adult/units/d04.html', 'english-adult/units/w07.html', 'english-adult/units/w08.html', 'english-adult/units/d05.html', 'english-adult/units/w09.html', 'english-adult/units/w10.html', 'english-adult/units/c02.html', 'english-adult/units/e01.html', 'english-adult/units/w11.html', 'english-adult/units/w12.html', 'english-adult/units/e02.html', 'english-adult/units/w13.html', 'english-adult/units/w14.html', 'english-adult/units/e03.html', 'english-adult/units/w15.html', 'english-adult/units/w16.html', 'english-adult/units/e04.html', 'english-adult/units/w17.html', 'english-adult/units/w18.html', 'english-adult/units/e05.html', 'english-adult/units/w19.html', 'english-adult/units/w20.html', 'english-adult/units/e06.html', 'english-adult/units/w21.html', 'english-adult/units/w22.html', 'english-adult/units/c03.html', 'english-adult/units/f01.html', 'english-adult/units/w23.html', 'english-adult/units/w24.html', 'english-adult/units/f02.html', 'english-adult/units/w25.html', 'english-adult/units/w26.html', 'english-adult/units/f03.html', 'english-adult/units/w27.html', 'english-adult/units/w28.html', 'english-adult/units/f04.html', 'english-adult/units/w29.html', 'english-adult/units/w30.html', 'english-adult/units/f05.html', 'english-adult/units/w31.html', 'english-adult/units/w32.html', 'english-adult/units/f06.html', 'english-adult/units/w33.html', 'english-adult/units/w34.html', 'english-adult/units/c04.html', 'english-adult/units/g01.html', 'english-adult/units/w35.html', 'english-adult/units/w36.html', 'english-adult/units/g02.html', 'english-adult/units/w37.html', 'english-adult/units/w38.html', 'english-adult/units/g03.html', 'english-adult/units/w39.html', 'english-adult/units/w40.html', 'english-adult/units/g04.html', 'english-adult/units/w41.html', 'english-adult/units/w42.html', 'english-adult/units/g05.html', 'english-adult/units/w43.html', 'english-adult/units/w44.html', 'english-adult/units/g06.html', 'english-adult/units/w45.html', 'english-adult/units/w46.html', 'english-adult/units/c05.html', 'english-adult/units/t01.html', 'english-adult/units/t02.html', 'english-adult/units/k01.html', 'english-adult/units/k02.html', 'english-adult/units/m01.html', 'english-adult/units/v01.html', 'english-adult/units/v02.html', 'english-adult/units/v03.html', 'english-adult/units/v04.html', 'english-adult/units/v05.html', 'english-adult/units/v06.html', 'english-adult/units/v07.html', 'english-adult/units/v08.html', 'english-adult/units/c06.html', 'english-adult/units/r01.html', 'english-adult/units/r02.html']) test(`accessibility: ${route}`, async ({ page }) => {
  await page.goto(route);
  const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(result.violations).toEqual([]);
});

test('the Grade 8 entry check is a closed self-check that routes every item to a Grade 7 unit', async ({ page }) => {
  await page.goto('english-g8/units/s00.html');
  // Answers, transcripts and translations stay closed until the learner opens them after the 25 minutes.
  expect(await page.locator('.prose details[open]').count()).toBe(0);
  const answers = page.locator('.prose details summary', { hasText: '解答・解説' });
  expect(await answers.count()).toBeGreaterThanOrEqual(9);
  // The routing table has one row per check item, each naming Grade 7 units that exist in the course.
  const table = page.locator('.prose table').filter({ has: page.locator('th', { hasText: '中1で復習する単元' }) });
  const units = await table.locator('tbody tr td:nth-child(3)').allTextContents();
  expect(units).toHaveLength(25);
  for (const cell of units) for (const id of cell.split('・')) expect(['U06', 'U07', 'U09', 'U13', 'U14', 'U15', 'U15A', 'U16', 'U17', 'U17A', 'U17B']).toContain(id.trim());
  // When every item is right, the page sends the learner to the first Grade 8 unit.
  await expect(page.locator('.prose a[href$="english-g8/units/u01.html"]')).toHaveCount(1);
});

test('the Grade 9 deck is a separate download that names its own deck', async ({ page }) => {
  await page.goto('downloads.html');
  await expect(page.locator('h2', { hasText: '英語（中3）' })).toHaveCount(1);
  await expect(page.locator('main p', { hasText: '英語 中3' })).toHaveCount(1);
  await page.goto('english-g9/anki/index.html');
  await expect(page.locator('main')).toContainText('g9-u01-001');
});

test('the Grade 8 deck is a separate download that names its own deck', async ({ page }) => {
  await page.goto('downloads.html');
  const section = page.locator('h2', { hasText: '英語（中2）' });
  await expect(section).toHaveCount(1);
  await expect(page.locator('main p', { hasText: '英語 中2' })).toHaveCount(1);
  await page.goto('english-g8/anki/index.html');
  await expect(page.locator('main')).toContainText('g8-u01-001');
  await page.goto('english-g8/units/u01.html');
  // Answers and transcripts start closed; the unit ends with its own Anki subdeck.
  expect(await page.locator('.prose details[open]').count()).toBe(0);
  await expect(page.locator('.prose')).toContainText('サブデッキ「U01」');
  // U01 sends the learner on to U02, which appends its own subdeck to the same deck.
  await expect(page.locator('.prose a[href$="english-g8/units/u02.html"]')).toHaveCount(1);
  await page.goto('english-g8/units/u02.html');
  expect(await page.locator('.prose details[open]').count()).toBe(0);
  await expect(page.locator('.prose')).toContainText('サブデッキ「U02」');
  // The first Grade 8 data reading: the survey table sits above the passage.
  await expect(page.locator('.prose table th', { hasText: 'What do you do when it rains on Sunday?' })).toHaveCount(1);
  // U02 sends the learner on to U03, which appends its own subdeck; U03 holds the first story reading and opinion writing.
  await expect(page.locator('.prose a[href$="english-g8/units/u03.html"]')).toHaveCount(1);
  await page.goto('english-g8/units/u03.html');
  expect(await page.locator('.prose details[open]').count()).toBe(0);
  await expect(page.locator('.prose')).toContainText('サブデッキ「U03」');
  await expect(page.locator('.prose')).toContainText('モデル解答（反対）');
  // U03 sends the learner on to U04, which appends its own subdeck; U04 holds a notice table above the e-mail reading and the e-mail reply task.
  await expect(page.locator('.prose a[href$="english-g8/units/u04.html"]')).toHaveCount(1);
  await page.goto('english-g8/units/u04.html');
  expect(await page.locator('.prose details[open]').count()).toBe(0);
  await expect(page.locator('.prose')).toContainText('サブデッキ「U04」');
  await expect(page.locator('.prose table th', { hasText: 'Bring' })).toHaveCount(1);
  await expect(page.locator('.prose')).toContainText('モデル解答（2）');
  // U04 sends the learner on to the Term 1 test R01, which appends its own subdeck and holds a survey table above the presentation.
  await expect(page.locator('.prose a[href$="english-g8/units/r01.html"]')).toHaveCount(1);
  await page.goto('english-g8/units/r01.html');
  expect(await page.locator('.prose details[open]').count()).toBe(0);
  await expect(page.locator('.prose')).toContainText('サブデッキ「R01」');
  await expect(page.locator('.prose')).toContainText('誤答分析表');
  await expect(page.locator('.prose table th', { hasText: 'What do you want to do during summer vacation?' })).toHaveCount(1);
  // R01 sends the learner on to U05, the first Term 2 unit, which appends its own subdeck and holds a rules table above the report.
  await expect(page.locator('.prose a[href$="english-g8/units/u05.html"]')).toHaveCount(2);
  await page.goto('english-g8/units/u05.html');
  expect(await page.locator('.prose details[open]').count()).toBe(0);
  await expect(page.locator('.prose')).toContainText('サブデッキ「U05」');
  await expect(page.locator('.prose table th', { hasText: 'Rule' })).toHaveCount(1);
  await expect(page.locator('.prose')).toContainText('モデル解答（2）');
  // U05 sends the learner on to U06, which appends its own subdeck and holds a survey table above the speech.
  await expect(page.locator('.prose a[href$="english-g8/units/u06.html"]')).toHaveCount(1);
  await page.goto('english-g8/units/u06.html');
  expect(await page.locator('.prose details[open]').count()).toBe(0);
  await expect(page.locator('.prose')).toContainText('サブデッキ「U06」');
  await expect(page.locator('.prose table th', { hasText: 'Students' })).toHaveCount(1);
  await expect(page.locator('.prose')).toContainText('モデル解答（2）');
  // U06 sends the learner on to U07, which appends its own subdeck and holds a survey table above the letter and answer.
  await expect(page.locator('.prose a[href$="english-g8/units/u07.html"]')).toHaveCount(1);
  await page.goto('english-g8/units/u07.html');
  expect(await page.locator('.prose details[open]').count()).toBe(0);
  await expect(page.locator('.prose')).toContainText('サブデッキ「U07」');
  await expect(page.locator('.prose table th', { hasText: 'Students' })).toHaveCount(1);
  await expect(page.locator('.prose')).toContainText('モデル解答（2）');
  // U07 sends the learner on to U08, which appends its own subdeck and holds a time-and-price table above the blog.
  await expect(page.locator('.prose a[href$="english-g8/units/u08.html"]')).toHaveCount(1);
  await page.goto('english-g8/units/u08.html');
  expect(await page.locator('.prose details[open]').count()).toBe(0);
  await expect(page.locator('.prose')).toContainText('サブデッキ「U08」');
  await expect(page.locator('.prose table th', { hasText: 'Price (one way)' })).toHaveCount(1);
  await expect(page.locator('.prose')).toContainText('モデル解答（2）');
  // U08 sends the learner on to U09, which appends its own subdeck and holds a survey graph above Lisa's report.
  await expect(page.locator('.prose a[href$="english-g8/units/u09.html"]')).toHaveCount(2);
  await page.goto('english-g8/units/u09.html');
  expect(await page.locator('.prose details[open]').count()).toBe(0);
  await expect(page.locator('.prose')).toContainText('サブデッキ「U09」');
  await expect(page.locator('.prose table th', { hasText: 'Graph' })).toHaveCount(1);
  await expect(page.locator('.prose')).toContainText('モデル解答（2）');
  // U09 sends the learner on to the Term 2 test R02, which appends its own subdeck and holds a class table above Mika's e-mail.
  await expect(page.locator('.prose a[href$="english-g8/units/r02.html"]')).toHaveCount(1);
  await page.goto('english-g8/units/r02.html');
  expect(await page.locator('.prose details[open]').count()).toBe(0);
  await expect(page.locator('.prose')).toContainText('サブデッキ「R02」');
  await expect(page.locator('.prose')).toContainText('誤答分析表');
  await expect(page.locator('.prose table th', { hasText: 'Price (one month)' })).toHaveCount(1);
  // R02 sends the learner on to the Term 3 unit U10, which appends its own subdeck and holds a museum table above Ken's report.
  await expect(page.locator('.prose a[href$="english-g8/units/u10.html"]')).toHaveCount(2);
  await page.goto('english-g8/units/u10.html');
  expect(await page.locator('.prose details[open]').count()).toBe(0);
  await expect(page.locator('.prose')).toContainText('サブデッキ「U10」');
  await expect(page.locator('.prose table th', { hasText: 'Used by' })).toHaveCount(1);
  await expect(page.locator('.prose')).toContainText('モデル解答（2）');
  // U10 sends the learner on to the Grade 8 final test R03, which appends its own subdeck and holds a volunteer-work table above Daniel's e-mail.
  await expect(page.locator('.prose a[href$="english-g8/units/r03.html"]')).toHaveCount(1);
  await page.goto('english-g8/units/r03.html');
  expect(await page.locator('.prose details[open]').count()).toBe(0);
  await expect(page.locator('.prose')).toContainText('サブデッキ「R03」');
  await expect(page.locator('.prose')).toContainText('誤答分析表');
  await expect(page.locator('.prose table th', { hasText: 'Work' })).toHaveCount(1);
  // R03 sends the learner on to Grade 9: 中3 U01 opens the 英語 中3 deck and holds a class survey table above Ken's report.
  await expect(page.locator('.prose a[href$="english-g9/units/u01.html"]')).toHaveCount(1);
  await page.goto('english-g9/units/u01.html');
  expect(await page.locator('.prose details[open]').count()).toBe(0);
  await expect(page.locator('.prose')).toContainText('サブデッキ「U01」');
  await expect(page.locator('.prose table th', { hasText: 'Question' })).toHaveCount(1);
  await expect(page.locator('.prose')).toContainText('モデル解答（2）');
  await expect(page.locator('.prose a[href$="english-g8/units/r03.html"]')).toHaveCount(1);
  // U01 sends the learner on to U02, which appends its own subdeck and holds Ms. Green's timeline above her talk.
  await expect(page.locator('.prose a[href$="english-g9/units/u02.html"]')).toHaveCount(1);
  await page.goto('english-g9/units/u02.html');
  expect(await page.locator('.prose details[open]').count()).toBe(0);
  await expect(page.locator('.prose')).toContainText('サブデッキ「U02」');
  await expect(page.locator('.prose table th', { hasText: 'When' })).toHaveCount(1);
  await expect(page.locator('.prose')).toContainText('モデル解答（2）');
  // U02 sends the learner on to U03, which appends its own subdeck and holds Yuki's essay and the children's center notice.
  await expect(page.locator('.prose a[href$="english-g9/units/u03.html"]')).toHaveCount(1);
  await page.goto('english-g9/units/u03.html');
  expect(await page.locator('.prose details[open]').count()).toBe(0);
  await expect(page.locator('.prose')).toContainText('サブデッキ「U03」');
  await expect(page.locator('.prose')).toContainText('My Piano Teacher');
  await expect(page.locator('.prose')).toContainText('モデル解答（2）');
  // U03 sends the learner on to U04, which appends its own subdeck and holds Mika's essay and the zoo notice.
  await expect(page.locator('.prose a[href$="english-g9/units/u04.html"]')).toHaveCount(1);
  await page.goto('english-g9/units/u04.html');
  expect(await page.locator('.prose details[open]').count()).toBe(0);
  await expect(page.locator('.prose')).toContainText('サブデッキ「U04」');
  await expect(page.locator('.prose')).toContainText('The Card with No Name');
  await expect(page.locator('.prose')).toContainText('モデル解答（2）');
  // U04 sends the learner on to the Term 1 test R01, which appends its own subdeck and holds a survey table above the presentation.
  await expect(page.locator('.prose a[href$="english-g9/units/r01.html"]')).toHaveCount(1);
  await page.goto('english-g9/units/r01.html');
  expect(await page.locator('.prose details[open]').count()).toBe(0);
  await expect(page.locator('.prose')).toContainText('サブデッキ「R01」');
  await expect(page.locator('.prose')).toContainText('誤答分析表');
  await expect(page.locator('.prose table th', { hasText: 'Have you ever been to' })).toHaveCount(1);
  // U05 opens Term 2: participles after a noun, its own subdeck and Mika's essay.
  await page.goto('english-g9/units/u05.html');
  expect(await page.locator('.prose details[open]').count()).toBe(0);
  await expect(page.locator('.prose')).toContainText('サブデッキ「U05」');
  await expect(page.locator('.prose')).toContainText('A Song Known to Everyone');
  // U06: relative pronouns as subject, its own subdeck and Ken's speech.
  await page.goto('english-g9/units/u06.html');
  expect(await page.locator('.prose details[open]').count()).toBe(0);
  await expect(page.locator('.prose')).toContainText('サブデッキ「U06」');
  await expect(page.locator('.prose')).toContainText('My Neighbor, the Vegetable Teacher');
  // U07: object relatives and the contact clause, its own subdeck and Tom's essay.
  await page.goto('english-g9/units/u07.html');
  expect(await page.locator('.prose details[open]').count()).toBe(0);
  await expect(page.locator('.prose')).toContainText('サブデッキ「U07」');
  await expect(page.locator('.prose')).toContainText('The Bento I Made for My Mother');
  // U08: I wish / If I were ~, I would ~, its own subdeck and Ken's speech.
  await page.goto('english-g9/units/u08.html');
  expect(await page.locator('.prose details[open]').count()).toBe(0);
  await expect(page.locator('.prose')).toContainText('サブデッキ「U08」');
  await expect(page.locator('.prose')).toContainText('If I Were the Mayor of Midori City');
  // U08 sends the learner on to the Term 2 test R02, which appends its own subdeck and holds a survey table above the report.
  await expect(page.locator('.prose a[href$="english-g9/units/r02.html"]')).toHaveCount(1);
  await page.goto('english-g9/units/r02.html');
  expect(await page.locator('.prose details[open]').count()).toBe(0);
  await expect(page.locator('.prose')).toContainText('サブデッキ「R02」');
  await expect(page.locator('.prose')).toContainText('誤答分析表');
  await expect(page.locator('.prose table th', { hasText: 'Country' })).toHaveCount(1);
  // R02 sends the learner on to U08A-U08D (exam grammar not in U01-U08) and then E01: a verb-form map and its own subdeck.
  await expect(page.locator('.prose a[href$="english-g9/units/u08a.html"]')).toHaveCount(1);
  await expect(page.locator('.prose a[href$="english-g9/units/e01.html"]')).toHaveCount(1);
  await page.goto('english-g9/units/e01.html');
  expect(await page.locator('.prose details[open]').count()).toBe(0);
  await expect(page.locator('.prose')).toContainText('サブデッキ「E01」');
  await expect(page.locator('.prose')).toContainText('動詞の形マップ');
  await expect(page.locator('.prose')).toContainText('My Two Years in the Art Club');
  // E01 sends the learner on to E02: the sentence-form map, the reading and its own subdeck.
  await expect(page.locator('.prose a[href$="english-g9/units/e02.html"]')).toHaveCount(1);
  await page.goto('english-g9/units/e02.html');
  expect(await page.locator('.prose details[open]').count()).toBe(0);
  await expect(page.locator('.prose')).toContainText('サブデッキ「E02」');
  await expect(page.locator('.prose')).toContainText('文の形マップ');
  await expect(page.locator('.prose')).toContainText('Our Thank-You Album');
  // E02 sends the learner on to E03, the listening page: the question-type map and its own subdeck.
  await expect(page.locator('.prose a[href$="english-g9/units/e03.html"]')).toHaveCount(1);
  await page.goto('english-g9/units/e03.html');
  expect(await page.locator('.prose details[open]').count()).toBe(0);
  await expect(page.locator('.prose')).toContainText('サブデッキ「E03」');
  await expect(page.locator('.prose')).toContainText('問題の型マップ');
  // E03 sends the learner on to E04, the reading page: three readings and its own subdeck.
  await expect(page.locator('.prose a[href$="english-g9/units/e04.html"]')).toHaveCount(1);
  await page.goto('english-g9/units/e04.html');
  expect(await page.locator('.prose details[open]').count()).toBe(0);
  await expect(page.locator('.prose')).toContainText('サブデッキ「E04」');
  await expect(page.locator('.prose')).toContainText('読解 E04-R3');
  // E04 sends the learner on to E05, the writing page: the shared rubric and its own subdeck.
  await expect(page.locator('.prose a[href$="english-g9/units/e05.html"]')).toHaveCount(1);
  await page.goto('english-g9/units/e05.html');
  expect(await page.locator('.prose details[open]').count()).toBe(0);
  await expect(page.locator('.prose')).toContainText('サブデッキ「E05」');
  await expect(page.locator('.prose')).toContainText('問題の型マップ');
  // E05 sends the learner on to R03, the last Grade 9 test: answers closed, its own subdeck, the error-analysis table.
  await expect(page.locator('.prose a[href$="english-g9/units/r03.html"]')).toHaveCount(1);
  await page.goto('english-g9/units/r03.html');
  expect(await page.locator('.prose details[open]').count()).toBe(0);
  await expect(page.locator('.prose')).toContainText('サブデッキ「R03」');
  await expect(page.locator('.prose')).toContainText('誤答分析表');
});
