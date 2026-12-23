// ABOUTME: Tests the repository's own configuration: the gitignore audit, the commit hooks, the hook installer,
// ABOUTME: source/ in Git LFS, and that nothing committed depends on the agent configuration, which is not in git.

const test = require('node:test');
const assert = require('node:assert/strict');
const {execFileSync, spawnSync} = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const root = path.join(__dirname, '..');
const GITIGNORE_AUDIT = path.join(root, 'scripts/audit/check-gitignore-coverage.sh');

// Runs a shell script in a directory and returns its exit status and everything it printed.
function run(script, args, cwd) {
  const result = spawnSync('bash', [script, ...args], {cwd, encoding: 'utf8'});
  return {status: result.status, out: result.stdout + result.stderr};
}

// An empty directory that is removed when the test ends.
function scratch(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'repo-config-'));
  t.after(() => fs.rmSync(dir, {recursive: true, force: true, maxRetries: 3}));
  return dir;
}

// An empty git repository holding a copy of this repository's scripts.
function repositoryWithScripts(t) {
  const dir = scratch(t);
  execFileSync('git', ['init', '--quiet', dir]);
  fs.cpSync(path.join(root, 'scripts'), path.join(dir, 'scripts'), {recursive: true});
  return dir;
}

// Every file under a directory, as paths.
function filesUnder(dir) {
  return fs.readdirSync(dir, {withFileTypes: true}).flatMap(entry => {
    const file = path.join(dir, entry.name);
    return entry.isDirectory() ? filesUnder(file) : [file];
  });
}

test('the gitignore audit accepts this repository\'s .gitignore', () => {
  const {status, out} = run(GITIGNORE_AUDIT, [], root);

  assert.equal(status, 0, out);
  assert.match(out, /all required patterns present/);
});

test('the gitignore audit names each required pattern that is missing', t => {
  const dir = scratch(t);
  const kept = fs.readFileSync(path.join(root, '.gitignore'), 'utf8').split('\n').filter(line => line !== '.env' && line !== 'dist/');
  fs.writeFileSync(path.join(dir, '.gitignore'), kept.join('\n'));

  const {status, out} = run(GITIGNORE_AUDIT, [], dir);

  assert.equal(status, 1, out);
  assert.deepEqual(out.match(/missing pattern: .*/g), ['missing pattern: .env', 'missing pattern: dist/']);
});

test('the agent configuration is not in git', () => {
  const ignored = spawnSync('git', ['check-ignore', '--quiet', '.claude/settings.json'], {cwd: root});
  const tracked = execFileSync('git', ['ls-files', '.claude'], {cwd: root, encoding: 'utf8'});

  assert.equal(ignored.status, 0, 'git does not ignore .claude/');
  assert.equal(tracked, '');
});

test('the Makefile and the scripts name no path under .claude/', () => {
  const files = [path.join(root, 'Makefile'), ...filesUnder(path.join(root, 'scripts'))];
  // The folder itself may be named, as the gitignore audit does. A path inside it may not.
  const pathInside = /\.claude\/[\w.*-]/;

  const mentions = files.flatMap(file => fs.readFileSync(file, 'utf8').split('\n')
    .map((line, i) => ({line, where: `${path.relative(root, file)}:${i + 1}`}))
    .filter(({line}) => pathInside.test(line))
    .map(({where}) => where));

  assert.deepEqual(mentions, []);
});

// A string shaped like an access key. Assembled here so that this file never holds a string the
// pre-commit hook itself would block.
const ACCESS_KEY = 'AKIA' + 'A'.repeat(16);
// The same key behind a NUL byte, which makes git treat the file as binary.
const BINARY_WITH_ACCESS_KEY = Buffer.concat([Buffer.from([0]), Buffer.from(ACCESS_KEY + '\n')]);

