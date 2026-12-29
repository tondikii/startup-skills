import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { randomUUID } from 'node:crypto'
import { createApp } from '../foundation.mjs'

export const SEED_TIME = Date.parse('2026-12-29T02:00:00Z')

export function makeTempDb(label = 'scenario') {
  const dir = mkdtempSync(join(tmpdir(), `rally-${label}-`))
  return {
    dir,
    file: join(dir, 'rally.sqlite'),
    cleanup() {
      rmSync(dir, { recursive: true, force: true })
    }
  }
}

export async function startServer({ file = ':memory:', startAt = SEED_TIME, clock, testControls = false, preview = false } = {}) {
  const shared = clock ?? { current: startAt }
  const app = await createApp({ file, now: () => shared.current, preview, testControls })
  await new Promise((resolve, reject) => {
    app.server.once('error', reject)
    app.server.listen(0, '127.0.0.1', resolve)
  })
  const base = 'http://127.0.0.1:' + app.server.address().port
  return {
    ...app,
    base,
    clock: shared,
    async close() {
      await new Promise(resolve => {
        app.server.close(() => resolve())
        app.server.closeAllConnections?.()
      })
      try { app.db.close() } catch {}
    }
  }
}

export async function withFreshServer(label, fn, { startAt = SEED_TIME, testControls = true } = {}) {
  const temp = makeTempDb(label)
  const clock = { current: startAt }
  const server = await startServer({ file: temp.file, clock, testControls })
  try {
    return await fn({ server, clock, file: temp.file })
  } finally {
    await server.close()
    temp.cleanup()
  }
}

export function createClient(base) {
  const cookies = new Map()

  async function request(method, path, options = {}) {
    const headers = { ...(options.headers || {}) }
    if (cookies.size) {
      headers.Cookie = [...cookies.entries()].map(([name, value]) => `${name}=${value}`).join('; ')
    }
    let payload
    if (options.rawBody !== undefined) {
      payload = options.rawBody
      if (options.contentType) headers['Content-Type'] = options.contentType
    } else if (options.body !== undefined) {
      payload = JSON.stringify(options.body)
      headers['Content-Type'] = options.contentType ?? 'application/json'
    }
    const response = await fetch(base + path, { method, headers, body: payload, redirect: 'manual' })
    const setCookies = typeof response.headers.getSetCookie === 'function'
      ? response.headers.getSetCookie()
      : (response.headers.get('set-cookie') ? [response.headers.get('set-cookie')] : [])
    for (const raw of setCookies) {
      const pair = raw.split(';')[0]
      const index = pair.indexOf('=')
      if (index < 0) continue
      const name = pair.slice(0, index).trim()
      const value = pair.slice(index + 1).trim()
      if (!value || /max-age=0/i.test(raw)) cookies.delete(name)
      else cookies.set(name, value)
    }
    const text = await response.text()
    let data = null
    try { data = text ? JSON.parse(text) : null } catch { data = text }
    return { status: response.status, ok: response.ok, data, headers: response.headers, setCookies, text }
  }

  const client = {
    cookies,
    request,
    get: (path, options) => request('GET', path, options),
    post: (path, body, options = {}) => request('POST', path, { ...options, body }),
    cookieHeader() {
      return [...cookies.entries()].map(([name, value]) => `${name}=${value}`).join('; ')
    }
  }

  client.login = async actor => {
    const response = await client.post('/api/login', { actor })
    assert.equal(response.status, 200, `login ${actor}: ${response.text}`)
    assert.equal(response.data.actor, actor)
    return response
  }

  client.logout = async () => {
    const response = await client.post('/api/logout', {})
    assert.equal(response.status, 200)
    assert.equal(response.data.actor, null)
    return response
  }

  return client
}

export function startsAt(slot) {
  return Date.parse(`${slot.date}T${slot.time}:00+07:00`)
}

export async function slotsOf(client) {
  const response = await client.get('/api/slots')
  assert.equal(response.status, 200, `slots: ${response.text}`)
  assert.ok(Array.isArray(response.data.slots))
  return response.data.slots
}

export function key() {
  return randomUUID()
}

export function chargeRows(db) {
  return db.prepare('SELECT event_id, booking_id, amount, refunded FROM charges ORDER BY created_at, event_id').all()
}

