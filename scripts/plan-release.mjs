// Decides which packages need a release and packs them into `release/`.
//
// - package.json has a version which is not on npm yet -> release that version (manual minor/major bump).
// - Otherwise, what users receive differs from the latest version on npm -> release the next patch version.
// - Otherwise -> nothing. Most dependency updates end here because the packages have no runtime dependencies.
//
// This script only reads from the npm registry. Publishing is done by .github/workflows/release.yaml.
import { execFileSync } from 'node:child_process';
import { appendFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const PACKAGES = ['browser', 'filelist', 'node'];
const root = resolve(import.meta.dirname, '..');
const out = join(root, 'release');

const run = (command, args, options = {}) => execFileSync(command, args, { encoding: 'utf8', cwd: root, ...options });

const pack = (directory, destination) =>
  JSON.parse(run('pnpm', ['pack', '--json', '--pack-destination', destination], { cwd: directory })).filename;

const extract = (tarball) => {
  const directory = mkdtempSync(join(tmpdir(), 'mock-filelist-'));
  run('tar', ['-xzf', tarball, '-C', directory]);
  return join(directory, 'package');
};

// Keep only what changes the behavior for users: the code, the types and the relevant part of the manifest.
const normalize = (directory) => {
  const path = join(directory, 'package.json');
  const { version, devDependencies, scripts, description, keywords, homepage, ...manifest } = JSON.parse(
    readFileSync(path, 'utf8')
  );
  writeFileSync(path, JSON.stringify(manifest, null, 2));
  for (const name of ['README.md', 'COPYING']) rmSync(join(directory, name), { force: true });
  run('find', [directory, '-name', '*.map', '-delete']);
};

const diff = (before, after) => {
  try {
    run('git', ['diff', '--no-index', '--no-color', before, after]);
    return '';
  } catch (error) {
    // Exit code 1 means that there are differences.
    if (error.status !== 1) throw error;
    return error.stdout.replaceAll(before, '').replaceAll(after, '');
  }
};

const compare = (a, b) => {
  const [x, y] = [a, b].map((version) => version.split('.').map(Number));
  return x[0] - y[0] || x[1] - y[1] || x[2] - y[2];
};

rmSync(out, { recursive: true, force: true });
mkdirSync(out);

const releases = [];
const summary = ['# Release plan', ''];

for (const directoryName of PACKAGES) {
  const directory = join(root, 'packages', directoryName);
  const manifestPath = join(directory, 'package.json');
  const original = readFileSync(manifestPath, 'utf8');
  const { name, version: current } = JSON.parse(original);

  const latest = JSON.parse(run('npm', ['view', name, 'dist-tags', '--json'])).latest;
  if (![current, latest].every((version) => /^\d+\.\d+\.\d+$/.test(version))) {
    throw new Error(`${name}: only x.y.z versions are supported (package.json: ${current}, npm: ${latest}).`);
  }

  const work = mkdtempSync(join(tmpdir(), 'mock-filelist-'));
  const [{ filename }] = JSON.parse(run('npm', ['pack', `${name}@${latest}`, '--json', '--pack-destination', work]));
  const published = extract(join(work, filename));
  const built = extract(pack(directory, work));
  normalize(published);
  normalize(built);
  const changes = diff(published, built);

  let version;
  if (compare(current, latest) > 0) {
    version = current;
  } else if (changes) {
    const [major, minor, patch] = latest.split('.').map(Number);
    version = `${major}.${minor}.${patch + 1}`;
  } else {
    summary.push(`- ${name}: no release (same as ${latest})`);
    continue;
  }

  // The computed patch version is written only into the tarball, not into the repository.
  try {
    writeFileSync(manifestPath, JSON.stringify({ ...JSON.parse(original), version }, null, 2));
    pack(directory, out);
  } finally {
    writeFileSync(manifestPath, original);
  }
  const tarball = `${name.replace('@', '').replace('/', '-')}-${version}.tgz`;
  releases.push({ name, version, previous: latest, tarball });
  summary.push(
    `- **${name}: ${latest} -> ${version}**`,
    '',
    '<details><summary>Diff of the published files</summary>',
    '',
    '````diff',
    changes.length > 200_000 ? `${changes.slice(0, 200_000)}\n(truncated)` : changes,
    '````',
    '',
    '</details>',
    ''
  );
}

writeFileSync(join(out, 'releases.json'), JSON.stringify(releases, null, 2));
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `count=${releases.length}\n`);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${summary.join('\n')}\n`);
console.log(summary.join('\n'));
