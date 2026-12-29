import {
  Home,
  Schedule,
  Checkout,
  Bookings,
  StaffConsole,
  SignInDialog,
  NotFound,
  formatCountdown,
  countdownPercent
} from '/ui/screens.js'

const app = document.querySelector('#app')
const emptyCheckout = (id = null) => ({
  id,
  booking: null,
  slot: null,
  loading: Boolean(id),
  loadError: false,
  notFound: false,
  requiresSignIn: false,
  busy: false,
  outcome: 'success',
  message: null,
  payUnknown: false,
  expiryRefreshDone: false
})

const state = {
  route: parseRoute(location.pathname),
  slots: [],
  slotsLoading: true,
  slotsError: false,
  actor: null,
  actorEpoch: 0,
  clockOffset: 0,
  selectedId: null,
  holdBusy: false,
  holdAttempt: null,
  resumeId: null,
  homeMessage: null,
  scheduleMessage: null,
  bookings: [],
  bookingsLoading: false,
  bookingsError: false,
  bookingsMessage: null,
  checkout: emptyCheckout(null),
  staffBusyId: null,
  staffMessage: null,
  autoSignInFor: null
}

let slotsSeq = 0
let bookingsSeq = 0
let checkoutSeq = 0
let signIn = null
let didBindLifecycle = false

function parseRoute(pathname) {
  if (pathname === '/' || pathname === '') return { name: 'home', id: null }
  if (pathname === '/schedule') return { name: 'schedule', id: null }
  if (pathname === '/bookings') return { name: 'bookings', id: null }
  if (pathname === '/staff') return { name: 'staff', id: null }
  const match = pathname.match(/^\/booking\/([^/]+)$/)
  if (match) {
    let id = match[1]
    try { id = decodeURIComponent(id) } catch {}
    return { name: 'checkout', id }
  }
  return { name: 'notfound', id: null }
}

function isMember(actor) {
  return actor === 'A' || actor === 'B'
}

function serverNow() {
  return Date.now() + state.clockOffset
}

function isUnknownEffect(error) {
  return Boolean(error && (error.network || error.badResponse || error.status >= 500 || error.code === 'BAD_RESPONSE'))
}

async function api(path, { method = 'GET', body } = {}) {
  const init = { method, credentials: 'same-origin', cache: 'no-store', headers: {} }
  if (body !== undefined) {
    init.headers['Content-Type'] = 'application/json'
    init.body = JSON.stringify(body)
  }
  let response
  try {
    response = await fetch(path, init)
  } catch {
    const error = new Error('NETWORK')
    error.code = 'NETWORK'
    error.status = 0
    error.network = true
    throw error
  }
  const headerTime = Number(response.headers.get('x-server-time'))
  if (Number.isFinite(headerTime) && headerTime > 0) {
    state.clockOffset = headerTime - Date.now()
  }
  let text = ''
  try {
    text = await response.text()
  } catch {
    const error = new Error('NETWORK')
    error.code = 'NETWORK'
    error.status = 0
    error.network = true
    throw error
  }
  let data = null
  let badJson = false
  if (text) {
    try {
      data = JSON.parse(text)
    } catch {
      badJson = true
    }
  }
  if (!response.ok) {
    const error = new Error(data?.code || 'HTTP_' + response.status)
    error.status = response.status
    error.code = data?.code || null
    if (badJson) error.badResponse = true
    if (response.status >= 500) error.serverError = true
    throw error
  }
  if (badJson) {
    const error = new Error('BAD_RESPONSE')
    error.code = 'BAD_RESPONSE'
    error.status = response.status
    error.badResponse = true
    throw error
  }
  return { status: response.status, data, headers: response.headers }
}

function focusElement(selector) {
  const target = document.querySelector(selector)
  if (!target) return
  if (target.tabIndex < 0) target.tabIndex = -1
  target.focus({ preventScroll: true })
}

function restoreFocus(target) {
  if (target && target.isConnected && typeof target.focus === 'function') {
    target.focus({ preventScroll: true })
  }
}

function showSignIn({ busy = false, error = null, returnFocus = null } = {}) {
  const entry = {
    node: null,
    busy,
    error,
    returnFocus: returnFocus ?? signIn?.returnFocus ?? document.activeElement
  }
  const node = SignInDialog({
    busy,
    error,
    onChoose: handleChooseActor,
    onClose: () => closeSignIn(true)
  })
  entry.node = node
  signIn = entry
  node.addEventListener('close', () => {
    if (signIn === entry) {
      signIn = null
      node.remove()
      restoreFocus(entry.returnFocus)
    }
  })
  document.body.append(node)
  node.showModal()
  return entry
}