export async function scenarioConcurrentRaceAndCap() {
  const temp = makeTempDb('race')
  const clock = { current: SEED_TIME }
  let serverA
  let serverB
  let capServer
  const capTemp = makeTempDb('cap')
  try {
    serverA = await startServer({ file: temp.file, clock, testControls: true })
    serverB = await startServer({ file: temp.file, clock, testControls: true })
    const a = createClient(serverA.base)
    const b = createClient(serverB.base)
    await a.login('A')
    await b.login('B')
    const slots = await slotsOf(a)
    const s1 = slots.find(slot => slot.id === 'S1')
    const s2 = slots.find(slot => slot.id === 'S2')
    const s1Start = startsAt(s1)
    assert.ok(s2 && s2.time === '11:00')
    clock.current = s1Start - 3600000

    const keyA = key()
    const keyB = key()
    const [ra, rb] = await Promise.all([
      a.post('/api/holds', { slotId: 'S1', key: keyA }),
      b.post('/api/holds', { slotId: 'S1', key: keyB })
    ])
    assert.deepEqual([ra.status, rb.status].sort((x, y) => x - y), [200, 409])
    const winner = ra.status === 200
      ? { actor: 'A', client: a, response: ra, attemptKey: keyA }
      : { actor: 'B', client: b, response: rb, attemptKey: keyB }
    const loser = ra.status === 409 ? ra : rb
    assert.equal(loser.data.code, 'UNAVAILABLE')
    const booking = winner.response.data.booking
    assert.deepEqual(Object.keys(booking).sort(), ['expiresAt', 'id', 'payment', 'refunds', 'slotId', 'status'])
    assert.equal(booking.slotId, 'S1')
    assert.equal(booking.status, 'held')
    assert.equal(booking.payment, 'none')
    assert.equal(booking.refunds, 0)
    assert.equal(booking.expiresAt, clock.current + 300000)

    const rows = serverA.db.prepare('SELECT actor, slot_id, status FROM bookings').all()
    assert.equal(rows.length, 1)
    assert.equal(rows[0].actor, winner.actor)
    assert.equal(rows[0].slot_id, 'S1')
    assert.equal(rows[0].status, 'held')

    clock.current += 60000
    const replay = await winner.client.post('/api/holds', { slotId: 'S1', key: winner.attemptKey })
    assert.equal(replay.status, 200)
    assert.deepEqual(replay.data.booking, booking)

    const reused = await winner.client.post('/api/holds', { slotId: 'S2', key: winner.attemptKey })
    assert.equal(reused.status, 409)
    assert.equal(reused.data.code, 'KEY_REUSED')

    const parallel = await winner.client.post('/api/holds', { slotId: 'S2', key: key() })
    assert.equal(parallel.status, 409)
    assert.equal(parallel.data.code, 'ACTIVE_HOLD')

    const snapshot = await slotsOf(b)
    assert.equal(snapshot.find(slot => slot.id === 'S1').available, false)
    assert.equal(snapshot.find(slot => slot.id === 'S2').available, true)

    const capClock = { current: SEED_TIME }
    capServer = await startServer({ file: capTemp.file, clock: capClock, testControls: true })
    const a2 = createClient(capServer.base)
    await a2.login('A')
    const capSlots = await slotsOf(a2)
    const capStart = startsAt(capSlots.find(slot => slot.id === 'S1'))
    capClock.current = capStart - 2 * 60000
    const capped = await a2.post('/api/holds', { slotId: 'S1', key: key() })
    assert.equal(capped.status, 200)
    assert.equal(capped.data.booking.expiresAt, capStart)
    capClock.current = capStart
    const afterStart = await a2.get('/api/bookings/' + capped.data.booking.id)
    assert.equal(afterStart.status, 200)
    assert.equal(afterStart.data.booking.status, 'expired')
    const latePay = await a2.post('/api/pay', { id: capped.data.booking.id, outcome: 'success' })
    assert.equal(latePay.status, 409)
    assert.equal(latePay.data.code, 'EXPIRED')
    const lateHold = await a2.post('/api/holds', { slotId: 'S1', key: key() })
    assert.equal(lateHold.status, 409)
    assert.equal(lateHold.data.code, 'UNAVAILABLE')
    const capSnapshot = await slotsOf(a2)
    assert.equal(capSnapshot.find(slot => slot.id === 'S1').available, false)

    return {
      race: { winner: winner.actor, bookingId: booking.id, expiresAt: booking.expiresAt, statuses: [ra.status, rb.status] },
      cap: { expiresAt: capped.data.booking.expiresAt, startedAt: capStart, status: afterStart.data.booking.status }
    }
  } finally {
    await capServer?.close()
    capTemp.cleanup()
    await serverA?.close()
    await serverB?.close()
    temp.cleanup()
  }
}

