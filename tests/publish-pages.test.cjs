// ABOUTME: Tests the publish of dist/ into a folder of the site repository's gh-pages branch, against scratch
// ABOUTME: repositories on disk: what the branch holds, what stays, that it is one commit, and when the publish refuses.

const test = require('node:test');
const assert = require('node:assert/strict');
const {execFileSync, spawnSync} = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const PUBLISH = path.join(__dirname, '..', 'scripts/publish-pages.sh');
const FOLDER = 'prusawire-r1';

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

const git = (args, cwd, env = HERMETIC_ENV) => execFileSync('git', args, {cwd, env, encoding: 'utf8'}).trim();

// Runs the publish in a directory and returns its exit status and everything it printed.
function publish(cwd, args, env = HERMETIC_ENV) {
  const result = spawnSync('bash', [PUBLISH, ...args], {cwd, env, encoding: 'utf8'});
  return {status: result.status, out: result.stdout + result.stderr};
}

// Writes files under a directory, creating the folders they need.
function write(dir, files) {
  for (const [name, content] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(dir, name)), {recursive: true});
    fs.writeFileSync(path.join(dir, name), content);
  }
}

const ROOT = {'README.md': 'the manuals\n', 'site/index.html': '<!doctype html><title>manuals</title>\n', 'site/CNAME': 'manuals.example.com\n'};

// The site repository: a bare repository whose main holds the root of the site in site/. `siteWork` is a
// checkout of it for changing main. `work` is a manual's repository with one commit that ignores dist/, as
// this one does. All are removed when the test ends.
function repositories(t, root = ROOT) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'publish-pages-'));
  t.after(() => fs.rmSync(dir, {recursive: true, force: true, maxRetries: 3}));
  const site = path.join(dir, 'site.git'), siteWork = path.join(dir, 'site-work'), work = path.join(dir, 'work');
  git(['init', '--quiet', '--bare', '--initial-branch=main', site], dir);
  git(['init', '--quiet', '--initial-branch=main', siteWork], dir);
  write(siteWork, root);
  git(['add', '--all'], siteWork);
  git(['commit', '--quiet', '-m', 'docs: start'], siteWork);
  git(['remote', 'add', 'origin', site], siteWork);
  git(['push', '--quiet', 'origin', 'main'], siteWork);
  git(['init', '--quiet', '--initial-branch=main', work], dir);
  write(work, {'.gitignore': 'dist/\n', 'README.md': 'the manual\n'});
  git(['add', '--all'], work);
  git(['commit', '--quiet', '-m', 'docs: start'], work);
  return {dir, site, siteWork, work};
}

const SITE = {'dist/index.html': '<!doctype html><title>manual</title>\n', 'dist/model-0123456789.bin': 'model\n'};
const ROOT_FILES = ['.nojekyll', 'CNAME', 'index.html'];

// The files a branch of a repository holds, sorted.
const filesOn = (repository, branch) => git(['ls-tree', '-r', '--name-only', branch], repository).split('\n').sort();
// The number of commits a branch of a repository holds.
const commitsOn = (repository, branch) => Number(git(['rev-list', '--count', branch], repository));
// Whether the site repository has the branch the site is served from.
const hasSiteBranch = site => git(['branch', '--list', 'gh-pages'], site) !== '';
// The entries at the root of a branch: mode, type and object by name.
const rootOf = (repository, branch) => Object.fromEntries(git(['ls-tree', '-z', branch], repository).split('\0').filter(Boolean).map(entry => entry.split('\t').reverse()));