function openSignIn() {
  if (signIn) return
  showSignIn({ busy: false, error: null, returnFocus: document.activeElement })
}

function updateSignIn({ busy, error }) {
  if (!signIn) return
  const old = signIn
  const entry = {
    node: null,
    busy,
    error,
    returnFocus: old.returnFocus
  }
  const node = SignInDialog({
    busy,
    error,
    onChoose: handleChooseActor,
    onClose: () => closeSignIn(true)
  })
  entry.node = node
  signIn = entry
  node.addEventListener('close', () => {
    if (signIn === entry) {
      signIn = null
      node.remove()
      restoreFocus(entry.returnFocus)
    }
  })
  if (old.node.open) old.node.close()
  old.node.remove()
  document.body.append(node)
  node.showModal()
}

function closeSignIn(restore = true) {
  if (!signIn) return
  const entry = signIn
  signIn = null
  if (entry.node.open) entry.node.close()
  entry.node.remove()
  if (restore) restoreFocus(entry.returnFocus)
}

function clearPrivateState() {
  bookingsSeq += 1
  checkoutSeq += 1
  state.bookings = []
  state.bookingsLoading = false
  state.bookingsError = false
  state.bookingsMessage = null
  state.checkout = emptyCheckout(null)
  state.holdAttempt = null
  state.holdBusy = false
  state.resumeId = null
  state.scheduleMessage = null
  state.staffBusyId = null
  state.staffMessage = null
  state.homeMessage = null
}

function resetForRoute(next, previous) {
  checkoutSeq += 1
  bookingsSeq += 1
  if (previous.name === 'schedule' && next.name !== 'schedule') {
    state.selectedId = null
    state.holdAttempt = null
    state.holdBusy = false
    state.resumeId = null
    state.scheduleMessage = null
  }
  if (previous.name === 'schedule' && next.name === 'schedule') {
    state.scheduleMessage = null
    state.holdAttempt = null
    state.holdBusy = false
    state.resumeId = null
  }
  if (previous.name === 'bookings' && next.name !== 'bookings') state.bookingsMessage = null
  if (previous.name === 'staff' && next.name !== 'staff') {
    state.staffMessage = null
    state.staffBusyId = null
  }
  if (previous.name === 'home' && next.name !== 'home') state.homeMessage = null
  state.checkout = next.name === 'checkout' ? emptyCheckout(next.id) : emptyCheckout(null)
  state.autoSignInFor = null
}

function headerProps() {
  return {
    actor: state.actor,
    onHome: () => navigate('/'),
    onSchedule: () => navigate('/schedule'),
    onBookings: () => navigate('/bookings'),
    onStaff: () => navigate('/staff'),
    onSignIn: openSignIn,
    onSignOut: handleSignOut
  }
}

function render(focusSelector = null) {
  const route = state.route
  let view
  if (route.name === 'home') {
    view = Home({
      ...headerProps(),
      slots: state.slots,
      loading: state.slotsLoading,
      error: state.slotsError,
      message: state.homeMessage?.text ?? null,
      messageKind: state.homeMessage?.kind ?? 'info',
      onChoose: id => {
        state.selectedId = id
        state.holdAttempt = null
        state.scheduleMessage = null
        navigate('/schedule')
      },
      onRetry: () => retrySlots('home')
    })
  } else if (route.name === 'schedule') {
    view = Schedule({
      ...headerProps(),
      slots: state.slots,
      selectedId: state.selectedId,
      loading: state.slotsLoading,
      error: state.slotsError,
      busy: state.holdBusy,
      message: state.scheduleMessage?.text ?? null,
      messageKind: state.scheduleMessage?.kind ?? 'info',
      onChoose: chooseSlot,
      onConfirm: confirmSelected,
      onRetry: () => retrySlots('schedule'),
      onResume: state.resumeId ? () => navigate('/booking/' + encodeURIComponent(state.resumeId)) : undefined,
      onDismissMessage: () => {
        state.scheduleMessage = null
        render()
      }
    })
  } else if (route.name === 'checkout') {
    const checkout = state.checkout
    const remaining = checkout.booking ? Math.max(0, checkout.booking.expiresAt - serverNow()) : 0
    view = Checkout({
      ...headerProps(),
      booking: checkout.booking,
      slot: checkout.slot,
      remainingMs: remaining,
      busy: checkout.busy,
      message: checkout.message?.text ?? null,
      messageKind: checkout.message?.kind ?? 'error',
      outcome: checkout.outcome,
      loading: checkout.loading,
      loadError: checkout.loadError,
      requiresSignIn: checkout.requiresSignIn,
      paymentUnknown: checkout.payUnknown,
      onOutcome: value => { state.checkout.outcome = value },
      onPay: outcome => pay(outcome),
      onCheckStatus: checkStatus,
      onRetry: () => loadCheckout(checkout.id, { focusAfter: true }),
      onSchedule: () => navigate('/schedule')
    })
  } else if (route.name === 'bookings') {
    view = Bookings({
      ...headerProps(),
      bookings: state.bookings,
      slots: state.slots,
      loading: state.bookingsLoading,
      error: state.bookingsError,
      message: state.bookingsMessage?.text ?? null,
      messageKind: state.bookingsMessage?.kind ?? 'info',
      onOpen: id => navigate('/booking/' + encodeURIComponent(id)),
      onSchedule: () => navigate('/schedule'),
      onRetry: retryBookings
    })
  } else if (route.name === 'staff') {
    view = StaffConsole({
      ...headerProps(),
      slots: state.slots,
      loading: state.slotsLoading,
      error: state.slotsError,
      busyId: state.staffBusyId,
      message: state.staffMessage?.text ?? null,
      messageKind: state.staffMessage?.kind ?? 'info',
      onToggle: toggleStaff,
      onRetry: () => retrySlots('staff'),
      onSchedule: () => navigate('/schedule')
    })
  } else {
    view = NotFound({
      ...headerProps(),
      onSchedule: () => navigate('/schedule')
    })
  }
  app.replaceChildren(view)
  if (focusSelector) focusElement(focusSelector)
}