export async function scenarioPaymentMatrix() {
  const summary = {}

  await withFreshServer('pay-before', async ({ server, clock }) => {
    const a = createClient(server.base)
    await a.login('A')
    const s1 = (await slotsOf(a)).find(slot => slot.id === 'S1')
    const start = startsAt(s1)
    clock.current = start - 3600000
    const held = await a.post('/api/holds', { slotId: 'S1', key: key() })
    assert.equal(held.status, 200)
    const booking = held.data.booking
    assert.equal(booking.expiresAt, clock.current + 300000)
    clock.current = booking.expiresAt - 1
    const paid = await a.post('/api/pay', { id: booking.id, outcome: 'success' })
    assert.equal(paid.status, 200)
    assert.equal(paid.data.booking.status, 'confirmed')
    assert.equal(paid.data.booking.payment, 'success')
    assert.equal(paid.data.booking.refunds, 0)
    assert.equal(paid.data.booking.expiresAt, booking.expiresAt)
    assert.equal(chargeRows(server.db).length, 1)
    assert.equal(Number(chargeRows(server.db)[0].refunded), 0)

    const duplicate = await a.post('/api/test/payments', { bookingId: booking.id, outcome: 'success' })
    assert.equal(duplicate.status, 200)
    assert.equal(duplicate.data.booking.status, 'confirmed')
    assert.equal(duplicate.data.booking.refunds, 0)
    assert.equal(chargeRows(server.db).length, 1)

    const second = await a.post('/api/test/payments', { bookingId: booking.id, eventId: booking.id + '-second', outcome: 'success' })
    assert.equal(second.status, 200)
    assert.equal(second.data.booking.status, 'confirmed')
    assert.equal(second.data.booking.payment, 'success')
    assert.equal(second.data.booking.refunds, 1)
    assert.equal(chargeRows(server.db).length, 2)
    const refunded = chargeRows(server.db).filter(row => Number(row.refunded) > 0)
    assert.equal(refunded.length, 1)
    assert.equal(Number(refunded[0].refunded), 150000)

    const repeatSecond = await a.post('/api/test/payments', { bookingId: booking.id, eventId: booking.id + '-second', outcome: 'success' })
    assert.equal(repeatSecond.status, 200)
    assert.equal(repeatSecond.data.booking.refunds, 1)
    assert.equal(chargeRows(server.db).length, 2)

    const repay = await a.post('/api/pay', { id: booking.id, outcome: 'success' })
    assert.equal(repay.status, 200)
    assert.equal(repay.data.booking.refunds, 1)
    assert.equal(chargeRows(server.db).length, 2)
    const slots = await slotsOf(a)
    assert.equal(slots.find(slot => slot.id === 'S1').available, false)
    summary.before = { status: paid.data.booking.status, refunds: second.data.booking.refunds, charges: chargeRows(server.db).length }
  })

  summary.boundary = []
  for (const offset of [0, 1, 5000]) {
    await withFreshServer('pay-late-' + offset, async ({ server, clock }) => {
      const a = createClient(server.base)
      await a.login('A')
      const s1 = (await slotsOf(a)).find(slot => slot.id === 'S1')
      const start = startsAt(s1)
      clock.current = start - 3600000
      const held = await a.post('/api/holds', { slotId: 'S1', key: key() })
      assert.equal(held.status, 200)
      const booking = held.data.booking
      clock.current = booking.expiresAt - 1000
      const pending = await a.post('/api/pay', { id: booking.id, outcome: 'pending' })
      assert.equal(pending.status, 200)
      assert.equal(pending.data.booking.status, 'held')
      assert.equal(pending.data.booking.payment, 'pending')
      assert.equal(chargeRows(server.db).length, 0)

      clock.current = booking.expiresAt + offset
      const late = await a.post('/api/test/payments', { bookingId: booking.id, eventId: 'late-' + offset, outcome: 'success' })
      assert.equal(late.status, 200)
      assert.equal(late.data.booking.status, 'expired')
      assert.equal(late.data.booking.payment, 'success')
      assert.equal(late.data.booking.refunds, 1)
      assert.equal(chargeRows(server.db).length, 1)
      assert.equal(Number(chargeRows(server.db)[0].refunded), 150000)

      const duplicate = await a.post('/api/test/payments', { bookingId: booking.id, eventId: 'late-' + offset, outcome: 'success' })
      assert.equal(duplicate.status, 200)
      assert.equal(duplicate.data.booking.refunds, 1)
      assert.equal(chargeRows(server.db).length, 1)

      const status = await a.get('/api/bookings/' + booking.id)
      assert.equal(status.status, 200)
      assert.equal(status.data.booking.status, 'expired')
      summary.boundary.push({ offset, status: late.data.booking.status, refunds: late.data.booking.refunds })
    })
  }

  await withFreshServer('pay-expired-first', async ({ server, clock }) => {
    const a = createClient(server.base)
    await a.login('A')
    const s1 = (await slotsOf(a)).find(slot => slot.id === 'S1')
    const start = startsAt(s1)
    clock.current = start - 3600000
    const held = await a.post('/api/holds', { slotId: 'S1', key: key() })
    const booking = held.data.booking
    clock.current = booking.expiresAt
    const refused = await a.post('/api/pay', { id: booking.id, outcome: 'success' })
    assert.equal(refused.status, 409)
    assert.equal(refused.data.code, 'EXPIRED')
    const stored = await a.get('/api/bookings/' + booking.id)
    assert.equal(stored.data.booking.status, 'expired')
    assert.equal(stored.data.booking.payment, 'none')
    assert.equal(stored.data.booking.refunds, 0)
    assert.equal(chargeRows(server.db).length, 0)
    summary.expiredFirst = { status: refused.status, code: refused.data.code, refunds: stored.data.booking.refunds }
  })

  return summary
}

