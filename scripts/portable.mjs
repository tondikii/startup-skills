import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { check } from './check.mjs'
import { plainDirectory, roots } from './package.mjs'

const exists = p => Boolean(fs.lstatSync(p, { throwIfNoEntry: false }))

// Reject extra, edited or aliased content before moving any installed directory.
function snapshot(dir, prefix = '', files = new Map()) {
  plainDirectory(dir)
  for (const name of fs.readdirSync(dir).sort()) {
    const file = path.join(dir, name)
    const stat = fs.lstatSync(file)
    if (stat.isSymbolicLink()) throw Error('Alias: ' + file)
    if (stat.isDirectory()) {
      files.set(prefix + name + '/', '')
      snapshot(file, prefix + name + '/', files)
    } else if (stat.isFile() && stat.nlink === 1) files.set(prefix + name, fs.readFileSync(file, 'base64'))
    else throw Error('Unexpected file: ' + file)
  }
  return files
}

function inspect(dir, host) {
  const root = plainDirectory(path.join(dir, host))
  const pack = JSON.parse(fs.readFileSync(path.join(root, 'inventory.json'), 'utf8'))
  const base = plainDirectory(path.join(root, roots[host]))
  const graph = check(base, true)
  if (pack.host !== host || pack.name !== 'startup-skills' ||
      JSON.stringify(pack.skills) !== JSON.stringify([...graph.keys()].sort())) throw Error('Wrong inventory')
  const map = new Map()
  for (const [id, files] of graph) {
    const folder = path.join(base, 'skills', id)
    const content = snapshot(folder)
    if ([...content.keys()].some(name => !name.endsWith('/') && !files.has('skills/' + id + '/' + name))) {
      throw Error('Untracked file: ' + folder)
    }
    map.set(id, { folder, bytes: JSON.stringify([...content]) })
  }
  return map
}

// The previous package is also the removal receipt. No user config is needed.
export function transition(host, workspace, from, to, onMove) {
  if (!['antigravity', 'opencode'].includes(host) || (!from && !to)) throw Error('Choose a portable host and package')
  const app = plainDirectory(workspace)
  const current = from ? inspect(from, host) : new Map()
  const next = to ? inspect(to, host) : new Map()
  const ids = new Set([...current.keys(), ...next.keys()])
  const target = path.join(app, roots[host], 'skills')
  const locate = id => path.join(target, id)
  const pending = path.join(app, '.startup-skills-transition')
  if (exists(pending)) throw Error('Recover interrupted transition first: ' + pending)
  for (const prefix of ['.agents', '.agent', '.opencode', '.claude']) {
    const base = path.join(app, prefix, 'skills')
    for (const p of [path.dirname(base), base]) if (exists(p)) plainDirectory(p)
    if (!exists(base)) continue
    for (const name of fs.readdirSync(base)) {
      const id = name.toLowerCase().replace(/\.md$/, '')
      if (ids.has(id) && (base !== target || !current.has(id) || id !== name)) {
        throw Error('Conflicting skill: ' + path.join(base, name))
      }
    }
  }
  for (const [id, old] of current) {
    if (JSON.stringify([...snapshot(locate(id))]) !== old.bytes) throw Error('Modified skill: ' + id)
  }
  fs.mkdirSync(pending)
  const undo = []
  try {
    fs.mkdirSync(target, { recursive: true })
    for (const [id, entry] of next) {
      const dir = path.join(pending, 'new-' + id)
      fs.cpSync(entry.folder, dir, { recursive: true, errorOnExist: true, force: false })
      if (JSON.stringify([...snapshot(dir)]) !== entry.bytes) throw Error('Copy changed: ' + id)
    }
    function move(a, b) {
      if (exists(b)) throw Error('Occupied path: ' + b)
      fs.renameSync(a, b)
      undo.push(() => {
        if (exists(a)) throw Error('Recovery conflict: ' + a)
        fs.renameSync(b, a)
      })
      onMove?.(a, b)
    }
    for (const id of current.keys()) move(locate(id), path.join(pending, 'old-' + id))
    for (const id of next.keys()) move(path.join(pending, 'new-' + id), locate(id))
  } catch (error) {
    for (const restore of undo.reverse()) restore()
    fs.rmSync(pending, { recursive: true })
    throw error
  }
  fs.rmSync(pending, { recursive: true })
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [host, app, oldDir, newDir, extra] = process.argv.slice(2)
  if (!newDir || extra) throw Error('Usage: node scripts/portable.mjs HOST APP OLD_BUILD|- NEW_BUILD|-')
  transition(host, app, oldDir === '-' ? null : oldDir, newDir === '-' ? null : newDir)
}