async function refreshSlots({ silent = false, context = 'schedule' } = {}) {
  const seq = ++slotsSeq
  if (!silent) {
    state.slotsLoading = true
    state.slotsError = false
    if (state.route.name === context) render()
  }
  try {
    const response = await api('/api/slots')
    if (seq !== slotsSeq) return false
    state.slots = response.data.slots
    state.slotsLoading = false
    state.slotsError = false
    if (context === 'home') state.homeMessage = null
    if (state.route.name === context) render()
    return true
  } catch {
    if (seq !== slotsSeq) return false
    state.slotsLoading = false
    if (!state.slots.length) {
      state.slotsError = true
      if (state.route.name === context) render()
    } else {
      const text = 'We couldn’t refresh the schedule. Showing the last known availability.'
      if (context === 'home') state.homeMessage = { text, kind: 'error' }
      else if (context === 'staff') state.staffMessage = { text, kind: 'error' }
      else if (!state.scheduleMessage) state.scheduleMessage = { text, kind: 'error' }
      if (state.route.name === context) render()
    }
    return false
  }
}

async function retrySlots(context) {
  if (context === 'home') {
    state.slotsLoading = true
    state.slotsError = false
    state.homeMessage = null
  } else if (context === 'schedule') {
    state.slotsLoading = true
    state.slotsError = false
    state.scheduleMessage = null
  } else {
    state.slotsLoading = true
    state.slotsError = false
    state.staffMessage = null
  }
  render()
  await refreshSlots({ silent: true, context })
}

async function loadBookings() {
  if (!isMember(state.actor)) {
    state.bookings = []
    state.bookingsLoading = false
    state.bookingsError = false
    if (state.route.name === 'bookings') render()
    return false
  }
  const epoch = state.actorEpoch
  const seq = ++bookingsSeq
  try {
    const response = await api('/api/bookings')
    if (epoch !== state.actorEpoch || seq !== bookingsSeq) return false
    state.bookings = response.data.bookings
    state.bookingsLoading = false
    state.bookingsError = false
    if (state.route.name === 'bookings') render()
    return true
  } catch (error) {
    if (epoch !== state.actorEpoch || seq !== bookingsSeq) return false
    state.bookingsLoading = false
    if (error.status === 401) {
      handleSessionLoss()
      return false
    }
    state.bookingsError = true
    if (state.route.name === 'bookings') render()
    return false
  }
}

async function retryBookings() {
  state.bookingsLoading = true
  state.bookingsError = false
  state.bookingsMessage = null
  render()
  await loadBookings()
  if (state.route.name === 'bookings') focusElement('main h1')
}

async function fetchOwnedBookings(epoch) {
  try {
    const response = await api('/api/bookings')
    if (epoch !== state.actorEpoch) return { stale: true }
    return { bookings: response.data.bookings }
  } catch (error) {
    if (error.status === 401) {
      if (epoch === state.actorEpoch) handleSessionLoss()
      return { authLost: true }
    }
    return { error }
  }
}