const REAL_GIT = execFileSync('bash', ['-c', 'command -v git'], {encoding: 'utf8'}).trim();
// An environment whose git runs the bash lines `before` just ahead of the first command for which the bash
// test `when` holds, and is git in everything else. For what cannot be staged with repositories alone:
// another publish landing in the middle of this one, and a command of git that fails.
function gitWith(dir, when, before) {
  const bin = path.join(dir, 'bin');
  write(bin, {git: `#!/usr/bin/env bash
if ${when} && [ ! -e "${dir}/happened" ]; then
  touch "${dir}/happened"
  ${before}
fi
exec "${REAL_GIT}" "$@"
`});
  fs.chmodSync(path.join(bin, 'git'), 0o755);
  return {...HERMETIC_ENV, PATH: `${bin}:${process.env.PATH}`};
}
// The bash test for a git command line that holds every one of the words.
const commandWith = (...words) => words.map(word => `[[ " $* " == *" ${word} "* ]]`).join(' && ');
const FAILS = `echo 'fatal: a staged failure' >&2; exit 128`;

// Puts a commit on gh-pages of the site repository that holds the given files, and gitlinks by name.
function siteBranch(site, files, gitlinks = {}) {
  const env = {...HERMETIC_ENV, GIT_INDEX_FILE: path.join(site, 'staged-index')};
  for (const [name, content] of Object.entries(files)) {
    const blob = execFileSync('git', ['hash-object', '-w', '--stdin'], {cwd: site, env, input: content, encoding: 'utf8'}).trim();
    git(['update-index', '--add', '--cacheinfo', `100644,${blob},${name}`], site, env);
  }
  for (const [name, commit] of Object.entries(gitlinks)) git(['update-index', '--add', '--cacheinfo', `160000,${commit},${name}`], site, env);
  const commit = git(['commit-tree', git(['write-tree'], site, env), '-m', 'chore: a site made by hand'], site);
  git(['update-ref', 'refs/heads/gh-pages', commit], site);
  fs.rmSync(env.GIT_INDEX_FILE);
  return commit;
}

test('the publish puts dist/ in its folder on gh-pages of the site repository, as a single commit with Jekyll turned off', t => {
  const {site, work} = repositories(t);
  write(work, SITE);

  const {status, out} = publish(work, [site, FOLDER]);

  assert.equal(status, 0, out);
  assert.deepEqual(filesOn(site, 'gh-pages'), [...ROOT_FILES, 'prusawire-r1/index.html', 'prusawire-r1/model-0123456789.bin']);
  assert.equal(git(['show', 'gh-pages:prusawire-r1/index.html'], site), '<!doctype html><title>manual</title>');
  assert.equal(commitsOn(site, 'gh-pages'), 1);
});

test('the root of the site is site/ of the site repository\'s main as it is at each publish', t => {
  const {site, siteWork, work} = repositories(t);
  write(work, SITE);
  assert.equal(publish(work, [site, FOLDER]).status, 0);
  const atFirst = {index: git(['show', 'gh-pages:index.html'], site), cname: git(['show', 'gh-pages:CNAME'], site)};
  fs.rmSync(path.join(siteWork, 'site/CNAME'));
  write(siteWork, {'site/index.html': '<!doctype html><title>manuals, two of them</title>\n', 'site/404.html': 'not here\n'});
  git(['add', '--all'], siteWork);
  git(['commit', '--quiet', '-m', 'docs: list two manuals'], siteWork);
  git(['push', '--quiet', 'origin', 'main'], siteWork);

  const {status, out} = publish(work, [site, FOLDER]);

  assert.deepEqual(atFirst, {index: '<!doctype html><title>manuals</title>', cname: 'manuals.example.com'});
  assert.equal(status, 0, out);
  assert.deepEqual(filesOn(site, 'gh-pages'), ['.nojekyll', '404.html', 'index.html', 'prusawire-r1/index.html', 'prusawire-r1/model-0123456789.bin']);
  assert.equal(git(['show', 'gh-pages:index.html'], site), '<!doctype html><title>manuals, two of them</title>');
});

