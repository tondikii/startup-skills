import assert from 'node:assert/strict';
import { cp, mkdir, mkdtemp, readFile, readdir, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';
import { checkSource } from '../scripts/check-source.mjs';
import { packageSkills } from '../scripts/package-skills.mjs';

const sourceRoot = fileURLToPath(new URL('../', import.meta.url));
const names = [
  'architecture', 'backend-engineering', 'code-review', 'debugging', 'frontend-engineering',
  'onboarding', 'planning', 'product-discovery', 'qa-engineering', 'scaffold', 'start', 'ui-ux-design',
];

async function workspace(t) {
  const root = await mkdtemp(join(tmpdir(), 'startup-package-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  return root;
}

test('installs twelve portable skills without editing canonical Markdown', async t => {
  const outputRoot = join(await workspace(t), '.agents', 'skills');
  const src = join(sourceRoot, 'skills', 'start', 'SKILL.md');
  const before = await readFile(src, 'utf8');
  await packageSkills({ sourceRoot, outputRoot, host: 'opencode' });
  assert.deepEqual((await readdir(outputRoot)).sort(), names);
  assert.equal(await readFile(src, 'utf8'), before);
  assert.match(await readFile(join(outputRoot, 'start', 'SKILL.md'), 'utf8'), /support\/references\/workflow\.md/);
  assert.match(await readFile(join(outputRoot, 'frontend-engineering', 'SKILL.md'), 'utf8'), /opencode\/autoinvoke: false/);
});

test('single-skill-install-resolves-assets after copying away from its package', async t => {
  const root = await workspace(t);
  const outputRoot = join(root, 'package');
  await packageSkills({ sourceRoot, outputRoot, host: 'antigravity', skillId: 'product-discovery' });
  assert.deepEqual(await readdir(outputRoot), ['product-discovery']);
  const clean = join(root, 'clean');
  await cp(join(outputRoot, 'product-discovery'), join(clean, 'skills', 'product-discovery'), { recursive: true });
  assert.deepEqual(checkSource(clean, { expectedIds: ['product-discovery'] }), []);
});

test('ships native plugin metadata and available Codex start invocation', async t => {
  const root = await workspace(t);
  const codex = join(root, 'codex');
  const claude = join(root, 'claude');
  await Promise.all([
    packageSkills({ sourceRoot, outputRoot: codex, host: 'codex' }),
    packageSkills({ sourceRoot, outputRoot: claude, host: 'claude' }),
  ]);
  const codexMeta = JSON.parse(await readFile(join(codex, '.codex-plugin', 'plugin.json')));
  const claudeMeta = JSON.parse(await readFile(join(claude, '.claude-plugin', 'plugin.json')));
  assert.equal(codexMeta.name, 'startup-skills');
  assert.equal(codexMeta.version, claudeMeta.version);
  assert.match(await readFile(join(codex, 'skills', 'start', 'agents', 'openai.yaml'), 'utf8'), /allow_implicit_invocation: true/);
  assert.match(await readFile(join(codex, 'skills', 'frontend-engineering', 'agents', 'openai.yaml'), 'utf8'), /allow_implicit_invocation: false/);
  assert.deepEqual(checkSource(codex, { expectedIds: names }), []);
  assert.deepEqual(checkSource(claude, { expectedIds: names }), []);
});

test('reports a missing dependency before creating an output directory', async t => {
  const root = await workspace(t);
  const src = join(root, 'src');
  const skill = join(src, 'skills', 'start', 'SKILL.md');
  await mkdir(dirname(skill), { recursive: true });
  await writeFile(skill, '---\nname: start\ndescription: Sample skill.\n---\n[missing](../../references/missing.md)');
  const outputRoot = join(root, 'dest');
  await assert.rejects(packageSkills({ sourceRoot: src, outputRoot, skillId: 'start' }), /start.*missing\.md/);
  assert.deepEqual(await readdir(root), ['src']);
});

test('rejects a nonempty destination without modifying it', async t => {
  const outputRoot = await workspace(t);
  const keep = join(outputRoot, 'keep.txt');
  await writeFile(keep, 'keep');
  await assert.rejects(packageSkills({ sourceRoot, outputRoot }), /empty|exists/i);
  assert.equal(await readFile(keep, 'utf8'), 'keep');
});

test('rejects linked assets outside the source root', async t => {
  const root = await workspace(t);
  const src = join(root, 'src');
  const skill = join(src, 'skills', 'start', 'SKILL.md');
  await mkdir(dirname(skill), { recursive: true });
  await writeFile(join(root, 'outside.md'), '# Outside');
  await writeFile(skill, '---\nname: start\ndescription: Sample skill.\n---\n[outside](../../../outside.md)');
  await assert.rejects(packageSkills({ sourceRoot: src, outputRoot: join(root, 'dest'), skillId: 'start' }), /outside the source root/);
});

test('rejects a destination alias that would write into canonical skills', async t => {
  const root = await workspace(t);
  const src = join(root, 'src');
  const skill = join(src, 'skills', 'start', 'SKILL.md');
  await mkdir(dirname(skill), { recursive: true });
  await writeFile(skill, '---\nname: start\ndescription: Sample skill.\n---\n# Start');
  const alias = join(root, 'alias');
  try {
    await symlink(join(src, 'skills'), alias, process.platform === 'win32' ? 'junction' : 'dir');
  } catch (error) {
    if (!['EPERM', 'EACCES', 'ENOSYS'].includes(error.code)) throw error;
    t.skip('Creating a directory alias is unavailable in this environment');
    return;
  }
  await assert.rejects(packageSkills({ sourceRoot: src, outputRoot: join(alias, 'new-release') }), /separate from canonical/);
  assert.deepEqual(await readdir(join(src, 'skills')), ['start']);
});