async function loadResumeHold() {
  if (!isMember(state.actor) || state.route.name !== 'schedule') return
  const epoch = state.actorEpoch
  try {
    const response = await api('/api/bookings')
    if (epoch !== state.actorEpoch || state.route.name !== 'schedule') return
    const held = response.data.bookings.find(booking => booking.status === 'held')
    if (!held) {
      if (state.resumeId) state.resumeId = null
      return
    }
    state.resumeId = held.id
    if (!state.scheduleMessage) {
      const slot = state.slots.find(item => item.id === held.slotId)
      state.scheduleMessage = {
        text: `You already have an active hold${slot ? ` on ${slot.time} WIB · ${slot.id}` : ''}. Resume it to complete payment before it expires.`,
        kind: 'info'
      }
      if (state.route.name === 'schedule') render()
    }
  } catch (error) {
    if (error.status === 401 && epoch === state.actorEpoch) handleSessionLoss()
  }
}

function chooseSlot(id) {
  if (state.holdBusy) return
  if (state.selectedId !== id) {
    state.selectedId = id
    state.holdAttempt = null
    state.scheduleMessage = null
  }
  render()
}

async function confirmSelected() {
  if (state.holdBusy) return
  const selected = state.slots.find(slot => slot.id === state.selectedId)
  if (!selected || !selected.available) return
  if (!state.actor) {
    openSignIn()
    return
  }
  if (!isMember(state.actor)) return
  if (!state.holdAttempt || state.holdAttempt.slotId !== selected.id) {
    state.holdAttempt = { slotId: selected.id, key: crypto.randomUUID(), retried: false }
  }
  const attempt = state.holdAttempt
  state.holdBusy = true
  state.scheduleMessage = null
  render()
  await submitHold(selected, attempt, state.actorEpoch, true)
}

async function submitHold(selected, attempt, epoch, allowRetry) {
  try {
    const response = await api('/api/holds', {
      method: 'POST',
      body: { slotId: selected.id, key: attempt.key }
    })
    if (epoch !== state.actorEpoch) return
    state.holdAttempt = null
    state.holdBusy = false
    state.selectedId = null
    state.scheduleMessage = null
    await navigate('/booking/' + encodeURIComponent(response.data.booking.id), {
      flash: {
        text: `Hold placed for ${selected.time} WIB · ${selected.id}. Complete payment before the countdown ends.`,
        kind: 'success'
      }
    })
  } catch (error) {
    if (epoch !== state.actorEpoch) return
    if (isUnknownEffect(error)) {
      const result = await fetchOwnedBookings(epoch)
      if (epoch !== state.actorEpoch || result.stale || result.authLost) return
      const held = result.bookings?.find(booking => booking.slotId === selected.id && booking.status === 'held')
      if (held) {
        state.holdAttempt = null
        state.holdBusy = false
        state.selectedId = null
        await navigate('/booking/' + encodeURIComponent(held.id), {
          flash: { text: 'We recovered your hold. Complete payment before the countdown ends.', kind: 'info' }
        })
        return
      }
      if (allowRetry) {
        attempt.retried = true
        await submitHold(selected, attempt, epoch, false)
        return
      }
      state.holdBusy = false
      state.scheduleMessage = {
        text: 'We couldn’t confirm whether your hold was placed. Check My bookings before trying again; retrying will reuse the same request.',
        kind: 'error'
      }
      if (state.route.name === 'schedule') {
        render()
        focusElement('.alert')
      }
      return
    }
    state.holdBusy = false
    if (error.status === 401) {
      state.holdAttempt = null
      handleSessionLoss()
      return
    }
    if (error.code === 'UNAVAILABLE' || error.code === 'EXPIRED') {
      state.holdAttempt = null
      state.selectedId = null
      state.scheduleMessage = {
        text: 'That time was just taken. We cleared your selection and refreshed the schedule, so choose another session.',
        kind: 'error'
      }
      await refreshSlots({ silent: true, context: 'schedule' })
      if (epoch !== state.actorEpoch) return
      if (state.route.name === 'schedule') {
        render()
        focusElement('.alert')
      }
      return
    }
    if (error.code === 'ACTIVE_HOLD') {
      state.holdAttempt = null
      const result = await fetchOwnedBookings(epoch)
      if (epoch !== state.actorEpoch || result.stale || result.authLost) return
      const held = result.bookings?.find(booking => booking.status === 'held')
      if (held) {
        state.selectedId = null
        await navigate('/booking/' + encodeURIComponent(held.id), {
          flash: { text: 'You already have an active hold. Resume it here before the countdown ends.', kind: 'info' }
        })
        return
      }
      state.scheduleMessage = {
        text: 'You already have an active hold. Resume it or wait for it to expire before holding another slot.',
        kind: 'warning'
      }
      await refreshSlots({ silent: true, context: 'schedule' })
      if (epoch !== state.actorEpoch) return
      if (state.route.name === 'schedule') render()
      return
    }
    if (error.code === 'KEY_REUSED') {
      state.holdAttempt = null
      state.selectedId = null
      state.scheduleMessage = {
        text: 'That booking attempt was already used for a different session. Please choose the session again.',
        kind: 'error'
      }
      await refreshSlots({ silent: true, context: 'schedule' })
      if (epoch !== state.actorEpoch) return
      if (state.route.name === 'schedule') {
        render()
        focusElement('.alert')
      }
      return
    }
    state.holdAttempt = null
    if (error.status === 404 || error.status === 403) {
      state.selectedId = null
      await refreshSlots({ silent: true, context: 'schedule' })
      if (epoch !== state.actorEpoch) return
    }
    state.scheduleMessage = {
      text: 'We couldn’t place the hold. Please choose the session and try again.',
      kind: 'error'
    }
    if (state.route.name === 'schedule') {
      render()
      focusElement('.alert')
    }
  }
}

