import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { check } from './check.mjs'

export const version = '1.0.0-rc.1'
const plugin = 'startup-skills'
const market = 'startup-local'
const description = 'Coordinate discovery, design, engineering and verification for web and mobile applications.'
export const roots = {
  codex: 'plugins/startup-skills',
  claude: 'plugins/startup-skills',
  antigravity: '.agents',
  opencode: '.opencode',
  universal: '.'
}

export function plainDirectory(input) {
  const p = path.resolve(input)
  for (let item = p; ; item = path.dirname(item)) {
    const stat = fs.lstatSync(item)
    if (!stat.isDirectory() || stat.isSymbolicLink() || path.relative(fs.realpathSync.native(item), item)) {
      throw Error('Directory alias or wrong type: ' + item)
    }
    if (item === path.dirname(item)) return p
  }
}

function create(file, content) {
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, content, { flag: 'wx' })
}

function writeGuide(base, ids) {
  const entry = ids.includes('start') ? 'start' : ids[0]
  const lines = [
    '# startup-skills',
    '',
    'Work in the target application. Begin with [' + entry + '](skills/' + entry + '/SKILL.md) or the requested specialist.',
    'Load only the skills needed for the task. Resolve each link relative to the file containing it.',
    'Use the links below when native skill invocation is unavailable. Work sequentially unless delegation is available and authorized.',
    'Ask for missing files by path. Report any checks you cannot run.',
    ''
  ]
  for (const id of ids) {
    const file = 'skills/' + id + '/SKILL.md'
    const body = fs.readFileSync(path.join(base, file), 'utf8')
    const description = body.match(/^description: (.+)$/m)[1]
    lines.push('- [' + id + '](' + file + ') — ' + description)
  }
  create(path.join(base, 'START.md'), lines.join('\n') + '\n')
}

function metadata(host, directory, ids, tag) {
  const save = (rel, value) => create(path.join(directory, rel), JSON.stringify(value, null, 2) + '\n')
  const manifest = { name: plugin, version: tag, description }
  const source = './plugins/' + plugin
  save('inventory.json', { host, name: plugin, version: tag, skills: ids })
  if (host === 'codex') {
    save('.agents/plugins/marketplace.json', { name: market, plugins: [{
      name: plugin, source: { source: 'local', path: source },
      policy: { installation: 'AVAILABLE', authentication: 'ON_INSTALL' }, category: 'Productivity'
    }] })
    save(source + '/.codex-plugin/plugin.json', { ...manifest, skills: './skills/' })
  }
  if (host === 'claude') {
    save('.claude-plugin/marketplace.json', { name: market, owner: { name: plugin },
      plugins: [{ name: plugin, source, description }] })
    save(source + '/.claude-plugin/plugin.json', manifest)
  }
}

// Keep relative paths under the skill. Move repository-level resources beside
// the local references so standalone hosts never have to read a parent folder.
function local(id, file) {
  return file.startsWith('references/') ? 'shared/' + file : file.slice(('skills/' + id + '/').length)
}

function render(source, id, file) {
  const p = path.posix
  return fs.readFileSync(path.join(source, file), 'utf8').replaceAll('\r\n', '\n')
    .replace(/(\[[^\]\n]*\]\()([^#)\n]+)(?=[#)])/g, (whole, prefix, target) => {
      if (/^https?:/.test(target)) return whole
      const to = p.join(p.dirname(file), target)
      if (!to.startsWith('references/')) return whole
      return prefix + p.relative(p.dirname(local(id, file)), local(id, to))
    })
}

export function build(source, output, { only, partial = false, tag = version, beforePublish } = {}) {
  const src = plainDirectory(source)
  const dest = path.resolve(output)
  const parent = plainDirectory(path.dirname(dest))
  if (fs.lstatSync(dest, { throwIfNoEntry: false })) throw Error('Destination exists: ' + dest)
  const rel = path.relative(src, dest)
  if (!rel.startsWith('..' + path.sep) && !path.isAbsolute(rel) && !/^(work|dist)[\\/]/.test(rel)) {
    throw Error('Inside source: use work/ or dist/')
  }
  const graph = check(src, partial)
  if (only && !graph.has(only)) throw Error('Unknown skill: ' + only)
  const chosen = only ? [only] : [...graph.keys()].sort()
  const stage = fs.mkdtempSync(path.join(parent, '.startup-build-'))
  try {
    for (const [host, subdir] of Object.entries(roots)) {
      const hostDir = path.join(stage, host)
      const base = path.join(hostDir, subdir)
      metadata(host, hostDir, chosen, tag)
      for (const id of chosen) {
        for (const file of graph.get(id)) {
          create(path.join(base, 'skills', id, local(id, file)), render(src, id, file))
        }
      }
      if (host === 'universal') writeGuide(base, chosen)
      const result = check(base, partial || Boolean(only))
      for (const id of chosen) {
        const files = result.get(id)
        if (files.size !== graph.get(id).size || [...graph.get(id)].some(file =>
          !files.has('skills/' + id + '/' + local(id, file)))) throw Error('Inventory mismatch: ' + id)
      }
    }
    beforePublish?.(stage)
    if (fs.lstatSync(dest, { throwIfNoEntry: false })) throw Error('Destination changed')
    fs.renameSync(stage, dest)
  } finally {
    if (fs.existsSync(stage)) fs.rmSync(stage, { recursive: true })
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2)
  const [out, only, extra] = args.filter(a => a !== '--partial')
  if (!out || extra || only === '') throw Error('Usage: node scripts/package.mjs NEW_DIRECTORY [SKILL_ID] [--partial]')
  build('.', out, { only, partial: args.includes('--partial') })
  console.log(version, path.resolve(out))
}