// One file of every kind that must not be in git, by name. The folders with an accent and with
// a space are there because git quotes such paths in its line output.
const FORBIDDEN_FILES = {
  '.env.local': 'TOKEN=changeme\n',
  '.env.production.example': 'TOKEN=changeme\n',
  '.env.local.sample': 'TOKEN=changeme\n',
  'production.env': 'DATABASE_PASSWORD=changeme\n',
  'certs/site.pem': 'not a certificate\n',
  'my keys/id_rsa': 'not a key\n',
  'my keys/id_ed25519_sk': 'not a key\n',
  'my keys/id_ecdsa_sk': 'not a key\n',
  'ops/service-account-prod.json': '{}\n',
  '.npmrc': 'save-exact=true\n',
  '.pypirc': '[pypi]\nusername = someone\npassword = changeme\n',
  'café/backup.sql': 'create table parts (id integer);\n',
  'migrations/001_init.sql': 'create table parts (id integer);\n',
  'site/app.js.map': '{}\n'
};
const ALLOWED_FILES = {'.env.example': 'CHAPTERS=\n', '.env.sample': 'CHAPTERS=\n', 'docs/notes.md': 'the frame comes first.\n'};

// Writes files into a repository and stages them.
function stage(dir, files) {
  for (const [name, content] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(dir, name)), {recursive: true});
    fs.writeFileSync(path.join(dir, name), content);
  }
  execFileSync('git', ['add', '--', ...Object.keys(files)], {cwd: dir});
}

// Commits what is staged, whatever identity, signing or hooks the machine's git is set up with.
function commit(dir) {
  const hermetic = ['-c', 'user.name=test', '-c', 'user.email=test@example.com', '-c', 'commit.gpgsign=false', '-c', 'core.hooksPath=/dev/null'];
  execFileSync('git', [...hermetic, 'commit', '--quiet', '-m', 'docs: start'], {cwd: dir});
}

// The paths a script's output lists, each as "<path> (<reason>)" on a line of its own.
const listed = out => [...out.matchAll(/^\s+(.+) \([a-z ]+\)$/gm)].map(match => match[1]).sort();

test('pre-commit lets an ordinary change through', t => {
  const dir = repositoryWithScripts(t);
  stage(dir, ALLOWED_FILES);

  const {status, out} = run('scripts/pre-commit', [], dir);

  assert.equal(status, 0, out);
});

test('pre-commit blocks every kind of file that must not be in git', t => {
  const dir = repositoryWithScripts(t);
  stage(dir, {...FORBIDDEN_FILES, ...ALLOWED_FILES});

  const {status, out} = run('scripts/pre-commit', [], dir);

  assert.equal(status, 1, out);
  assert.deepEqual(listed(out), Object.keys(FORBIDDEN_FILES).sort(), out);
});

test('pre-commit checks a file that was only renamed', t => {
  const dir = repositoryWithScripts(t);
  stage(dir, {'settings.txt': 'TOKEN=changeme\n'.repeat(20)});
  commit(dir);
  execFileSync('git', ['mv', 'settings.txt', '.env'], {cwd: dir});

  const {status, out} = run('scripts/pre-commit', [], dir);

  assert.equal(status, 1, out);
  assert.match(out, /\.env \(env file\)/);
});

test('pre-commit blocks a staged secret, names its file and does not print it', t => {
  const dir = repositoryWithScripts(t);
  stage(dir, {'tools/upload tool.cjs': `const key = '${ACCESS_KEY}';\n`, 'docs/notes.md': 'the frame comes first.\n'});

  const {status, out} = run('scripts/pre-commit', [], dir);

  assert.equal(status, 1, out);
  assert.match(out, /possible secret in tools\/upload tool\.cjs/);
  assert.doesNotMatch(out, /docs\/notes\.md/);
  assert.equal(out.includes(ACCESS_KEY), false, 'the hook printed the secret');
});

test('pre-commit finds a secret in a file git treats as binary', t => {
  const dir = repositoryWithScripts(t);
  stage(dir, {'tools/payload.dat': BINARY_WITH_ACCESS_KEY});

  const {status, out} = run('scripts/pre-commit', [], dir);

  assert.equal(status, 1, out);
  assert.match(out, /possible secret in tools\/payload\.dat/);
  assert.equal(out.includes(ACCESS_KEY), false, 'the hook printed the secret');
});