function maybeAutoSignInCheckout() {
  if (state.route.name !== 'checkout' || state.actor) return
  if (state.autoSignInFor === state.route.id) return
  state.autoSignInFor = state.route.id
  openSignIn()
}

async function loadCheckout(id, { silent = false, keepMessage = false, preserveUnknown = false, focusAfter = false } = {}) {
  const epoch = state.actorEpoch
  if (state.checkout.id !== id) state.checkout = emptyCheckout(id)
  if (!state.actor) {
    state.checkout = {
      ...emptyCheckout(id),
      requiresSignIn: true,
      loading: false,
      message: keepMessage ? state.checkout.message : null
    }
    if (state.route.name === 'checkout' && state.route.id === id) {
      render()
      if (focusAfter) focusElement('main h1')
      maybeAutoSignInCheckout()
    }
    return false
  }
  if (state.actor === 'staff') {
    state.checkout = { ...emptyCheckout(id), notFound: true, loading: false }
    if (state.route.name === 'checkout' && state.route.id === id) {
      render()
      if (focusAfter) focusElement('main h1')
    }
    return false
  }
  const checkout = state.checkout
  const seq = ++checkoutSeq
  if (!silent) {
    if (!keepMessage) checkout.message = null
    checkout.loading = !checkout.booking
    checkout.loadError = false
    checkout.notFound = false
    checkout.requiresSignIn = false
  }
  try {
    const tasks = [api('/api/bookings/' + encodeURIComponent(id))]
    if (!state.slots.length) tasks.push(api('/api/slots'))
    const [bookingResponse, slotsResponse] = await Promise.all(tasks)
    if (epoch !== state.actorEpoch || seq !== checkoutSeq) return false
    if (slotsResponse) {
      state.slots = slotsResponse.data.slots
      state.slotsLoading = false
      state.slotsError = false
    }
    const booking = bookingResponse.data.booking
    let slot = state.slots.find(item => item.id === booking.slotId)
    if (!slot) {
      const slotsAgain = await api('/api/slots')
      if (epoch !== state.actorEpoch || seq !== checkoutSeq) return false
      state.slots = slotsAgain.data.slots
      state.slotsLoading = false
      state.slotsError = false
      slot = state.slots.find(item => item.id === booking.slotId)
    }
    if (!slot) {
      const error = new Error('NOT_FOUND')
      error.status = 404
      error.code = 'NOT_FOUND'
      throw error
    }
    if (state.route.name !== 'checkout' || state.checkout.id !== id) return false
    checkout.booking = booking
    checkout.slot = slot
    checkout.loading = false
    checkout.loadError = false
    checkout.notFound = false
    checkout.requiresSignIn = false
    checkout.busy = false
    checkout.expiryRefreshDone = booking.status !== 'held'
    if (!keepMessage) checkout.message = null
    if (!preserveUnknown) checkout.payUnknown = false
    render()
    if (focusAfter) focusElement('main h1')
    return true
  } catch (error) {
    if (epoch !== state.actorEpoch || seq !== checkoutSeq) return false
    if (error.status === 401) {
      handleSessionLoss()
      return false
    }
    if (error.status === 404 || error.status === 403) {
      checkout.booking = null
      checkout.slot = null
      checkout.notFound = true
      checkout.loading = false
      checkout.loadError = false
      checkout.busy = false
      checkout.payUnknown = false
      if (state.route.name === 'checkout' && state.checkout.id === id) {
        render()
        if (focusAfter) focusElement('main h1')
      }
      return false
    }
    checkout.loading = false
    checkout.busy = false
    if (checkout.booking) {
      if (!keepMessage) {
        checkout.message = {
          text: 'We couldn’t refresh this booking. Check your connection and try again. Your existing status is unchanged.',
          kind: 'error'
        }
      }
      if (state.route.name === 'checkout' && state.checkout.id === id) {
        render()
        if (focusAfter) focusElement('main h1')
      }
    } else {
      checkout.loadError = true
      if (state.route.name === 'checkout' && state.checkout.id === id) {
        render()
        if (focusAfter) focusElement('main h1')
      }
    }
    return false
  }
}

