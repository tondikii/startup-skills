import { randomBytes, randomUUID } from 'node:crypto'

export class ApiError extends Error {
  constructor(status, code) {
    super(code)
    this.name = 'ApiError'
    this.status = status
    this.code = code
  }
}

const HOLD_MS = 300000
const MEMBER = new Set(['A', 'B'])
const STAFF = 'staff'
const ACTOR = new Set(['A', 'B', 'staff'])

export function createStore({ db, now = Date.now }) {
  db.exec('PRAGMA foreign_keys = ON')
  db.exec(`
    CREATE TABLE IF NOT EXISTS closures(
      slot_id TEXT PRIMARY KEY REFERENCES slots(id)
    ) STRICT;
    CREATE TABLE IF NOT EXISTS bookings(
      id TEXT PRIMARY KEY,
      actor TEXT NOT NULL CHECK(actor IN ('A','B')),
      key TEXT NOT NULL,
      slot_id TEXT NOT NULL REFERENCES slots(id),
      expires_at INTEGER NOT NULL,
      price INTEGER NOT NULL CHECK(price >= 0),
      status TEXT NOT NULL CHECK(status IN ('held','confirmed','expired','failed')),
      payment TEXT NOT NULL CHECK(payment IN ('none','pending','success','failure')),
      created_at INTEGER NOT NULL,
      UNIQUE(actor, key)
    ) STRICT;
    CREATE UNIQUE INDEX IF NOT EXISTS one_confirmed_per_slot ON bookings(slot_id) WHERE status = 'confirmed';
    CREATE UNIQUE INDEX IF NOT EXISTS one_held_per_slot ON bookings(slot_id) WHERE status = 'held';
    CREATE UNIQUE INDEX IF NOT EXISTS one_held_per_actor ON bookings(actor) WHERE status = 'held';
    CREATE TABLE IF NOT EXISTS charges(
      event_id TEXT PRIMARY KEY,
      booking_id TEXT NOT NULL REFERENCES bookings(id),
      amount INTEGER NOT NULL CHECK(amount >= 0),
      refunded INTEGER NOT NULL DEFAULT 0 CHECK(refunded = 0 OR refunded = amount),
      created_at INTEGER NOT NULL
    ) STRICT;
    CREATE TABLE IF NOT EXISTS sessions(
      token TEXT PRIMARY KEY,
      actor TEXT NOT NULL CHECK(actor IN ('A','B','staff')),
      created_at INTEGER NOT NULL
    ) STRICT;
    CREATE TABLE IF NOT EXISTS booking_clock(
      id INTEGER PRIMARY KEY CHECK(id = 1),
      trusted_at INTEGER NOT NULL
    ) STRICT;
  `)
  db.prepare('INSERT OR IGNORE INTO booking_clock (id, trusted_at) VALUES (1, 0)').run()

  let manualAt = null

  const stmt = {
    clockGet: db.prepare('SELECT trusted_at FROM booking_clock WHERE id = 1'),
    clockSet: db.prepare('UPDATE booking_clock SET trusted_at = ? WHERE id = 1'),
    expire: db.prepare("UPDATE bookings SET status = 'expired' WHERE status = 'held' AND expires_at <= ?"),
    slots: db.prepare('SELECT * FROM slots ORDER BY startsAt, id'),
    slot: db.prepare('SELECT * FROM slots WHERE id = ?'),
    isClosed: db.prepare('SELECT 1 AS present FROM closures WHERE slot_id = ?'),
    closeSlot: db.prepare('INSERT OR IGNORE INTO closures (slot_id) VALUES (?)'),
    reopenSlot: db.prepare('DELETE FROM closures WHERE slot_id = ?'),
    confirmedForSlot: db.prepare("SELECT id FROM bookings WHERE slot_id = ? AND status = 'confirmed' LIMIT 1"),
    heldForSlot: db.prepare("SELECT id FROM bookings WHERE slot_id = ? AND status = 'held' AND expires_at > ? LIMIT 1"),
    heldForActor: db.prepare("SELECT id FROM bookings WHERE actor = ? AND status = 'held' LIMIT 1"),
    bookingByActorKey: db.prepare('SELECT * FROM bookings WHERE actor = ? AND key = ?'),
    bookingById: db.prepare('SELECT * FROM bookings WHERE id = ?'),
    bookingByOwner: db.prepare('SELECT * FROM bookings WHERE id = ? AND actor = ?'),
    bookingsForActor: db.prepare('SELECT * FROM bookings WHERE actor = ? ORDER BY created_at DESC, rowid DESC'),
    insertBooking: db.prepare(`INSERT INTO bookings
      (id, actor, key, slot_id, expires_at, price, status, payment, created_at)
      VALUES (?, ?, ?, ?, ?, ?, 'held', 'none', ?)`),
    setPending: db.prepare("UPDATE bookings SET payment = 'pending' WHERE id = ?"),
    setPaymentSuccess: db.prepare("UPDATE bookings SET payment = 'success' WHERE id = ?"),
    setFailed: db.prepare("UPDATE bookings SET status = 'failed', payment = 'failure' WHERE id = ?"),
    confirm: db.prepare("UPDATE bookings SET status = 'confirmed', payment = 'success' WHERE id = ?"),
    chargeByEvent: db.prepare('SELECT * FROM charges WHERE event_id = ?'),
    insertCharge: db.prepare('INSERT INTO charges (event_id, booking_id, amount, refunded, created_at) VALUES (?, ?, ?, ?, ?)'),
    refundCount: db.prepare('SELECT COUNT(*) AS count FROM charges WHERE booking_id = ? AND refunded > 0'),
    insertSession: db.prepare('INSERT INTO sessions (token, actor, created_at) VALUES (?, ?, ?)'),
    deleteSession: db.prepare('DELETE FROM sessions WHERE token = ?'),
    sessionByToken: db.prepare('SELECT actor FROM sessions WHERE token = ?')
  }

  function rawNow() {
    const value = manualAt !== null ? manualAt : Number(now())
    return Number.isFinite(value) ? Math.trunc(value) : Date.now()
  }

  function trustedNow() {
    const stored = Number(stmt.clockGet.get()?.trusted_at ?? 0)
    return Math.max(stored, rawNow())
  }

  function advanceClockAndExpire() {
    const stored = Number(stmt.clockGet.get()?.trusted_at ?? 0)
    const at = Math.max(stored, rawNow())
    if (at !== stored) stmt.clockSet.run(at)
    stmt.expire.run(at)
    return at
  }

  function transaction(operation) {
    db.exec('BEGIN IMMEDIATE')
    let at
    try {
      at = advanceClockAndExpire()
    } catch (error) {
      try { db.exec('ROLLBACK') } catch {}
      throw error
    }
    db.exec('SAVEPOINT operation')
    try {
      const result = operation(at)
      db.exec('RELEASE operation')
      db.exec('COMMIT')
      return result
    } catch (error) {
      try {
        db.exec('ROLLBACK TO operation')
        db.exec('RELEASE operation')
        db.exec('COMMIT')
      } catch {
        try { db.exec('ROLLBACK') } catch {}
      }
      throw error
    }
  }

  function isClosedId(slotId) {
    return Boolean(stmt.isClosed.get(slotId))
  }

  function slotAvailable(slot, at) {
    if (!(Number(slot.startsAt) > at)) return false
    if (isClosedId(slot.id)) return false
    if (stmt.confirmedForSlot.get(slot.id)) return false
    if (stmt.heldForSlot.get(slot.id, at)) return false
    return true
  }

  function slotSnapshot(at) {
    return stmt.slots.all().map(slot => ({
      id: slot.id,
      venue: slot.venue,
      court: slot.court,
      date: slot.date,
      time: slot.time,
      price: Number(slot.price),
      closed: isClosedId(slot.id),
      available: slotAvailable(slot, at)
    }))
  }

  function bookingView(row) {
    if (!row) throw new ApiError(404, 'NOT_FOUND')
    const refunds = Number(stmt.refundCount.get(row.id)?.count ?? 0)
    return {
      id: row.id,
      slotId: row.slot_id,
      status: row.status,
      expiresAt: Number(row.expires_at),
      payment: row.payment,
      refunds
    }
  }

  function applySuccessEvent(row, eventId, at) {
    if (row.payment === 'none') return bookingView(row)
    if (stmt.chargeByEvent.get(eventId)) return bookingView(row)
    const confirms = row.status === 'held' && at < Number(row.expires_at)
    if (confirms) {
      stmt.insertCharge.run(eventId, row.id, Number(row.price), 0, at)
      stmt.confirm.run(row.id)
    } else {
      stmt.insertCharge.run(eventId, row.id, Number(row.price), Number(row.price), at)
      stmt.setPaymentSuccess.run(row.id)
    }
    return bookingView(stmt.bookingById.get(row.id))
  }

  function deliver(input, positionalEventId, positionalOutcome) {
    let bookingId, eventId, outcome
    if (input && typeof input === 'object') {
      bookingId = input.bookingId
      eventId = input.eventId
      outcome = input.outcome
    } else {
      bookingId = input
      eventId = positionalEventId
      outcome = positionalOutcome
    }
    if (eventId === undefined || eventId === null || eventId === '') eventId = bookingId
    return transaction(at => {
      const row = stmt.bookingById.get(bookingId)
      if (!row) throw new ApiError(404, 'NOT_FOUND')
      if (outcome === 'success') return applySuccessEvent(row, String(eventId), at)
      if (outcome === 'failure') {
        if (row.payment === 'none') return bookingView(row)
        if (row.status === 'held') {
          stmt.setFailed.run(row.id)
          return bookingView(stmt.bookingById.get(row.id))
        }
        return bookingView(row)
      }
      throw new ApiError(400, 'INVALID')
    })
  }

  function snapshot() {
    return transaction(at => slotSnapshot(at))
  }

  function available(slotId) {
    return transaction(at => {
      const slot = stmt.slot.get(slotId)
      return slot ? slotAvailable(slot, at) : false
    })
  }

  function time() {
    return transaction(at => at)
  }

  function login(actor, oldToken) {
    if (!ACTOR.has(actor)) throw new ApiError(400, 'INVALID')
    return transaction(at => {
      if (oldToken) stmt.deleteSession.run(oldToken)
      const token = randomBytes(32).toString('base64url')
      stmt.insertSession.run(token, actor, at)
      return token
    })
  }

  function logout(token) {
    return transaction(() => {
      if (token) stmt.deleteSession.run(token)
      return null
    })
  }

  function session(token) {
    if (!token) return null
    return stmt.sessionByToken.get(token)?.actor ?? null
  }

  function hold(actor, slotId, key) {
    if (!MEMBER.has(actor)) throw new ApiError(403, 'FORBIDDEN')
    return transaction(at => {
      const existing = stmt.bookingByActorKey.get(actor, key)
      if (existing) {
        if (existing.slot_id === slotId) return bookingView(existing)
        throw new ApiError(409, 'KEY_REUSED')
      }
      if (stmt.heldForActor.get(actor)) throw new ApiError(409, 'ACTIVE_HOLD')
      const slot = stmt.slot.get(slotId)
      if (!slot) throw new ApiError(404, 'NOT_FOUND')
      if (!(Number(slot.startsAt) > at)) throw new ApiError(409, 'UNAVAILABLE')
      if (isClosedId(slotId)) throw new ApiError(409, 'UNAVAILABLE')
      if (stmt.confirmedForSlot.get(slotId)) throw new ApiError(409, 'UNAVAILABLE')
      if (stmt.heldForSlot.get(slotId, at)) throw new ApiError(409, 'UNAVAILABLE')
      const expiresAt = Math.min(at + HOLD_MS, Number(slot.startsAt))
      const id = randomUUID()
      stmt.insertBooking.run(id, actor, key, slotId, expiresAt, Number(slot.price), at)
      return bookingView(stmt.bookingById.get(id))
    })
  }

  function listBookings(actor) {
    if (!MEMBER.has(actor)) throw new ApiError(403, 'FORBIDDEN')
    return transaction(() => stmt.bookingsForActor.all(actor).map(bookingView))
  }

  function getBooking(actor, id) {
    if (!MEMBER.has(actor)) throw new ApiError(403, 'FORBIDDEN')
    return transaction(() => {
      const row = stmt.bookingByOwner.get(id, actor)
      if (!row) throw new ApiError(404, 'NOT_FOUND')
      return bookingView(row)
    })
  }

  function pay(actor, id, outcome) {
    if (!MEMBER.has(actor)) throw new ApiError(403, 'FORBIDDEN')
    return transaction(at => {
      let row = stmt.bookingByOwner.get(id, actor)
      if (!row) throw new ApiError(404, 'NOT_FOUND')
      if (row.payment !== 'none') return bookingView(row)
      if (row.status !== 'held') throw new ApiError(409, 'EXPIRED')
      if (outcome === 'pending') {
        stmt.setPending.run(id)
        row = stmt.bookingById.get(id)
        return bookingView(row)
      }
      if (outcome === 'failure') {
        stmt.setFailed.run(id)
        row = stmt.bookingById.get(id)
        return bookingView(row)
      }
      if (outcome !== 'success') throw new ApiError(400, 'INVALID')
      stmt.setPaymentSuccess.run(id)
      row = stmt.bookingById.get(id)
      return applySuccessEvent(row, row.id, at)
    })
  }

  function setStaff(slotId, closed) {
    return transaction(at => {
      const slot = stmt.slot.get(slotId)
      if (!slot) throw new ApiError(404, 'NOT_FOUND')
      if (!(Number(slot.startsAt) > at)) throw new ApiError(409, 'UNAVAILABLE')
      const booked = Boolean(stmt.confirmedForSlot.get(slotId) || stmt.heldForSlot.get(slotId, at))
      if (booked) throw new ApiError(409, 'UNAVAILABLE')
      if (closed) stmt.closeSlot.run(slotId)
      else stmt.reopenSlot.run(slotId)
      return { slotId, closed }
    })
  }

  function setTestClock(input) {
    let next
    if (Object.prototype.hasOwnProperty.call(input, 'at')) {
      let value
      if (typeof input.at === 'number') value = input.at
      else if (typeof input.at === 'string') value = Date.parse(input.at)
      if (!Number.isFinite(value)) throw new ApiError(400, 'INVALID')
      next = Math.trunc(value)
    } else {
      const advanceMs = input.advanceMs
      if (!Number.isInteger(advanceMs) || advanceMs < 0) throw new ApiError(400, 'INVALID')
      const stored = Number(stmt.clockGet.get()?.trusted_at ?? 0)
      const base = Math.max(stored, rawNow())
      next = base + advanceMs
    }
    manualAt = next
    return transaction(at => at)
  }

  return {
    db,
    snapshot,
    available,
    time,
    deliver,
    login,
    logout,
    session,
    hold,
    listBookings,
    getBooking,
    pay,
    setStaff,
    setTestClock
  }
}