test('the publish leaves another manual\'s folder as it is', t => {
  const {site, work} = repositories(t);
  write(work, {'dist/index.html': '<!doctype html><title>the other manual</title>\n', 'dist/model-ffffffffff.bin': 'the other model\n'});
  assert.equal(publish(work, [site, 'positron-32']).status, 0);
  const other = git(['rev-parse', 'gh-pages:positron-32'], site);
  fs.rmSync(path.join(work, 'dist'), {recursive: true});
  write(work, SITE);

  const {status, out} = publish(work, [site, FOLDER]);

  assert.equal(status, 0, out);
  assert.equal(git(['rev-parse', 'gh-pages:positron-32'], site), other);
  assert.deepEqual(filesOn(site, 'gh-pages'), [...ROOT_FILES, 'positron-32/index.html', 'positron-32/model-ffffffffff.bin', 'prusawire-r1/index.html', 'prusawire-r1/model-0123456789.bin']);
  assert.equal(commitsOn(site, 'gh-pages'), 1);
});

test('the publish names the folder and the commit the site was built from', t => {
  const {site, work} = repositories(t);
  write(work, SITE);
  const built = git(['rev-parse', '--short', 'HEAD'], work);

  const {status, out} = publish(work, [site, FOLDER]);

  assert.equal(status, 0, out);
  assert.equal(git(['log', '-1', '--format=%s', 'gh-pages'], site), `chore: publish prusawire-r1 built from ${built}`);
  assert.match(out, new RegExp(`published prusawire-r1 built from ${built} to gh-pages`));
});

test('a second publish replaces the folder and gh-pages stays one commit', t => {
  const {site, work} = repositories(t);
  write(work, SITE);
  assert.equal(publish(work, [site, FOLDER]).status, 0);
  fs.rmSync(path.join(work, 'dist'), {recursive: true});
  write(work, {'dist/index.html': '<!doctype html><title>manual, rebuilt</title>\n', 'dist/model-abcdefabcd.bin': 'model\n'});

  const {status, out} = publish(work, [site, FOLDER]);

  assert.equal(status, 0, out);
  assert.deepEqual(filesOn(site, 'gh-pages'), [...ROOT_FILES, 'prusawire-r1/index.html', 'prusawire-r1/model-abcdefabcd.bin']);
  assert.equal(commitsOn(site, 'gh-pages'), 1);
});

test('the publish is refused when gh-pages changed after it was read, and what the other publish put there stays', t => {
  for (const first of [true, false]) {
    const {dir, site, work} = repositories(t);
    write(work, SITE);
    if (!first) assert.equal(publish(work, [site, FOLDER]).status, 0);
    // Another publish that lands while this one is being made.
    const other = git(['commit-tree', 'main^{tree}', '-m', 'chore: publish positron-32'], site);
    const env = gitWith(dir, commandWith('push'), `"${REAL_GIT}" --git-dir="${site}" update-ref refs/heads/gh-pages ${other}`);

    const {status, out} = publish(work, [site, FOLDER], env);

    assert.equal(status, 1, out);
    assert.match(out, /nothing was published/);
    assert.equal(git(['rev-parse', 'gh-pages'], site), other, first ? 'on a first publish' : 'on a later publish');
  }
});

test('the publish keeps everything at the root of the site branch that is not a file, whatever its name', t => {
  const {site, work} = repositories(t);
  write(work, SITE);
  siteBranch(site, {
    'index.html': 'a root page of before\n', 'positron-32/index.html': 'one manual\n', 'café/index.html': 'another, named by hand\n',
    'With Space/index.html': 'and one more\n', 'prusawire-r1/gone.html': 'this manual, as it was\n'
  }, {vendor: '1234567890123456789012345678901234567890'});
  const {'index.html': rootPage, 'prusawire-r1': thisManual, ...others} = rootOf(site, 'gh-pages');

  const {status, out} = publish(work, [site, FOLDER]);

  assert.equal(status, 0, out);
  const {'.nojekyll': marker, CNAME, 'index.html': page, 'prusawire-r1': published, ...kept} = rootOf(site, 'gh-pages');
  assert.deepEqual(kept, others);
  assert.deepEqual(Object.keys(kept).sort(), ['With Space', 'café', 'positron-32', 'vendor']);
  assert.deepEqual(filesOn(site, 'gh-pages:prusawire-r1'), ['index.html', 'model-0123456789.bin']);
  assert.equal(commitsOn(site, 'gh-pages'), 1);
});