async function pay(outcome) {
  const checkout = state.checkout
  if (!checkout.booking || checkout.busy) return
  if (checkout.booking.status !== 'held' || checkout.booking.payment !== 'none') return
  const epoch = state.actorEpoch
  const id = checkout.booking.id
  checkout.busy = true
  checkout.outcome = outcome || 'success'
  checkout.message = null
  render()
  try {
    const response = await api('/api/pay', {
      method: 'POST',
      body: { id, outcome: checkout.outcome }
    })
    if (epoch !== state.actorEpoch) return
    if (state.route.name !== 'checkout' || state.checkout.id !== id) {
      checkout.busy = false
      return
    }
    checkout.booking = response.data.booking
    checkout.busy = false
    checkout.message = null
    checkout.payUnknown = false
    checkout.expiryRefreshDone = checkout.booking.status !== 'held'
    render()
    focusElement('main h1')
  } catch (error) {
    if (epoch !== state.actorEpoch) return
    if (state.route.name !== 'checkout' || state.checkout.id !== id) {
      checkout.busy = false
      return
    }
    checkout.busy = false
    if (error.status === 401) {
      handleSessionLoss()
      return
    }
    if (error.code === 'NOT_FOUND' || error.status === 404) {
      checkout.booking = null
      checkout.slot = null
      checkout.notFound = true
      checkout.loading = false
      checkout.payUnknown = false
      render()
      focusElement('main h1')
      return
    }
    if (error.code === 'EXPIRED' || error.code === 'UNAVAILABLE' || error.code === 'ACTIVE_HOLD') {
      checkout.message = {
        text: 'This hold has expired, so payment is closed. Choose another session to start a new hold.',
        kind: 'error'
      }
      await loadCheckout(id, { silent: true, keepMessage: true })
      if (epoch !== state.actorEpoch) return
      if (state.route.name === 'checkout' && state.checkout.id === id) {
        state.checkout.busy = false
        if (!state.checkout.message) {
          state.checkout.message = {
            text: 'This hold has expired, so payment is closed. Choose another session to start a new hold.',
            kind: 'error'
          }
        }
        render()
        focusElement('.alert')
      }
      refreshSlots({ silent: true, context: 'schedule' })
      return
    }
    if (isUnknownEffect(error)) {
      checkout.payUnknown = true
      checkout.message = {
        text: 'We couldn’t confirm your payment result. Check the booking status — the payment will not be repeated automatically.',
        kind: 'error'
      }
      render()
      focusElement('.alert')
      const ok = await loadCheckout(id, { silent: true, keepMessage: true, preserveUnknown: true })
      if (epoch !== state.actorEpoch) return
      if (state.route.name === 'checkout' && state.checkout.id === id && ok) {
        state.checkout.busy = false
        const booking = state.checkout.booking
        if (booking && (booking.status !== 'held' || booking.payment !== 'none')) {
          state.checkout.payUnknown = false
          state.checkout.message = null
          render()
          focusElement('main h1')
        }
      }
      return
    }
    checkout.message = {
      text: 'We couldn’t start the payment. Nothing was charged. Please check your connection and try again.',
      kind: 'error'
    }
    render()
    focusElement('.alert')
  }
}

async function checkStatus() {
  const checkout = state.checkout
  if (checkout.busy || !checkout.booking) return
  const epoch = state.actorEpoch
  const id = checkout.booking.id
  checkout.busy = true
  checkout.message = null
  render()
  const ok = await loadCheckout(id, { silent: true, keepMessage: true, preserveUnknown: true })
  if (epoch !== state.actorEpoch) return
  if (state.route.name !== 'checkout' || state.checkout.id !== id) return
  state.checkout.busy = false
  if (ok) state.checkout.payUnknown = false
  render()
  focusElement('main h1')
}