test('pre-commit finds a secret in a file that was only renamed', t => {
  const dir = repositoryWithScripts(t);
  stage(dir, {'tools/upload.cjs': `const key = '${ACCESS_KEY}';\n`});
  commit(dir);
  execFileSync('git', ['mv', 'tools/upload.cjs', 'tools/send.cjs'], {cwd: dir});

  const {status, out} = run('scripts/pre-commit', [], dir);

  assert.equal(status, 1, out);
  assert.match(out, /possible secret in tools\/send\.cjs/);
});

test('pre-commit prints a file name as it is, also one with a backslash in it', t => {
  const dir = repositoryWithScripts(t);
  stage(dir, {'tools/a\\cb.txt': `key: ${ACCESS_KEY}\n`});

  const {status, out} = run('scripts/pre-commit', [], dir);

  assert.equal(status, 1, out);
  assert.ok(out.includes('possible secret in tools/a\\cb.txt, matching:'), out);
});

test('pre-commit keeps its scratch files out of predictable paths', () => {
  const hook = fs.readFileSync(path.join(root, 'scripts/pre-commit'), 'utf8');

  assert.doesNotMatch(hook, /\/tmp\//);
  assert.match(hook, /mktemp/);
});

test('pre-commit scans what is staged, not what the working tree holds', t => {
  const dir = repositoryWithScripts(t);
  stage(dir, {'tools/upload.cjs': `const key = '${ACCESS_KEY}';\n`});
  fs.writeFileSync(path.join(dir, 'tools/upload.cjs'), 'const key = process.env.KEY;\n');

  const {status, out} = run('scripts/pre-commit', [], dir);

  assert.equal(status, 1, out);
  assert.match(out, /possible secret in tools\/upload\.cjs/);
});

test('the tracked-files audit names every file that must not be in git', t => {
  const dir = repositoryWithScripts(t);
  stage(dir, {...FORBIDDEN_FILES, ...ALLOWED_FILES});

  const {status, out} = run('scripts/audit/check-tracked-sensitive.sh', [], dir);

  assert.equal(status, 1, out);
  assert.deepEqual(listed(out), Object.keys(FORBIDDEN_FILES).sort(), out);
});

test('the tracked-files audit passes when only allowed files are tracked', t => {
  const dir = repositoryWithScripts(t);
  stage(dir, ALLOWED_FILES);

  const {status, out} = run('scripts/audit/check-tracked-sensitive.sh', [], dir);

  assert.equal(status, 0, out);
  assert.match(out, /no sensitive files tracked/);
});

test('the history audit reports a committed secret without printing it', t => {
  const dir = repositoryWithScripts(t);
  stage(dir, {'tools/upload.cjs': `const key = '${ACCESS_KEY}';\n`});
  commit(dir);

  const {status, out} = run('scripts/audit/check-secret-history.sh', [], dir);

  assert.equal(status, 1, out);
  assert.match(out, /tools\/upload\.cjs/);
  assert.equal(out.includes(ACCESS_KEY), false, 'the audit printed the secret');
});

test('the history audit reports a secret in a committed binary file', t => {
  const dir = repositoryWithScripts(t);
  stage(dir, {'tools/payload.dat': BINARY_WITH_ACCESS_KEY});
  commit(dir);

  const {status, out} = run('scripts/audit/check-secret-history.sh', [], dir);

  assert.equal(status, 1, out);
  assert.match(out, /tools\/payload\.dat/);
  assert.equal(out.includes(ACCESS_KEY), false, 'the audit printed the secret');
});

test('the history audit fails when a committed file cannot be read', t => {
  const dir = repositoryWithScripts(t);
  stage(dir, {'docs/notes.md': 'the frame comes first.\n'});
  commit(dir);
  const blob = execFileSync('git', ['rev-parse', 'HEAD:docs/notes.md'], {cwd: dir, encoding: 'utf8'}).trim();
  fs.rmSync(path.join(dir, '.git/objects', blob.slice(0, 2), blob.slice(2)), {force: true});

  const {status, out} = run('scripts/audit/check-secret-history.sh', [], dir);

  assert.equal(status, 1, out);
  assert.match(out, /could not read/);
});

test('the audits cover the whole repository when they are run from a folder inside it', t => {
  const dir = repositoryWithScripts(t);
  stage(dir, {'.env': 'TOKEN=changeme\n', 'tools/upload.cjs': `const key = '${ACCESS_KEY}';\n`});
  commit(dir);
  fs.mkdirSync(path.join(dir, 'docs'));

  const tracked = run('../scripts/audit/check-tracked-sensitive.sh', [], path.join(dir, 'docs'));
  const history = run('../scripts/audit/check-secret-history.sh', [], path.join(dir, 'docs'));

  assert.equal(tracked.status, 1, tracked.out);
  assert.match(tracked.out, /\.env \(env file\)/);
  assert.equal(history.status, 1, history.out);
  assert.match(history.out, /tools\/upload\.cjs/);
});

test('the history audit passes a history without secrets', t => {
  const dir = repositoryWithScripts(t);
  stage(dir, ALLOWED_FILES);
  commit(dir);

  const {status, out} = run('scripts/audit/check-secret-history.sh', [], dir);

  assert.equal(status, 0, out);
  assert.match(out, /no secrets found in git history/);
});

// Runs the npm pin audit on this repository's manifest and lockfile beside the .npmrc that
// npmrc.template gives with the release age changed to a number of days and lines added to it.
function npmPinAudit(t, days, added = '') {
  const policy = fs.readFileSync(path.join(root, 'npmrc.template'), 'utf8');
  const dir = scratch(t);
  for (const name of ['package.json', 'package-lock.json']) fs.copyFileSync(path.join(root, name), path.join(dir, name));
  fs.writeFileSync(path.join(dir, '.npmrc'), policy.replace(/^min-release-age=.*$/m, `min-release-age=${days}`) + added);
  const result = spawnSync('python3', [path.join(root, 'scripts/lib/check_npm_pins.py'), dir], {encoding: 'utf8'});
  return {status: result.status, out: result.stdout + result.stderr};
}

test('the npm pin audit holds .npmrc to a release age of seven days or more', t => {
  const accepted = [7, 30].map(days => npmPinAudit(t, days)), refused = [0, 6].map(days => npmPinAudit(t, days));

  for (const {status, out} of accepted) assert.equal(status, 0, out);
  for (const {status, out} of refused) {
    assert.equal(status, 1, out);
    assert.match(out, /min-release-age/);
  }
});

test('the npm pin audit refuses an .npmrc with a section, whose settings npm does not apply', t => {
  const {status, out} = npmPinAudit(t, 0, '\n[other]\nmin-release-age=7\n');

  assert.equal(status, 1, out);
  assert.match(out, /section/);
});

test('commit-msg refuses a Co-Authored-By trailer whatever the agent settings say', t => {
  const dir = repositoryWithScripts(t);
  fs.mkdirSync(path.join(dir, '.claude'));
  fs.writeFileSync(path.join(dir, '.claude/settings.json'), '{"attribution": true}\n');
  const plain = path.join(dir, 'plain-message'), attributed = path.join(dir, 'attributed-message');
  fs.writeFileSync(plain, 'docs: describe the frame\n\nwhy the frame comes first.\n');
  fs.writeFileSync(attributed, 'docs: describe the frame\n\nwhy the frame comes first.\n\nCo-Authored-By: Someone <someone@example.com>\n');

  const accepted = run('scripts/commit-msg', [plain], dir);
  const refused = run('scripts/commit-msg', [attributed], dir);

  assert.equal(accepted.status, 0, accepted.out);
  assert.equal(refused.status, 1, refused.out);
  assert.match(refused.out, /Co-Authored-By trailer is not used in this project/);
});

test('the hook installer installs a hook and replaces its own earlier copy', t => {
  const dir = repositoryWithScripts(t);
  const source = path.join(dir, 'scripts/pre-commit'), installed = path.join(dir, '.git/hooks/pre-commit');

  const first = run('scripts/install-hook.sh', ['pre-commit'], dir);
  const firstCopy = fs.readFileSync(installed, 'utf8');
  fs.appendFileSync(source, '# a later version of the hook\n');
  const second = run('scripts/install-hook.sh', ['pre-commit'], dir);

  assert.equal(first.status, 0, first.out);
  assert.equal(firstCopy, fs.readFileSync(path.join(root, 'scripts/pre-commit'), 'utf8'));
  assert.equal(second.status, 0, second.out);
  assert.equal(fs.readFileSync(installed, 'utf8'), fs.readFileSync(source, 'utf8'));
  assert.ok(fs.statSync(installed).mode & 0o100, 'the installed hook is not executable');
});

test('the hook installer refuses to replace a hook it did not install', t => {
  const dir = repositoryWithScripts(t);
  const installed = path.join(dir, '.git/hooks/commit-msg');
  fs.mkdirSync(path.dirname(installed), {recursive: true});
  fs.writeFileSync(installed, '#!/bin/sh\nexit 0\n');

  const {status, out} = run('scripts/install-hook.sh', ['commit-msg'], dir);

  assert.equal(status, 1, out);
  assert.match(out, /refusing to overwrite existing/);
  assert.equal(fs.readFileSync(installed, 'utf8'), '#!/bin/sh\nexit 0\n');
});

test('the hook installer refuses a hook that is a symbolic link, also a dangling one', t => {
  const dir = repositoryWithScripts(t);
  const installed = path.join(dir, '.git/hooks/pre-commit'), elsewhere = path.join(dir, 'elsewhere/hook');
  fs.mkdirSync(path.dirname(installed), {recursive: true});
  fs.mkdirSync(path.dirname(elsewhere));
  fs.symlinkSync(elsewhere, installed);

  const {status, out} = run('scripts/install-hook.sh', ['pre-commit'], dir);

  assert.equal(status, 1, out);
  assert.match(out, /refusing to overwrite existing/);
  assert.equal(fs.existsSync(elsewhere), false, 'the installer wrote through the link');
  assert.ok(fs.lstatSync(installed).isSymbolicLink());
});

test('the hook installer installs the commit hooks and no other hook', t => {
  const dir = repositoryWithScripts(t);

  const {status, out} = run('scripts/install-hook.sh', ['pre-push'], dir);

  assert.equal(status, 2, out);
  assert.equal(fs.existsSync(path.join(dir, '.git/hooks/pre-push')), false);
});

// A git that reads none of the machine's configuration and has Git LFS as its filter, so the LFS tests behave the
// same everywhere.
const LFS_GIT_ENV = {
  ...process.env,
  GIT_CONFIG_GLOBAL: '/dev/null',
  GIT_CONFIG_NOSYSTEM: '1',
  GIT_AUTHOR_NAME: 'test',
  GIT_AUTHOR_EMAIL: 'test@example.com',
  GIT_COMMITTER_NAME: 'test',
  GIT_COMMITTER_EMAIL: 'test@example.com',
  GIT_CONFIG_COUNT: '4',
  GIT_CONFIG_KEY_0: 'filter.lfs.clean',
  GIT_CONFIG_VALUE_0: 'git-lfs clean -- %f',
  GIT_CONFIG_KEY_1: 'filter.lfs.smudge',
  GIT_CONFIG_VALUE_1: 'git-lfs smudge -- %f',
  GIT_CONFIG_KEY_2: 'filter.lfs.process',
  GIT_CONFIG_VALUE_2: 'git-lfs filter-process',
  GIT_CONFIG_KEY_3: 'filter.lfs.required',
  GIT_CONFIG_VALUE_3: 'true'
};
const lfsGit = (args, cwd) => execFileSync('git', args, {cwd, env: LFS_GIT_ENV, encoding: 'utf8'});

// The first line of every file Git LFS stores in place of the file itself.
const LFS_POINTER = /^version https:\/\/git-lfs\.github\.com\/spec\/v1\n/;
const SOURCE_FILE = 'source/Prusawire Example_Model.step';

// A plain clone of a repository that has this repository's .gitattributes and .lfsconfig and one
// committed file in source/.
function cloneOfRepositoryWithSource(t) {
  const dir = scratch(t);
  const origin = path.join(dir, 'origin'), clone = path.join(dir, 'clone');
  lfsGit(['init', '--quiet', origin], dir);
  for (const name of ['.gitattributes', '.lfsconfig']) fs.copyFileSync(path.join(root, name), path.join(origin, name));
  fs.mkdirSync(path.join(origin, 'source'));
  fs.writeFileSync(path.join(origin, SOURCE_FILE), 'a STEP export\n');
  lfsGit(['add', '--all'], origin);
  lfsGit(['commit', '--quiet', '-m', 'docs: start'], origin);
  lfsGit(['clone', '--quiet', origin, clone], dir);
  return clone;
}

test('a plain clone leaves the files in source/ as Git LFS pointers', t => {
  const clone = cloneOfRepositoryWithSource(t);

  assert.match(fs.readFileSync(path.join(clone, SOURCE_FILE), 'utf8'), LFS_POINTER);
});

test('git lfs pull with an empty exclude brings the files in source/ into a clone', t => {
  const clone = cloneOfRepositoryWithSource(t);

  lfsGit(['lfs', 'pull', '--exclude='], clone);

  assert.equal(fs.readFileSync(path.join(clone, SOURCE_FILE), 'utf8'), 'a STEP export\n');
  assert.equal(lfsGit(['status', '--porcelain'], clone), '');
});

test('this repository keeps the STEP export and the manual in source/ as Git LFS pointers', () => {
  const tracked = execFileSync('git', ['ls-files', '-z', 'source'], {cwd: root, encoding: 'utf8'}).split('\0').filter(Boolean);

  assert.deepEqual(tracked, ['source/Prusawire 2026.R1_Modeled_Belts.step', 'source/Prusawire_2026.R1_Assembly_Manual.pdf']);
  for (const file of tracked) {
    assert.match(execFileSync('git', ['cat-file', '-p', `:${file}`], {cwd: root, encoding: 'utf8'}), LFS_POINTER, file);
  }
});

// Content over the pre-commit hook's 2 MB limit, and content well under it.
const THREE_MB = 'x'.repeat(3 * 1024 * 1024);
const LARGE_FILE_WARNING = /consider git lfs/;

test('pre-commit warns about a staged file over 2 mb', t => {
  const dir = repositoryWithScripts(t);
  stage(dir, {'assets/big.bin': THREE_MB});

  const {status, out} = run('scripts/pre-commit', [], dir);

  assert.equal(status, 0, out);
  assert.match(out, /assets\/big\.bin is 3 mb\. consider git lfs/);
});

test('pre-commit does not warn about a large file stored in git lfs', t => {
  const dir = repositoryWithScripts(t);
  fs.writeFileSync(path.join(dir, '.gitattributes'), 'source/** filter=lfs diff=lfs merge=lfs -text\n');
  fs.mkdirSync(path.join(dir, 'source'));
  fs.writeFileSync(path.join(dir, SOURCE_FILE), THREE_MB);
  lfsGit(['add', '--all'], dir);

  const {status, out} = run('scripts/pre-commit', [], dir);

  assert.equal(status, 0, out);
  assert.doesNotMatch(out, LARGE_FILE_WARNING);
});

test('pre-commit measures a file as it is staged, not as it is in the working tree', t => {
  const dir = repositoryWithScripts(t);
  stage(dir, {'assets/big.bin': THREE_MB});
  fs.writeFileSync(path.join(dir, 'assets/big.bin'), 'small now\n');

  const {status, out} = run('scripts/pre-commit', [], dir);

  assert.equal(status, 0, out);
  assert.match(out, /assets\/big\.bin is 3 mb\. consider git lfs/);
});
