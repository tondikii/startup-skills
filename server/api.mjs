import { ApiError, createStore } from './store.mjs'

const UUID_V4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
const BODY_LIMIT = 262144

function parseCookies(header) {
  const out = {}
  if (!header) return out
  for (const part of String(header).split(';')) {
    const index = part.indexOf('=')
    if (index < 0) continue
    const name = part.slice(0, index).trim()
    const value = part.slice(index + 1).trim()
    if (name) out[name] = value
  }
  return out
}

function invalid() {
  return new ApiError(400, 'INVALID')
}

function textField(value, max = 512) {
  if (typeof value !== 'string' || value.length === 0 || value.length > max) throw invalid()
  return value
}

function objectField(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw invalid()
  return value
}

function expectFields(value, required, optional = []) {
  const object = objectField(value)
  const allowed = new Set([...required, ...optional])
  const keys = Object.keys(object)
  for (const key of keys) {
    if (!allowed.has(key)) throw invalid()
  }
  for (const key of required) {
    if (!Object.prototype.hasOwnProperty.call(object, key)) throw invalid()
  }
  return object
}

function readJson(req) {
  const type = String(req.headers['content-type'] || '').split(';')[0].trim().toLowerCase()
  if (type !== 'application/json') return Promise.reject(invalid())
  return new Promise((resolve, reject) => {
    let size = 0
    let rejected = false
    const chunks = []
    req.on('data', chunk => {
      if (rejected) return
      size += chunk.length
      if (size > BODY_LIMIT) {
        rejected = true
        reject(invalid())
        return
      }
      chunks.push(chunk)
    })
    req.on('end', () => {
      if (rejected) return
      try {
        const value = JSON.parse(Buffer.concat(chunks).toString('utf8'))
        resolve(objectField(value))
      } catch {
        reject(invalid())
      }
    })
    req.on('error', () => {
      if (!rejected) reject(invalid())
    })
  })
}

export function install({ db, now = Date.now, testControls = false } = {}) {
  const store = createStore({ db, now })

  function currentTime() {
    try {
      return store.time()
    } catch {
      return Date.now()
    }
  }

  function sendJson(res, status, value) {
    if (res.writableEnded) return
    if (!res.headersSent) {
      res.setHeader('Cache-Control', 'no-store')
      res.setHeader('X-Server-Time', String(currentTime()))
      res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' })
    }
    res.end(JSON.stringify(value))
  }

  function cookieToken(req) {
    const value = parseCookies(req.headers.cookie).rally
    return typeof value === 'string' && value.length > 0 ? value : null
  }

  function setSessionCookie(res, token) {
    res.setHeader('Set-Cookie', `rally=${token}; HttpOnly; SameSite=Strict; Path=/`)
  }

  function clearSessionCookie(res) {
    res.setHeader('Set-Cookie', 'rally=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0')
  }

  function sessionActor(req) {
    return store.session(cookieToken(req))
  }

  function requireMember(req) {
    const actor = sessionActor(req)
    if (!actor) throw new ApiError(401, 'AUTH_REQUIRED')
    if (actor === 'staff') throw new ApiError(403, 'FORBIDDEN')
    return actor
  }

  function requireStaff(req) {
    const actor = sessionActor(req)
    if (!actor) throw new ApiError(401, 'AUTH_REQUIRED')
    if (actor !== 'staff') throw new ApiError(403, 'FORBIDDEN')
    return actor
  }

  async function handle(req, res) {
    res.setHeader('X-Server-Time', String(currentTime()))
    const method = String(req.method || 'GET').toUpperCase()
    const path = String(req.url || '').split('?')[0]
    try {
      if (path === '/api/time' && method === 'GET') {
        return sendJson(res, 200, { now: store.time() })
      }
      if (path === '/api/session' && method === 'GET') {
        return sendJson(res, 200, { actor: sessionActor(req) })
      }
      if (path === '/api/login' && method === 'POST') {
        const body = expectFields(await readJson(req), ['actor'])
        if (body.actor !== 'A' && body.actor !== 'B' && body.actor !== 'staff') throw invalid()
        const token = store.login(body.actor, cookieToken(req))
        setSessionCookie(res, token)
        return sendJson(res, 200, { actor: body.actor })
      }
      if (path === '/api/logout' && method === 'POST') {
        expectFields(await readJson(req), [])
        store.logout(cookieToken(req))
        clearSessionCookie(res)
        return sendJson(res, 200, { actor: null })
      }
      if (path === '/api/holds' && method === 'POST') {
        const actor = requireMember(req)
        const body = expectFields(await readJson(req), ['slotId', 'key'])
        const slotId = textField(body.slotId, 128)
        if (typeof body.key !== 'string' || !UUID_V4.test(body.key)) throw invalid()
        const booking = store.hold(actor, slotId, body.key)
        return sendJson(res, 200, { booking })
      }
      if (path === '/api/bookings' && method === 'GET') {
        const actor = requireMember(req)
        return sendJson(res, 200, { bookings: store.listBookings(actor) })
      }
      const bookingMatch = path.match(/^\/api\/bookings\/([^/]+)$/)
      if (bookingMatch && method === 'GET') {
        const actor = requireMember(req)
        let id
        try {
          id = decodeURIComponent(bookingMatch[1])
        } catch {
          throw new ApiError(404, 'NOT_FOUND')
        }
        const booking = store.getBooking(actor, id)
        return sendJson(res, 200, { booking })
      }
      if (path === '/api/pay' && method === 'POST') {
        const actor = requireMember(req)
        const body = expectFields(await readJson(req), ['id', 'outcome'])
        const id = textField(body.id, 512)
        if (!['success', 'failure', 'pending'].includes(body.outcome)) throw invalid()
        const booking = store.pay(actor, id, body.outcome)
        return sendJson(res, 200, { booking })
      }
      if (path === '/api/staff' && method === 'POST') {
        requireStaff(req)
        const body = expectFields(await readJson(req), ['slotId', 'closed'])
        const slotId = textField(body.slotId, 128)
        if (typeof body.closed !== 'boolean') throw invalid()
        const result = store.setStaff(slotId, body.closed)
        return sendJson(res, 200, result)
      }
      if (testControls && path === '/api/test/clock' && method === 'POST') {
        const body = objectField(await readJson(req))
        const keys = Object.keys(body)
        if (keys.length !== 1 || !['at', 'advanceMs'].includes(keys[0])) throw invalid()
        const nowValue = store.setTestClock(body)
        return sendJson(res, 200, { now: nowValue })
      }
      if (testControls && path === '/api/test/payments' && method === 'POST') {
        const body = expectFields(await readJson(req), ['bookingId', 'outcome'], ['eventId'])
        const bookingId = textField(body.bookingId, 512)
        if (!['success', 'failure'].includes(body.outcome)) throw invalid()
        let eventId = bookingId
        if (body.eventId !== undefined) eventId = textField(body.eventId, 512)
        const booking = store.deliver({ bookingId, eventId, outcome: body.outcome })
        return sendJson(res, 200, { booking })
      }
      throw new ApiError(404, 'NOT_FOUND')
    } catch (error) {
      if (res.headersSent) {
        res.destroy()
        return
      }
      if (error instanceof ApiError) {
        return sendJson(res, error.status, { code: error.code })
      }
      return sendJson(res, 500, { code: 'INTERNAL' })
    }
  }

  return {
    handle,
    available: store.available,
    deliver: store.deliver,
    snapshot: store.snapshot,
    time: store.time
  }
}