async function toggleStaff({ slotId, closed }) {
  if (state.actor !== 'staff' || state.staffBusyId) return
  const epoch = state.actorEpoch
  state.staffBusyId = slotId
  state.staffMessage = null
  render()
  try {
    await api('/api/staff', { method: 'POST', body: { slotId, closed } })
    if (epoch !== state.actorEpoch) return
    state.staffBusyId = null
    const refreshed = await refreshSlots({ silent: true, context: 'staff' })
    if (epoch !== state.actorEpoch) return
    state.staffMessage = refreshed
      ? {
          text: closed ? `${slotId} is now closed and hidden from sale until reopened.` : `${slotId} is reopened and bookable again.`,
          kind: 'success'
        }
      : {
          text: 'The change was saved, but the list could not be refreshed. Try again to see the latest availability.',
          kind: 'warning'
        }
    if (state.route.name === 'staff') render()
  } catch (error) {
    if (epoch !== state.actorEpoch) return
    state.staffBusyId = null
    if (error.status === 401) {
      handleSessionLoss()
      return
    }
    if (error.status === 404 || error.status === 409) {
      const refreshed = await refreshSlots({ silent: true, context: 'staff' })
      if (epoch !== state.actorEpoch) return
      state.staffMessage = refreshed
        ? {
            text: closed
              ? 'That slot can’t be closed because it is held, booked, started, or no longer free. The list was refreshed.'
              : 'That slot can’t be reopened because it is no longer free or has already started. The list was refreshed.',
            kind: 'error'
          }
        : {
            text: 'The slot could not be changed, and the list could not be refreshed. Check your connection and try again.',
            kind: 'error'
          }
      if (state.route.name === 'staff') {
        render()
        focusElement('.alert')
      }
      return
    }
    state.staffMessage = {
      text: error.status === 403
        ? 'Staff access is required to change slot availability.'
        : 'We couldn’t update the slot. Check your connection and try again.',
      kind: 'error'
    }
    if (state.route.name === 'staff') {
      render()
      focusElement('.alert')
    }
  }
}

function handleSessionLoss() {
  state.actorEpoch += 1
  state.actor = null
  clearPrivateState()
  if (state.route.name === 'checkout') {
    const id = state.route.id
    state.checkout = { ...emptyCheckout(id), requiresSignIn: true, loading: false }
    state.autoSignInFor = id
  } else {
    state.autoSignInFor = null
  }
  render()
  openSignIn()
}

async function handleChooseActor(actor) {
  if (signIn?.busy) return
  updateSignIn({ busy: true, error: null })
  try {
    const response = await api('/api/login', { method: 'POST', body: { actor } })
    const chosen = response.data.actor
    state.actorEpoch += 1
    state.actor = chosen
    clearPrivateState()
    state.autoSignInFor = null
    closeSignIn(false)
    if (chosen === 'staff') {
      if (state.route.name !== 'staff') {
        await navigate('/staff')
      } else {
        render()
        await refreshSlots({ silent: true, context: 'staff' })
        if (state.route.name === 'staff') focusElement('main h1')
      }
      return
    }
    if (state.route.name === 'bookings') {
      state.bookings = []
      state.bookingsLoading = true
      state.bookingsError = false
      render()
      await loadBookings()
      if (state.route.name === 'bookings') focusElement('main h1')
      return
    }
    if (state.route.name === 'checkout') {
      const id = state.route.id
      state.checkout = emptyCheckout(id)
      render()
      await loadCheckout(id)
      if (state.route.name === 'checkout' && state.checkout.id === id) focusElement('main h1')
      return
    }
    if (state.route.name === 'schedule') {
      render()
      if (state.selectedId) {
        const target = document.querySelector('.schedule-confirm')
        if (target) target.focus({ preventScroll: true })
        else focusElement('main h1')
      } else {
        focusElement('main h1')
      }
      loadResumeHold()
      return
    }
    render()
    focusElement('main h1')
  } catch (error) {
    updateSignIn({
      busy: false,
      error: isUnknownEffect(error) || error.network
        ? 'We couldn’t sign you in. Check your connection and try again.'
        : 'We couldn’t sign you in. Please choose an account and try again.'
    })
  }
}

async function handleSignOut() {
  try {
    await api('/api/logout', { method: 'POST', body: {} })
  } catch {}
  state.actorEpoch += 1
  state.actor = null
  state.autoSignInFor = null
  clearPrivateState()
  state.selectedId = null
  closeSignIn(false)
  await navigate('/', { focus: true })
}

