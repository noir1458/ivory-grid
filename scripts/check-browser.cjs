// Run separately from the dependency-free unit tests with Playwright and Chromium.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');
const { name, version } = require('../package.json');
const base = path.join(__dirname, '..', 'examples', name);
const previews = path.join(__dirname, '..', 'previews', name, 'v' + version);
const docs = 'documents';
const initial = 'light';
const other = initial === 'light' ? 'dark' : 'light';
const widths = [320, 390, 700, 768, 960, 1024, 1440];

async function check(browser) {
  const page = await browser.newPage({ permissions: ['clipboard-read', 'clipboard-write'] });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('requestfailed', request => errors.push(request.url()));
  page.setDefaultTimeout(4000);
  const open = file => page.goto(pathToFileURL(path.join(base, file + '.html')).href);
  const size = width => page.setViewportSize({ width, height: 900 });
  const at = selector => page.locator(selector);
  const shot = async (label, fullPage = true) => {
    if (!process.argv.includes('--capture')) return;
    fs.mkdirSync(previews, { recursive: true });
    await page.screenshot({ path: path.join(previews, label + '.jpg'), fullPage, quality: 90 });
  };
  const pages = fs.readdirSync(base).filter(f => f.endsWith('.html'));
  for (const width of widths) {
    await size(width);
    for (const filename of pages) {
      const file = path.basename(filename, '.html');
      await open(file);
      const span = await page.evaluate(() => document.documentElement.scrollWidth);
      if (span > width) errors.push(filename + ' at ' + width + 'px → ' + span + 'px');
      if (file.startsWith('article')) assert.equal(await at('.prose').evaluate(el => getComputedStyle(el).fontSize), '18px');
      if (file === 'carousel') assert.equal(await at('figure img').evaluateAll(images => images.filter(img => img.naturalWidth).length), 3);
      if (width !== 1440 && width !== 390) continue;
      if (file === 'index' && width === 1440) await shot('first-look', false);
      if (file.startsWith('article-')) continue;
      const id = file === docs ? 'documents' : file === 'index' ? 'overview' : file;
      await shot(id + (width === 390 ? '-mobile' : '-desktop'));
    }
  }
  console.log(name, pages.length, 'pages ×', widths.length, 'widths', errors);
  assert.deepEqual(errors, []);
  await open(docs);
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => getComputedStyle(document.activeElement).outlineStyle), 'solid');
  await at('[data-theme-toggle]').click();
  await page.reload();
  assert.equal(await at('html').getAttribute('data-theme'), other);
  await shot('documents-' + other);
  await at('[data-theme-toggle]').click();
  await size(390);
  await at('[data-filter]').nth(1).click();
  assert.equal(await at('[data-post]:visible').count(), 1);
  await at('[data-search]').fill('일치하지 않는 검색');
  assert.equal(await at('[data-post]:visible').count(), 0);
  await at('[data-reset-search]').click();
  assert.equal(await at('[data-post]:visible').count(), 3);
  await at('[data-post] h2 a').first().click();
  await page.waitForURL('**/article.html');

  await open('components');
  const input = at('[name=displayName]');
  await at('[data-demo-form] [type=submit]').click();
  assert.equal(await input.getAttribute('aria-invalid'), 'true');
  assert(await input.evaluate(el => document.activeElement === el));
  await input.fill('긴 한글 제목과 영문을 함께 사용하는 컴포넌트 Design 012345');
  await at('[name=category]').selectOption('layout');
  await at('[name=visibility][value=local]').check();
  await at('[name=notice]').uncheck();
  await at('[data-demo-form] [type=submit]').click();
  await page.reload();
  assert.match(await at('[data-preview-name]').textContent(), /한글/);
  assert.match(await at('[data-preview-detail]').textContent(), /현재 화면/);
  assert(await at('[data-preview-tag]').isHidden());
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await at('[type=reset]').click();
  await page.waitForFunction(() => !document.querySelector('[data-preview-tag]').hidden);
  await size(1440);
  await checkStarters({ page, open, size, at });
  await open('index');
  await checkDesign({ page, open, size, shot, at });
  assert.deepEqual(errors, []);
  console.log(name, 'OK');
}