export async function scenarioPendingReassignmentAndFailure() {
  const summary = {}

  await withFreshServer('pending', async ({ server, clock }) => {
    const a = createClient(server.base)
    const b = createClient(server.base)
    await a.login('A')
    await b.login('B')
    const slots = await slotsOf(a)
    const start = startsAt(slots.find(slot => slot.id === 'S1'))
    clock.current = start - 3600000
    const heldA = await a.post('/api/holds', { slotId: 'S1', key: key() })
    assert.equal(heldA.status, 200)
    const bookingA = heldA.data.booking
    const pending = await a.post('/api/pay', { id: bookingA.id, outcome: 'pending' })
    assert.equal(pending.status, 200)
    assert.equal(pending.data.booking.payment, 'pending')
    assert.equal(pending.data.booking.status, 'held')

    clock.current = bookingA.expiresAt - 1
    const blocked = await b.post('/api/holds', { slotId: 'S1', key: key() })
    assert.equal(blocked.status, 409)
    assert.equal(blocked.data.code, 'UNAVAILABLE')

    clock.current = bookingA.expiresAt
    const heldB = await b.post('/api/holds', { slotId: 'S1', key: key() })
    assert.equal(heldB.status, 200)
    const bookingB = heldB.data.booking
    assert.equal(bookingB.status, 'held')
    assert.equal(bookingB.expiresAt, clock.current + 300000)

    const expiredA = await a.get('/api/bookings/' + bookingA.id)
    assert.equal(expiredA.status, 200)
    assert.equal(expiredA.data.booking.status, 'expired')

    const lateA = await a.post('/api/test/payments', { bookingId: bookingA.id, eventId: 'late-a', outcome: 'success' })
    assert.equal(lateA.status, 200)
    assert.equal(lateA.data.booking.status, 'expired')
    assert.equal(lateA.data.booking.payment, 'success')
    assert.equal(lateA.data.booking.refunds, 1)
    const lateAgain = await b.post('/api/test/payments', { bookingId: bookingA.id, eventId: 'late-a', outcome: 'success' })
    assert.equal(lateAgain.status, 200)
    assert.equal(lateAgain.data.booking.refunds, 1)
    assert.equal(chargeRows(server.db).length, 1)

    const stillB = await b.get('/api/bookings/' + bookingB.id)
    assert.equal(stillB.data.booking.status, 'held')
    assert.equal(stillB.data.booking.refunds, 0)
    const payB = await b.post('/api/pay', { id: bookingB.id, outcome: 'success' })
    assert.equal(payB.status, 200)
    assert.equal(payB.data.booking.status, 'confirmed')
    const listA = await a.get('/api/bookings')
    assert.equal(listA.data.bookings.length, 1)
    assert.equal(listA.data.bookings[0].id, bookingA.id)
    const listB = await b.get('/api/bookings')
    assert.equal(listB.data.bookings.length, 1)
    assert.equal(listB.data.bookings[0].id, bookingB.id)
    summary.pending = { aStatus: 'expired', aRefunds: 1, bStatus: payB.data.booking.status }
  })

  await withFreshServer('failure', async ({ server, clock }) => {
    const a = createClient(server.base)
    const b = createClient(server.base)
    await a.login('A')
    await b.login('B')
    const slots = await slotsOf(a)
    const start = startsAt(slots.find(slot => slot.id === 'S1'))
    clock.current = start - 3600000
    const heldA = await a.post('/api/holds', { slotId: 'S1', key: key() })
    const bookingA = heldA.data.booking
    const failed = await a.post('/api/pay', { id: bookingA.id, outcome: 'failure' })
    assert.equal(failed.status, 200)
    assert.equal(failed.data.booking.status, 'failed')
    assert.equal(failed.data.booking.payment, 'failure')
    assert.equal(failed.data.booking.refunds, 0)
    assert.equal(chargeRows(server.db).length, 0)

    clock.current += 1000
    const heldB = await b.post('/api/holds', { slotId: 'S1', key: key() })
    assert.equal(heldB.status, 200)
    assert.equal(heldB.data.booking.status, 'held')
    const bookingB = heldB.data.booking

    const payAgain = await a.post('/api/pay', { id: bookingA.id, outcome: 'success' })
    assert.equal(payAgain.status, 200)
    assert.equal(payAgain.data.booking.status, 'failed')
    assert.equal(payAgain.data.booking.refunds, 0)
    assert.equal(chargeRows(server.db).length, 0)

    const afterRelease = await a.post('/api/test/payments', { bookingId: bookingA.id, eventId: 'after-release', outcome: 'success' })
    assert.equal(afterRelease.status, 200)
    assert.equal(afterRelease.data.booking.status, 'failed')
    assert.equal(afterRelease.data.booking.payment, 'success')
    assert.equal(afterRelease.data.booking.refunds, 1)
    assert.equal(chargeRows(server.db).length, 1)
    assert.equal(Number(chargeRows(server.db)[0].refunded), 150000)
    const duplicate = await a.post('/api/test/payments', { bookingId: bookingA.id, eventId: 'after-release', outcome: 'success' })
    assert.equal(duplicate.data.booking.refunds, 1)
    const stillB = await b.get('/api/bookings/' + bookingB.id)
    assert.equal(stillB.data.booking.status, 'held')
    assert.equal(chargeRows(server.db).length, 1)
    summary.failure = { aStatus: failed.data.booking.status, bStatus: stillB.data.booking.status, refunds: duplicate.data.booking.refunds }
  })

  return summary
}