async function enterRoute({ initial = false, focus = false } = {}) {
  const route = state.route
  if (route.name === 'home') {
    render(focus ? 'main h1' : null)
    if (!initial) refreshSlots({ silent: true, context: 'home' })
    return
  }
  if (route.name === 'schedule') {
    if (!initial) {
      render(focus ? 'main h1' : null)
      await refreshSlots({ silent: state.slots.length > 0, context: 'schedule' })
      if (state.route.name !== 'schedule') return
      if (isMember(state.actor)) loadResumeHold()
      if (focus) focusElement('main h1')
      return
    }
    render(focus ? 'main h1' : null)
    if (isMember(state.actor)) loadResumeHold()
    return
  }
  if (route.name === 'bookings') {
    if (isMember(state.actor)) {
      state.bookingsLoading = true
      state.bookingsError = false
    }
    render(focus ? 'main h1' : null)
    if (isMember(state.actor)) {
      await loadBookings()
      if (focus && state.route.name === 'bookings') focusElement('main h1')
    }
    return
  }
  if (route.name === 'staff') {
    render(focus ? 'main h1' : null)
    if (!initial) {
      await refreshSlots({ silent: state.slots.length > 0, context: 'staff' })
      if (focus && state.route.name === 'staff') focusElement('main h1')
    }
    return
  }
  if (route.name === 'checkout') {
    render(focus ? 'main h1' : null)
    await loadCheckout(route.id)
    if (focus && state.route.name === 'checkout') focusElement('main h1')
    return
  }
  render(focus ? 'main h1' : null)
}

async function navigate(path, { replace = false, focus = true, flash = null } = {}) {
  const url = new URL(path, location.origin)
  if (url.origin !== location.origin) return
  const target = url.pathname + url.search
  const current = location.pathname + location.search
  if (target !== current) {
    if (replace) history.replaceState(null, '', target)
    else history.pushState(null, '', target)
  }
  const next = parseRoute(url.pathname)
  resetForRoute(next, state.route)
  state.route = next
  if (next.name === 'checkout' && flash) state.checkout.message = flash
  window.scrollTo(0, 0)
  await enterRoute({ initial: false, focus })
}

async function handlePopState() {
  const next = parseRoute(location.pathname)
  resetForRoute(next, state.route)
  state.route = next
  window.scrollTo(0, 0)
  await enterRoute({ initial: false, focus: true })
}

function tickCountdown() {
  if (state.route.name !== 'checkout') return
  const checkout = state.checkout
  const booking = checkout.booking
  if (!booking || booking.status !== 'held') return
  const remaining = booking.expiresAt - serverNow()
  const countdown = document.querySelector('[data-countdown]')
  const text = formatCountdown(remaining)
  if (countdown && countdown.textContent !== text) countdown.textContent = text
  const bar = document.querySelector('[data-countdown-bar]')
  if (bar) bar.style.width = countdownPercent(remaining) + '%'
  if (remaining <= 0 && !checkout.expiryRefreshDone && !checkout.busy) {
    checkout.expiryRefreshDone = true
    const epoch = state.actorEpoch
    const id = booking.id
    loadCheckout(id, { silent: true, keepMessage: true }).then(() => {
      if (epoch !== state.actorEpoch) return
    })
  }
}

function bindLifecycle() {
  if (didBindLifecycle) return
  didBindLifecycle = true
  window.addEventListener('popstate', handlePopState)
  window.addEventListener('online', () => {
    if (state.route.name === 'home' || state.route.name === 'schedule' || state.route.name === 'staff') {
      refreshSlots({ silent: true, context: state.route.name })
      if (state.route.name === 'schedule' && isMember(state.actor)) loadResumeHold()
      return
    }
    if (state.route.name === 'bookings' && isMember(state.actor)) {
      state.bookingsLoading = !state.bookings.length
      loadBookings()
      return
    }
    if (state.route.name === 'checkout' && isMember(state.actor) && state.checkout.booking && state.checkout.id) {
      loadCheckout(state.checkout.id, {
        silent: true,
        keepMessage: true,
        preserveUnknown: state.checkout.payUnknown
      })
    }
  })
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible') return
    if (state.route.name !== 'checkout' || !isMember(state.actor) || !state.checkout.booking || !state.checkout.id) return
    loadCheckout(state.checkout.id, {
      silent: true,
      keepMessage: true,
      preserveUnknown: state.checkout.payUnknown
    })
  })
  setInterval(tickCountdown, 250)
}

async function boot() {
  state.route = parseRoute(location.pathname)
  if (state.route.name === 'checkout') state.checkout = emptyCheckout(state.route.id)
  if (state.route.name === 'bookings') state.bookingsLoading = true
  const [sessionResult, slotsResult] = await Promise.allSettled([api('/api/session'), api('/api/slots')])
  if (sessionResult.status === 'fulfilled') state.actor = sessionResult.value.data.actor ?? null
  if (slotsResult.status === 'fulfilled') {
    state.slots = slotsResult.value.data.slots
    state.slotsLoading = false
    state.slotsError = false
  } else {
    state.slotsLoading = false
    state.slotsError = true
  }
  await enterRoute({ initial: true, focus: false })
}

bindLifecycle()
boot().catch(() => {
  state.slotsLoading = false
  state.slotsError = true
  render()
})
