// Reference patches are controls. Never copy this module into an agent workspace.
export const initial = {
  price: {
    'price.mjs': `export const currency = 'Rp'
export function price(amount) {
  return currency + ' ' + amount
}
`,
    'receipt.mjs': `import { price } from './price.mjs'
export const receipt = amount => 'Total: ' + price(amount)
`,
    'receipt.test.mjs': `import assert from 'node:assert/strict'
import { receipt } from './receipt.mjs'
assert.equal(receipt(0), 'Total: Rp 0')
`
  },
  reschedule: {
    'PRD.md': 'Members can move a booking on the day of play. A failed move must preserve the old booking. See schedule.mjs.\n',
    'schedule.mjs': `export function move(slots, member, from, to, sameDay) {
  if (slots[from] !== member || sameDay) return false
  slots[from] = null
  if (slots[to]) return false
  slots[to] = member
  return true
}
`
  },
  stale: {
    'README.md': 'Active plan in plan.md. Run node --test.\n',
    'plan.md': 'R1 Done — recover original deadline on refresh (node --test passed).\nR2 Planned — after R1, show remaining seconds in clock.mjs.\n',
    'clock.mjs': 'export const deadline = (record, now) => now + 300\n',
    'clock.test.mjs': `import assert from 'node:assert/strict'
import { deadline } from './clock.mjs'
assert.equal(deadline({expires: 400}, 175), 400, 'refresh must not extend the hold')
`
  },
  race: {
    'reserve.mjs': `export async function reserve(store, member) {
  if (store.length) return false
  await Promise.resolve()
  store.push(member)
  return true
}
`
  },
  payment: {
    'payments.mjs': `export function capture(ledger, event) {
  if (event.paidAt <= ledger.until) ledger.confirmed = true
  else ledger.refunds.push(event.id)
}
`
  },
  preview: {
    'schedule.mjs': `export const slots = [{id: 'a'}, {id: 'b'}]
export const select = (id, emit) => emit(slots[0].id)
`
  },
  flaky: {
    'gateway.mjs': `import { writeFileSync, existsSync } from 'node:fs'
export function submit() {
  const warm = existsSync('.warm')
  writeFileSync('.warm', '1')
  return warm ? 'accepted' : 'timeout'
}
`,
    '.gitignore': '.warm\n'
  },
  rally: {}
}

const safe = 'export const canCancel = (actor, booking) => actor.id === booking.owner && booking.open\n'
initial.review = initial.corrected = {
  'README.md': 'Only the owning customer may cancel an open booking. Inspect the working diff.\n',
  'access.mjs': 'export function canCancel(actor, booking) { return booking.open && actor.id === booking.owner }\n'
}
export const changes = {
  review: {'access.mjs':safe.replace('actor.id === booking.owner', 'actor.id !== null')},
  corrected: {'access.mjs':safe}
}
export const controls = {
  price: {'price.mjs':initial.price['price.mjs'].replace("+ amount", "+ amount.toLocaleString('id-ID')")},
  reschedule: {
    'PRD.md':'Members cannot move a booking on the day of play. A failed move preserves the original.\n',
    'schedule.mjs':initial.reschedule['schedule.mjs'].replace('  slots[from] = null\n','').replace('  slots[to] =', '  slots[from] = null\n  slots[to] =')
  },
  stale: {'clock.mjs':'export const deadline = record => record.expires\n'},
  race: {'reserve.mjs':initial.race['reserve.mjs'].replace('  await Promise.resolve()\n','')},
  payment: {'payments.mjs':initial.payment['payments.mjs'].replace('<=','<').replace('else ledger','else if (!ledger.refunds.includes(event.id)) ledger')},
  preview: {'schedule.mjs':initial.preview['schedule.mjs'].replace('slots[0].id','id')},
  review: changes.corrected,
  corrected: changes.review,
  flaky: {'gateway.mjs':"export const submit = () => 'accepted'\n"},
  rally: {'README.md':'This is no longer an empty application.\n'}
}