test('the publish stops when it cannot list what the site branch holds, and the branch stays as it was', t => {
  const {dir, site, work} = repositories(t);
  write(work, SITE);
  const before = siteBranch(site, {'index.html': 'a root page\n', 'positron-32/index.html': 'the other manual\n'});

  const {status, out} = publish(work, [site, FOLDER], gitWith(dir, commandWith('ls-tree', before), FAILS));

  assert.notEqual(status, 0, out);
  assert.doesNotMatch(out, /published/);
  assert.equal(git(['rev-parse', 'gh-pages'], site), before);
});

test('the publish stops when it cannot ask the site repository for its branch, and does not blame another publish', t => {
  const {dir, site, work} = repositories(t);
  write(work, SITE);
  const before = siteBranch(site, {'index.html': 'a root page\n', 'positron-32/index.html': 'the other manual\n'});

  const {status, out} = publish(work, [site, FOLDER], gitWith(dir, commandWith('ls-remote'), FAILS));

  assert.notEqual(status, 0, out);
  assert.doesNotMatch(out, /published|refused/);
  assert.equal(git(['rev-parse', 'gh-pages'], site), before);
});

test('a .nojekyll file in site/ of the site repository is no obstacle', t => {
  const {site, work} = repositories(t, {...ROOT, 'site/.nojekyll': ''});
  write(work, SITE);

  const {status, out} = publish(work, [site, FOLDER]);

  assert.equal(status, 0, out);
  assert.deepEqual(filesOn(site, 'gh-pages'), [...ROOT_FILES, 'prusawire-r1/index.html', 'prusawire-r1/model-0123456789.bin']);
  assert.equal(git(['fsck', '--strict', '--no-dangling'], site), '');
});

test('the first publish works beside a branch whose name ends in gh-pages', t => {
  const {site, siteWork, work} = repositories(t);
  write(work, SITE);
  git(['push', '--quiet', 'origin', 'main:refs/heads/backup/gh-pages'], siteWork);

  const {status, out} = publish(work, [site, FOLDER]);

  assert.equal(status, 0, out);
  assert.deepEqual(filesOn(site, 'gh-pages'), [...ROOT_FILES, 'prusawire-r1/index.html', 'prusawire-r1/model-0123456789.bin']);
});

test('the publish takes every file of dist/, also one that an ignore rule names', t => {
  const {site, work} = repositories(t);
  write(work, {...SITE, 'dist/.gitignore': 'model-*\n'});

  const {status, out} = publish(work, [site, FOLDER]);

  assert.equal(status, 0, out);
  assert.deepEqual(filesOn(site, 'gh-pages:prusawire-r1'), ['.gitignore', 'index.html', 'model-0123456789.bin']);
});

test('the publish leaves the manual\'s repository as it was: its branch, index, working tree, references and objects', t => {
  const {site, work} = repositories(t);
  write(work, SITE);
  const state = () => ({
    head: git(['rev-parse', 'HEAD'], work), branch: git(['branch', '--show-current'], work), status: git(['status', '--porcelain'], work),
    references: git(['for-each-ref'], work), objects: git(['count-objects', '-v'], work)
  });
  const before = state();

  const {status, out} = publish(work, [site, FOLDER]);

  assert.equal(status, 0, out);
  assert.deepEqual(state(), before);
  assert.equal(before.branch, 'main');
});

test('the published commit carries the identity of the manual\'s repository', t => {
  const {site, work} = repositories(t);
  write(work, SITE);
  git(['config', 'user.name', 'the manual\'s author'], work);
  git(['config', 'user.email', 'author@example.com'], work);
  const {GIT_AUTHOR_NAME, GIT_AUTHOR_EMAIL, GIT_COMMITTER_NAME, GIT_COMMITTER_EMAIL, ...withoutIdentity} = HERMETIC_ENV;

  const {status, out} = publish(work, [site, FOLDER], withoutIdentity);

  assert.equal(status, 0, out);
  assert.equal(git(['log', '-1', '--format=%an <%ae> / %cn <%ce>', 'gh-pages'], site), 'the manual\'s author <author@example.com> / the manual\'s author <author@example.com>');
});