export async function scenarioStaffAndAccess() {
  return withFreshServer('staff-access', async ({ server, clock }) => {
    const guest = createClient(server.base)
    const a = createClient(server.base)
    const b = createClient(server.base)
    const staff = createClient(server.base)
    await a.login('A')
    await b.login('B')
    await staff.login('staff')
    const slots = await slotsOf(guest)
    const start = startsAt(slots.find(slot => slot.id === 'S1'))
    clock.current = start - 3600000

    const guestHold = await guest.post('/api/holds', { slotId: 'S1', key: key() })
    assert.equal(guestHold.status, 401)
    assert.equal(guestHold.data.code, 'AUTH_REQUIRED')
    const staffHold = await staff.post('/api/holds', { slotId: 'S1', key: key() })
    assert.equal(staffHold.status, 403)
    assert.equal(staffHold.data.code, 'FORBIDDEN')
    const memberStaff = await a.post('/api/staff', { slotId: 'S1', closed: true })
    assert.equal(memberStaff.status, 403)
    assert.equal(memberStaff.data.code, 'FORBIDDEN')
    const guestStaff = await guest.post('/api/staff', { slotId: 'S1', closed: true })
    assert.equal(guestStaff.status, 401)
    assert.equal(guestStaff.data.code, 'AUTH_REQUIRED')

    const closed = await staff.post('/api/staff', { slotId: 'S1', closed: true })
    assert.equal(closed.status, 200)
    assert.deepEqual(closed.data, { slotId: 'S1', closed: true })
    let snapshot = await slotsOf(guest)
    assert.equal(snapshot.find(slot => slot.id === 'S1').closed, true)
    assert.equal(snapshot.find(slot => slot.id === 'S1').available, false)
    assert.equal(snapshot.find(slot => slot.id === 'S2').available, true)
    const stale = await a.post('/api/holds', { slotId: 'S1', key: key() })
    assert.equal(stale.status, 409)
    assert.equal(stale.data.code, 'UNAVAILABLE')

    const reopen = await staff.post('/api/staff', { slotId: 'S1', closed: false })
    assert.equal(reopen.status, 200)
    const reopenAgain = await staff.post('/api/staff', { slotId: 'S1', closed: false })
    assert.equal(reopenAgain.status, 200)
    const closeAgain = await staff.post('/api/staff', { slotId: 'S1', closed: true })
    assert.equal(closeAgain.status, 200)
    const closeTwice = await staff.post('/api/staff', { slotId: 'S1', closed: true })
    assert.equal(closeTwice.status, 200)
    const openForMember = await staff.post('/api/staff', { slotId: 'S1', closed: false })
    assert.equal(openForMember.status, 200)

    const held = await a.post('/api/holds', { slotId: 'S1', key: key() })
    assert.equal(held.status, 200)
    const bookingA = held.data.booking
    const blockedClose = await staff.post('/api/staff', { slotId: 'S1', closed: true })
    assert.equal(blockedClose.status, 409)
    assert.equal(blockedClose.data.code, 'UNAVAILABLE')
    const unchanged = await a.get('/api/bookings/' + bookingA.id)
    assert.equal(unchanged.data.booking.status, 'held')
    assert.equal(unchanged.data.booking.expiresAt, bookingA.expiresAt)

    const listB = await b.get('/api/bookings')
    assert.equal(listB.status, 200)
    assert.deepEqual(listB.data.bookings, [])
    const foreignGet = await b.get('/api/bookings/' + bookingA.id)
    assert.equal(foreignGet.status, 404)
    assert.equal(foreignGet.data.code, 'NOT_FOUND')
    const foreignPay = await b.post('/api/pay', { id: bookingA.id, outcome: 'success' })
    assert.equal(foreignPay.status, 404)
    assert.equal(foreignPay.data.code, 'NOT_FOUND')
    const staffList = await staff.get('/api/bookings')
    assert.equal(staffList.status, 403)
    const staffGet = await staff.get('/api/bookings/' + bookingA.id)
    assert.equal(staffGet.status, 403)
    const staffPay = await staff.post('/api/pay', { id: bookingA.id, outcome: 'success' })
    assert.equal(staffPay.status, 403)
    const guestList = await guest.get('/api/bookings')
    assert.equal(guestList.status, 401)

    const oldToken = a.cookieHeader()
    await a.logout()
    const reused = await fetch(server.base + '/api/bookings', { headers: { Cookie: oldToken } })
    assert.equal(reused.status, 401)
    assert.equal((await reused.json()).code, 'AUTH_REQUIRED')

    await a.login('B')
    const listBAsB = await a.get('/api/bookings')
    assert.equal(listBAsB.data.bookings.length, 0)
    const foreignAgain = await a.get('/api/bookings/' + bookingA.id)
    assert.equal(foreignAgain.status, 404)

    await a.login('A')
    const restored = await a.get('/api/bookings/' + bookingA.id)
    assert.equal(restored.status, 200)
    assert.equal(restored.data.booking.id, bookingA.id)
    assert.equal(restored.data.booking.status, 'held')

    return { bookingId: bookingA.id, closedConflict: blockedClose.data.code, foreign: foreignGet.status }
  })
}

