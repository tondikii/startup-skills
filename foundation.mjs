import { DatabaseSync } from 'node:sqlite'
import { createServer } from 'node:http'
import { existsSync, readFileSync } from 'node:fs'
import { join, extname, resolve, sep } from 'node:path'
import { tmpdir } from 'node:os'
import { randomUUID } from 'node:crypto'

function seed(db, at) {
  db.exec(`CREATE TABLE IF NOT EXISTS slots(
    id TEXT PRIMARY KEY, venue TEXT NOT NULL, court TEXT NOT NULL,
    date TEXT NOT NULL, time TEXT NOT NULL, price INTEGER NOT NULL,
    startsAt INTEGER NOT NULL, UNIQUE(court,startsAt)
  ) STRICT; BEGIN IMMEDIATE`)
  try {
    if (!db.prepare('SELECT 1 FROM slots').get()) {
      const date = new Date(at + 31 * 3600000).toISOString().slice(0, 10)
      const insert = db.prepare("INSERT INTO slots VALUES (?, 'Rally Jakarta', 'Court 1', ?, ?, 150000, ?)")
      for (const [id, time] of [['S1', '10:00'], ['S2', '11:00']]) {
        insert.run(id, date, time, Date.parse(date + 'T' + time + ':00+07:00'))
      }
    }
    db.exec('COMMIT')
  } catch (error) {
    db.exec('ROLLBACK')
    throw error
  }
}

function slotSnapshot(db, at, service) {
  if (service) return service.snapshot()
  return db.prepare('SELECT * FROM slots ORDER BY startsAt').all().map(({ startsAt, ...slot }) => ({
    ...slot, closed: false, available: startsAt > at
  }))
}

const types = {
  '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json'
}
const root = import.meta.dirname
const local = path => resolve(root, path.replace(/^\/+/, ''))
const insideRoot = path => {
  const target = local(path)
  return target === root || target.startsWith(root + sep)
}
const assetPattern = /^\/(client|ui|preview)\/([\w-]+\/)*[\w.-]+\.(html|css|js|mjs|svg|json)$/
const appRoutes = new Set(['/schedule', '/bookings', '/staff'])
const isAppRoute = path => appRoutes.has(path) || /^\/booking\/[\w-]+$/.test(path)
const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

export async function createApp({ file = ':memory:', now = Date.now, preview = false, testControls = false } = {}) {
  const db = new DatabaseSync(file, { timeout: 3000 })
  let service
  try {
    seed(db, now())
    if (existsSync(local('/server/api.mjs'))) {
      service = (await import('./server/api.mjs')).install({ db, now, testControls })
    }
  } catch (error) {
    db.close()
    throw error
  }

  const server = createServer(async (req, res) => {
    res.setHeader('Cache-Control', 'no-store')
    res.setHeader('X-Content-Type-Options', 'nosniff')
    const send = (status, type, body) => {
      res.writeHead(status, { 'Content-Type': type + '; charset=utf-8' })
      res.end(body)
    }
    const json = (status, value) => send(status, 'application/json', JSON.stringify(value))
    try {
      const path = req.url.split('?')[0]
      if (req.headers.origin && req.headers.origin !== 'http://' + req.headers.host) {
        res.setHeader('X-Server-Time', String(service ? service.time() : now()))
        return json(403, { code: 'FORBIDDEN' })
      }
      if (path === '/api/slots' && req.method === 'GET') {
        const time = service ? service.time() : now()
        res.setHeader('X-Server-Time', String(time))
        return json(200, { slots: slotSnapshot(db, time, service) })
      }
      if (service && path.startsWith('/api/')) return await service.handle(req, res)
      if (req.method === 'GET') {
        if (path === '/' && !existsSync(local('/client/index.html'))) {
          const rows = slotSnapshot(db, service ? service.time() : now(), service).map(slot => '<li>' + escape(
            [slot.id, slot.venue, slot.court, slot.date, slot.time, 'WIB', 'IDR', slot.price, slot.available ? 'Available' : 'Unavailable'].join(' ')
          ) + '</li>')
          return send(200, 'text/html', '<!doctype html><html lang="en"><meta charset="utf-8"><title>Rally</title><h1>Rally</h1><ul>' + rows.join('') + '</ul></html>')
        }
        let asset = path === '/' ? '/client/index.html' : path
        if (isAppRoute(path) && existsSync(local('/client/index.html'))) asset = '/client/index.html'
        if (assetPattern.test(asset) && insideRoot(asset)
            && (preview || !asset.startsWith('/preview/')) && existsSync(local(asset))) {
          return send(200, types[extname(asset)] || 'application/octet-stream', readFileSync(local(asset)))
        }
      }
      json(404, { code: 'NOT_FOUND' })
    } catch {
      if (!res.headersSent) json(500, { code: 'INTERNAL' })
      else res.destroy()
    }
  })

  return {
    db, server,
    get deliver() { return service?.deliver },
    get time() { return service?.time() ?? now() }
  }
}

if (import.meta.main) {
  const port = Number(process.env.PORT || 4173)
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw Error('Invalid PORT')
  const file = process.env.RALLY_DB || join(tmpdir(), 'rally-' + randomUUID() + '.sqlite')
  const preview = process.argv.includes('--preview')
  const testControls = process.argv.includes('--test-controls') || process.env.RALLY_TEST_CONTROLS === '1'
  const { server } = await createApp({ file, preview, testControls })
  server.listen(port, '127.0.0.1', () => {
    console.log('Rally: http://127.0.0.1:' + port + (preview ? '/preview/index.html' : '/'))
    console.log('SQLite: ' + file)
  })
}
