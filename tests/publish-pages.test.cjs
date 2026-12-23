// ABOUTME: Tests the publish of dist/ to the gh-pages branch, against a scratch repository whose origin is a
// ABOUTME: bare repository on disk: what the branch holds, that it stays one commit, and when the publish refuses.

const test = require('node:test');
const assert = require('node:assert/strict');
const {execFileSync, spawnSync} = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const PUBLISH = path.join(__dirname, '..', 'scripts/publish-pages.sh');

// A git that reads none of the machine's configuration, so identity, signing and hooks are the same everywhere.
const HERMETIC_ENV = {
  ...process.env,
  GIT_CONFIG_GLOBAL: '/dev/null',
  GIT_CONFIG_NOSYSTEM: '1',
  GIT_AUTHOR_NAME: 'test',
  GIT_AUTHOR_EMAIL: 'test@example.com',
  GIT_COMMITTER_NAME: 'test',
  GIT_COMMITTER_EMAIL: 'test@example.com'
};

const git = (args, cwd) => execFileSync('git', args, {cwd, env: HERMETIC_ENV, encoding: 'utf8'}).trim();

// Runs the publish in a directory and returns its exit status and everything it printed.
function publish(cwd) {
  const result = spawnSync('bash', [PUBLISH], {cwd, env: HERMETIC_ENV, encoding: 'utf8'});
  return {status: result.status, out: result.stdout + result.stderr};
}

// Writes files under a directory, creating the folders they need.
function write(dir, files) {
  for (const [name, content] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(dir, name)), {recursive: true});
    fs.writeFileSync(path.join(dir, name), content);
  }
}

// A repository with one commit on main that ignores dist/, as this one does, and a bare repository as its
// origin. Both are removed when the test ends.
function repositoryWithOrigin(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'publish-pages-'));
  t.after(() => fs.rmSync(dir, {recursive: true, force: true, maxRetries: 3}));
  const origin = path.join(dir, 'origin.git');
  const work = path.join(dir, 'work');
  git(['init', '--quiet', '--bare', origin], dir);
  git(['init', '--quiet', '--initial-branch=main', work], dir);
  write(work, {'.gitignore': 'dist/\n', 'README.md': 'the manual\n'});
  git(['add', '--all'], work);
  git(['commit', '--quiet', '-m', 'docs: start'], work);
  git(['remote', 'add', 'origin', origin], work);
  git(['push', '--quiet', 'origin', 'main'], work);
  return {origin, work};
}

const SITE = {'dist/index.html': '<!doctype html><title>manual</title>\n', 'dist/model-0123456789.bin': 'model\n'};

// The files a branch of the origin holds, sorted.
const filesOn = (origin, branch) => git(['ls-tree', '-r', '--name-only', branch], origin).split('\n').sort();
// The number of commits a branch of the origin holds.
const commitsOn = (origin, branch) => Number(git(['rev-list', '--count', branch], origin));

test('the publish puts dist/ on gh-pages as a single commit with Jekyll turned off', t => {
  const {origin, work} = repositoryWithOrigin(t);
  write(work, SITE);

  const {status, out} = publish(work);

  assert.equal(status, 0, out);
  assert.deepEqual(filesOn(origin, 'gh-pages'), ['.nojekyll', 'index.html', 'model-0123456789.bin']);
  assert.equal(git(['show', 'gh-pages:index.html'], origin), '<!doctype html><title>manual</title>');
  assert.equal(commitsOn(origin, 'gh-pages'), 1);
});

test('the publish names the commit the site was built from', t => {
  const {origin, work} = repositoryWithOrigin(t);
  write(work, SITE);
  const built = git(['rev-parse', '--short', 'HEAD'], work);

  const {status, out} = publish(work);

  assert.equal(status, 0, out);
  assert.equal(git(['log', '-1', '--format=%s', 'gh-pages'], origin), `chore: publish the site built from ${built}`);
  assert.match(out, new RegExp(`published the site built from ${built} to gh-pages`));
});

test('a second publish replaces the first and gh-pages stays one commit', t => {
  const {origin, work} = repositoryWithOrigin(t);
  write(work, SITE);
  assert.equal(publish(work).status, 0);
  fs.rmSync(path.join(work, 'dist'), {recursive: true});
  write(work, {'dist/index.html': '<!doctype html><title>manual, rebuilt</title>\n', 'dist/model-abcdefabcd.bin': 'model\n'});

  const {status, out} = publish(work);

  assert.equal(status, 0, out);
  assert.deepEqual(filesOn(origin, 'gh-pages'), ['.nojekyll', 'index.html', 'model-abcdefabcd.bin']);
  assert.equal(commitsOn(origin, 'gh-pages'), 1);
});

test('the publish leaves the checked-out branch, the index and the working tree as they were', t => {
  const {origin, work} = repositoryWithOrigin(t);
  write(work, SITE);
  const before = git(['rev-parse', 'HEAD'], work);

  const {status, out} = publish(work);

  assert.equal(status, 0, out);
  assert.equal(git(['rev-parse', 'HEAD'], work), before);
  assert.equal(git(['branch', '--show-current'], work), 'main');
  assert.equal(git(['status', '--porcelain'], work), '');
  assert.equal(commitsOn(origin, 'main'), 1);
});

test('the publish refuses when dist/index.html is missing and pushes nothing', t => {
  const {origin, work} = repositoryWithOrigin(t);

  const {status, out} = publish(work);

  assert.equal(status, 1, out);
  assert.match(out, /dist\/index\.html is missing/);
  assert.equal(git(['branch', '--list', 'gh-pages'], origin), '');
});

test('the publish refuses a working tree with uncommitted or untracked files and pushes nothing', t => {
  for (const change of [{'README.md': 'the manual, edited\n'}, {'tools/chapters/19-extra.cjs': 'module.exports = {};\n'}]) {
    const {origin, work} = repositoryWithOrigin(t);
    write(work, {...SITE, ...change});

    const {status, out} = publish(work);

    assert.equal(status, 1, out);
    assert.match(out, /uncommitted changes/);
    assert.equal(git(['branch', '--list', 'gh-pages'], origin), '');
  }
});

test('the publish works from a folder inside the repository', t => {
  const {origin, work} = repositoryWithOrigin(t);
  write(work, SITE);

  const {status, out} = publish(path.join(work, 'dist'));

  assert.equal(status, 0, out);
  assert.deepEqual(filesOn(origin, 'gh-pages'), ['.nojekyll', 'index.html', 'model-0123456789.bin']);
});