test('the publish refuses when dist/index.html is missing and pushes nothing', t => {
  const {site, work} = repositories(t);

  const {status, out} = publish(work, [site, FOLDER]);

  assert.equal(status, 1, out);
  assert.match(out, /dist\/index\.html is missing/);
  assert.equal(hasSiteBranch(site), false);
});

test('the publish refuses a working tree with uncommitted or untracked files and pushes nothing', t => {
  for (const change of [{'README.md': 'the manual, edited\n'}, {'tools/chapters/19-extra.cjs': 'module.exports = {};\n'}]) {
    const {site, work} = repositories(t);
    write(work, {...SITE, ...change});

    const {status, out} = publish(work, [site, FOLDER]);

    assert.equal(status, 1, out);
    assert.match(out, /uncommitted changes/);
    assert.equal(hasSiteBranch(site), false);
  }
});

test('the publish refuses without a site repository and a plain folder name, and pushes nothing', t => {
  const {site, work} = repositories(t);
  write(work, SITE);

  for (const args of [[], [site], [site, ''], [site, '.'], [site, '..'], [site, '../elsewhere'], [site, 'a/b'], [site, '-x'], [site, 'Positron 32'], [site, FOLDER, 'more']]) {
    const {status, out} = publish(work, args);

    assert.equal(status, 2, `${JSON.stringify(args.slice(1))}: ${out}`);
    assert.match(out, /usage: scripts\/publish-pages\.sh <site repository> <folder>/);
  }
  assert.equal(hasSiteBranch(site), false);
});

test('the publish refuses a site repository whose main has no site/ folder, or has a folder in it, and pushes nothing', t => {
  for (const [root, message] of [
    [{'README.md': 'the manuals\n'}, /has no site\/ folder/], [{'README.md': 'the manuals\n', site: 'a file\n'}, /has no site\/ folder/],
    [{...ROOT, 'site/assets/logo.svg': '<svg/>\n'}, /site\/ holds a folder/]
  ]) {
    const {site, work} = repositories(t, root);
    write(work, SITE);

    const {status, out} = publish(work, [site, FOLDER]);

    assert.equal(status, 1, out);
    assert.match(out, message);
    assert.equal(hasSiteBranch(site), false);
  }
});

test('the publish refuses a file in site/ that has the name of a folder of the site, and pushes nothing', t => {
  for (const name of [FOLDER, 'positron-32']) {
    const {site, work} = repositories(t, {...ROOT, [`site/${name}`]: 'a file\n'});
    write(work, SITE);
    const before = siteBranch(site, {'index.html': 'a root page\n', 'positron-32/index.html': 'the other manual\n'});

    const {status, out} = publish(work, [site, FOLDER]);

    assert.equal(status, 1, out);
    assert.match(out, new RegExp(`${name} is a file in site/ and a folder of the site`));
    assert.equal(git(['rev-parse', 'gh-pages'], site), before);
  }
});

test('the deploy script publishes into the folder the page names as its address', () => {
  const root = path.join(__dirname, '..');
  const [, folder] = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')).scripts.deploy.match(/scripts\/publish-pages\.sh \S+ (\S+)$/);
  const address = fs.readFileSync(path.join(root, 'tools/build-page.cjs'), 'utf8').match(/^const CANONICAL = '([^']+)';$/m)[1];

  assert.equal(new URL(address).pathname, `/${folder}/`);
});

test('the publish works from a folder inside the repository', t => {
  const {site, work} = repositories(t);
  write(work, SITE);

  const {status, out} = publish(path.join(work, 'dist'), [site, FOLDER]);

  assert.equal(status, 0, out);
  assert.deepEqual(filesOn(site, 'gh-pages'), [...ROOT_FILES, 'prusawire-r1/index.html', 'prusawire-r1/model-0123456789.bin']);
});
