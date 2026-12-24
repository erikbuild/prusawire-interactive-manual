// ABOUTME: Tests the page left at the manual's first address: in headless Chrome it forwards to the manual's
// ABOUTME: own address and keeps the step, and it names no address but the one the built page names.

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {serve, launch} = require('./support/browser.cjs');

const root = path.join(__dirname, '..');
const MOVED = path.join(root, 'src/moved.html');
// The address the built page names as its own.
const ADDRESS = fs.readFileSync(path.join(root, 'tools/build-page.cjs'), 'utf8').match(/^const CANONICAL = '([^']+)';$/m)[1];

test('the page at the first address names the manual\'s own address, and no other', () => {
  const named = fs.readFileSync(MOVED, 'utf8').match(/https?:\/\/[^\s"'<]+/g);

  // The link for search engines, the script, the refresh for a browser without scripts, and the link to click.
  assert.deepEqual(named, [ADDRESS, ADDRESS, ADDRESS, ADDRESS]);
});

test('the page at the first address forwards to the manual and keeps the step', async t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'moved-page-'));
  const site = await serve(dir);
  const browser = await launch();
  t.after(async () => { await browser.close(); await site.close(); fs.rmSync(dir, {recursive: true, force: true}); });
  // The page is served with a stand-in on this machine for the manual's address.
  fs.mkdirSync(path.join(dir, 'first'));
  fs.mkdirSync(path.join(dir, 'manual'));
  fs.writeFileSync(path.join(dir, 'first/index.html'), fs.readFileSync(MOVED, 'utf8').replaceAll(ADDRESS, `${site.url}manual/`));
  fs.writeFileSync(path.join(dir, 'manual/index.html'), '<!doctype html><title>the manual</title><link rel="icon" href="data:,">\n');

  const page = await browser.open(`${site.url}first/#feet-tnuts`);
  await page.waitFor(`document.title === 'the manual'`, 10000);

  assert.equal(await page.evaluate('location.href'), `${site.url}manual/#feet-tnuts`);
  assert.deepEqual(page.errors, []);
  await page.close();
});
