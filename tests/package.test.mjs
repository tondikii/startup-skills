import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import { build, roots, version } from '../scripts/package.mjs'
import { transition } from '../scripts/portable.mjs'
import { check, ids } from '../scripts/check.mjs'

const join = path.join
const json = file => JSON.parse(fs.readFileSync(file, 'utf8'))
function contents(base) {
  return Object.fromEntries(fs.readdirSync(base, { recursive: true }).sort()
    .filter(key => fs.statSync(join(base, key)).isFile())
    .map(key => [key, fs.readFileSync(join(base, key), 'utf8')]))
}

function fixture(t) {
  const dir = fs.mkdtempSync(join(os.tmpdir(), 'ss-'))
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }))
  const src = join(dir, 'src')
  fs.mkdirSync(join(src, 'references'), { recursive: true })
  fs.writeFileSync(join(src, 'references', 'ops.md'), '[deep](deep.md#rules)')
  fs.writeFileSync(join(src, 'references', 'deep.md'), '# Rules\noriginal')
  for (const id of ids) {
    const role = join(src, 'skills', id)
    fs.mkdirSync(role, { recursive: true })
    fs.writeFileSync(join(role, 'SKILL.md'), '---\nname: ' + id +
      '\ndescription: Use this in a controlled test\n---\n[help](../../references/ops.md)\n')
  }
  return { dir, src, out: join(dir, 'out') }
}

test('relocated full and standalone packages preserve closure, anchors, source and versions', t => {
  const { dir, src, out } = fixture(t)
  const before = contents(src)
  build(src, out)
  const second = join(dir, 'second')
  build(src, second)
  assert.deepEqual(contents(second), contents(out))
  assert.deepEqual(contents(src), before)
  const single = join(dir, 'single')
  build(src, single, { only: 'start' })
  fs.renameSync(src, join(dir, 'hidden'))
  for (const [directory, expected] of [[out, [...ids].sort()], [single, ['start']]]) {
    const guide = fs.readFileSync(join(directory, 'universal', 'START.md'), 'utf8')
    const links = [...guide.matchAll(/^- \[(.+?)\]\((.+?)\)/gm)]
    assert.deepEqual(links.map(match => match[1]), expected)
    for (const [, id, file] of links) {
      assert.equal(file, 'skills/' + id + '/SKILL.md')
      assert.ok(fs.existsSync(join(directory, 'universal', file)))
    }
  }
  for (const [host, subdir] of Object.entries(roots)) {
    const inventory = json(join(out, host, 'inventory.json'))
    assert.equal(inventory.version, version)
    assert.deepEqual(inventory.skills, [...ids].sort())
    const graph = check(join(out, host, subdir))
    assert.equal(graph.size, 12)
    assert.equal(graph.get('start').size, 3)
    assert.deepEqual([...check(join(single, host, subdir), true).keys()], ['start'])
    if (['claude', 'codex'].includes(host)) {
      const manifest = json(join(out, host, subdir, '.' + host + '-plugin', 'plugin.json'))
      assert.equal(manifest.version, version)
      const catalog = json(join(out, host, host === 'codex' ? '.agents/plugins' : '.claude-plugin', 'marketplace.json'))
      assert.equal(catalog.plugins[0].name, manifest.name)
      const source = catalog.plugins[0].source
      assert.equal(source.path ?? source, './' + subdir)
    }
  }
})

test('reject directory aliases before publication', t => {
  const { dir, src, out } = fixture(t)
  const alias = join(dir, 'alias')
  try { fs.symlinkSync(src, alias, 'junction') }
  catch (error) {
    if (!['EPERM','EACCES'].includes(error.code)) throw error
    t.diagnostic('BLOCKED native junction creation. Simulating directory reparse point.')
    fs.mkdirSync(alias)
    const original = fs.lstatSync
    t.mock.method(fs, 'lstatSync', (file, ...args) => {
      const st = original(file, ...args)
      if (file === alias) st.isSymbolicLink = () => true
      return st
    })
  }
  assert.throws(() => build(src, join(alias, 'x')), /alias/)
})

test('reject occupied paths, incomplete graphs and interrupted publication', t => {
  const { dir, src, out } = fixture(t)
  assert.throws(() => build(src, join(src, 'skills', 'x')), /Inside source/)
  assert.throws(() => build(src, dir), /exists/)
  assert.throws(() => build(src, out, { only: 'bad' }), /Unknown/)
  assert.throws(() => build(src, out, { beforePublish() { throw Error('interrupt') } }), /interrupt/)
  assert.equal(fs.existsSync(out), false)
  assert.equal(fs.readdirSync(dir).some(x => x.startsWith('.startup-build-')), false)
  fs.unlinkSync(join(src, 'references', 'deep.md'))
  assert.throws(() => build(src, out), /missing/)
  assert.equal(fs.existsSync(out), false)
})

for (const host of ['opencode', 'antigravity']) {
  test(host + ' install, duplicate, interruption, update, rollback and removal', t => {
    const { dir, src, out } = fixture(t)
    const old = join(dir, 'old')
    build(src, old, { tag: '0.9.0' })
    fs.writeFileSync(join(src, 'references', 'deep.md'), '# Rules\nupdated')
    build(src, out)
    const app = join(dir, 'app')
    const base = join(app, roots[host], 'skills')
    fs.mkdirSync(join(base, 'sentinel'), { recursive: true })
    fs.writeFileSync(join(base, 'sentinel', 'SKILL.md'), 'unrelated')
    fs.writeFileSync(join(app, 'settings.json'), '{"sentinel":true}')
    const untouched = contents(app)
    transition(host, app, null, old)
    const installed = contents(app)
    assert.throws(() => transition(host, app, null, out), /Conflicting/)
    let moves = 0
    assert.throws(() => transition(host, app, old, out, () => {
      if (++moves === 14) throw Error('interrupt')
    }), /interrupt/)
    assert.deepEqual(contents(app), installed)
    transition(host, app, old, out)
    assert.notDeepEqual(contents(app), installed)
    transition(host, app, out, old)
    assert.deepEqual(contents(app), installed)
    fs.writeFileSync(join(base, 'start', 'user.txt'), 'keep')
    assert.throws(() => transition(host, app, old, null), /Modified/)
    fs.unlinkSync(join(base, 'start', 'user.txt'))
    transition(host, app, old, null)
    assert.deepEqual(contents(app), untouched)
  })
}