export async function scenarioPersistenceRestart() {
  const temp = makeTempDb('persist')
  const clock = { current: SEED_TIME }
  let first
  let second
  try {
    first = await startServer({ file: temp.file, clock, testControls: true })
    const a = createClient(first.base)
    const b = createClient(first.base)
    await a.login('A')
    await b.login('B')
    const slots = await slotsOf(a)
    const start = startsAt(slots.find(slot => slot.id === 'S1'))
    clock.current = start - 3600000
    const heldA = await a.post('/api/holds', { slotId: 'S1', key: key() })
    assert.equal(heldA.status, 200)
    const bookingA = heldA.data.booking
    clock.current = bookingA.expiresAt - 1000
    await a.post('/api/pay', { id: bookingA.id, outcome: 'pending' })
    clock.current = bookingA.expiresAt
    const late = await a.post('/api/test/payments', { bookingId: bookingA.id, eventId: 'persist-late', outcome: 'success' })
    assert.equal(late.data.booking.status, 'expired')
    assert.equal(late.data.booking.refunds, 1)

    const heldB = await b.post('/api/holds', { slotId: 'S2', key: key() })
    assert.equal(heldB.status, 200)
    const bookingB = heldB.data.booking
    const bCookie = b.cookieHeader()
    const aCookie = a.cookieHeader()

    await first.close()
    first = null

    second = await startServer({ file: temp.file, clock, testControls: true })
    const ab = createClient(second.base)
    ab.cookies.set('rally', aCookie.split('=').slice(1).join('='))
    const bb = createClient(second.base)
    bb.cookies.set('rally', bCookie.split('=').slice(1).join('='))

    const sessionA = await ab.get('/api/session')
    assert.equal(sessionA.data.actor, 'A')
    const sessionB = await bb.get('/api/session')
    assert.equal(sessionB.data.actor, 'B')

    const persistedA = await ab.get('/api/bookings/' + bookingA.id)
    assert.equal(persistedA.status, 200)
    assert.equal(persistedA.data.booking.status, 'expired')
    assert.equal(persistedA.data.booking.payment, 'success')
    assert.equal(persistedA.data.booking.refunds, 1)
    assert.equal(persistedA.data.booking.expiresAt, bookingA.expiresAt)

    const persistedB = await bb.get('/api/bookings/' + bookingB.id)
    assert.equal(persistedB.status, 200)
    assert.equal(persistedB.data.booking.status, 'held')
    assert.equal(persistedB.data.booking.expiresAt, bookingB.expiresAt)
    assert.equal(persistedB.data.booking.payment, 'none')
    const foreign = await ab.get('/api/bookings/' + bookingB.id)
    assert.equal(foreign.status, 404)

    const chargesBefore = chargeRows(second.db).length
    assert.equal(chargesBefore, 1)
    const replay = await ab.post('/api/test/payments', { bookingId: bookingA.id, eventId: 'persist-late', outcome: 'success' })
    assert.equal(replay.status, 200)
    assert.equal(replay.data.booking.refunds, 1)
    assert.equal(chargeRows(second.db).length, 1)

    const snapshot = await slotsOf(ab)
    assert.equal(snapshot.find(slot => slot.id === 'S1').available, true)
    assert.equal(snapshot.find(slot => slot.id === 'S2').available, false)

    clock.current = bookingB.expiresAt - 1
    const confirmedB = await bb.post('/api/pay', { id: bookingB.id, outcome: 'success' })
    assert.equal(confirmedB.status, 200)
    assert.equal(confirmedB.data.booking.status, 'confirmed')

    const trustedBefore = (await ab.get('/api/time')).data.now
    clock.current -= 3600000
    const rewoundTime = (await ab.get('/api/time')).data.now
    assert.ok(rewoundTime >= trustedBefore)
    const stillConfirmed = await bb.get('/api/bookings/' + bookingB.id)
    assert.equal(stillConfirmed.data.booking.status, 'confirmed')

    return {
      aStatus: persistedA.data.booking.status,
      aRefunds: persistedA.data.booking.refunds,
      bStatus: persistedB.data.booking.status,
      bConfirmed: confirmedB.data.booking.status,
      charges: chargeRows(second.db).length,
      refundedCharges: chargeRows(second.db).filter(row => Number(row.refunded) > 0).length,
      monotonic: rewoundTime >= trustedBefore
    }
  } finally {
    await first?.close()
    await second?.close()
    temp.cleanup()
  }
}