(async () => {
  const browser = await chromium.launch();
  try { await check(browser); } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });

async function checkDesign({ page, open, shot, at }) {
  await at('[data-grid-toggle]').click();
  await page.reload();
  assert.equal(await at('html').getAttribute('data-grid'), 'on');
  const image = await at('.cover figure').boundingBox();
  const guide = await at('.grid-guides i').nth(6).boundingBox();
  assert(Math.abs(image.x + image.width - guide.x - guide.width) < 1);
  await shot('grid-guides', false);
  await at('[data-grid-toggle]').click();
  await at('.specimens summary').click();
  await at('[data-token]').first().click();
  await page.waitForFunction(() => document.querySelector('[data-palette-status]').textContent.includes('완료'));
  await at('.read').click();
  await page.waitForURL('**/article.html');
  await at('[data-size]').click();
  await at('.article-next a').click();
  await page.waitForURL('**/article-type.html');
  assert.equal(await at('.prose').evaluate(el => getComputedStyle(el).fontSize), '22px');
  await shot('reading-large', false);

  await open('components');
  const toggle = at('[data-size]');
  const marker = toggle.locator('[aria-hidden=true]');
  const fill = () => toggle.evaluate(el => getComputedStyle(el).backgroundColor);
  assert.equal(await toggle.getAttribute('aria-pressed'), 'true');
  assert(await marker.isVisible());
  const pressed = await fill();
  await toggle.click();
  assert.equal(await toggle.getAttribute('aria-pressed'), 'false');
  assert(await marker.isHidden());
  await page.reload();
  assert.notEqual(await fill(), pressed);
  assert.equal(await at('.prose').evaluate(el => getComputedStyle(el).fontSize), '18px');
  await toggle.click();
  await page.reload();
  assert.equal(await fill(), pressed);
  assert(await marker.isVisible());
  assert.equal(await at('.prose').evaluate(el => getComputedStyle(el).fontSize), '22px');
  await open(docs);
  await at('[data-search]').fill('font');
  assert.equal(await at('[data-post]:visible').count(), 1);
}

async function checkStarters({ page, open, size, at }) {
  await size(390);
  await open('journal');
  const input = at('search input');
  await input.fill('일치하지 않는 검색');
  assert.equal(await at('.s-entry:visible').count(), 0);
  await at('[data-reset]').click();
  assert(await input.evaluate(el => el === document.activeElement));
  assert.equal(await at('.s-entry:visible').count(), 3);
  const target = at('.s-entry h2 a').last();
  const title = await target.textContent();
  await input.fill(title);
  assert.equal(await at('.s-entry:visible').count(), 1);
  await target.click();
  await page.waitForURL('**/post-*.html');
  assert.equal(await at('h1').textContent(), title);
  await at('[data-size]').click();
  await at('[data-mode]').click();
  const previousURL = page.url();
  await at('.s-more a').last().click();
  await page.waitForURL(url => url.href !== previousURL);
  await page.waitForFunction(() => document.querySelector('[data-size]')?.getAttribute('aria-pressed') === 'true');
  assert.equal(await at('.s-section p').first().evaluate(el => getComputedStyle(el).fontSize), '22px');
  assert.equal(await at('html').getAttribute('data-theme'), other);
  await at('[data-size]').click();
  await at('[data-mode]').click();
  await open('landing');
  await size(320);
  await page.keyboard.press('Tab');
  assert(await at('.s-skip').evaluate(el => document.activeElement === el));
  assert(await at('.i-proof img').evaluate(img => img.naturalWidth > 0));
  const [download] = await Promise.all([page.waitForEvent('download'), at('.s-pitch a').click()]);
  assert.equal(download.suggestedFilename(), 'cover.svg');
  assert.deepEqual(fs.readFileSync(await download.path()), fs.readFileSync(path.join(base, 'assets/cover.svg')));
  await size(1440);
}
