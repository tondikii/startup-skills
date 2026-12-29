import { brandMark, courtArt, emptyCourtArt, icon } from './art.js'

function h(tag, props, ...children) {
  const node = document.createElement(tag)
  if (props) {
    for (const [key, value] of Object.entries(props)) {
      if (value === null || value === undefined || value === false) continue
      if (key === 'class') node.className = value
      else if (key === 'dataset') Object.assign(node.dataset, value)
      else if (key === 'style' && typeof value === 'object') Object.assign(node.style, value)
      else if (key.startsWith('on') && typeof value === 'function') node.addEventListener(key.slice(2).toLowerCase(), value)
      else if (value === true) node.setAttribute(key, '')
      else node.setAttribute(key, String(value))
    }
  }
  for (const child of children.flat(Infinity)) {
    if (child === null || child === undefined || child === false) continue
    node.append(child instanceof Node ? child : document.createTextNode(String(child)))
  }
  return node
}

function raw(markup, className = '', ariaHidden = false) {
  const node = document.createElement('span')
  if (className) node.className = className
  if (ariaHidden) node.setAttribute('aria-hidden', 'true')
  node.innerHTML = markup
  return node
}

function iconNode(name, size = 20, className = '') {
  return raw(icon(name, size), className ? `icon-wrap ${className}` : 'icon-wrap', true)
}

function call(fn, ...args) {
  if (typeof fn === 'function') return fn(...args)
}

export function formatRupiah(amount) {
  const value = Number.isFinite(Number(amount)) ? Math.max(0, Math.trunc(Number(amount))) : 0
  return 'Rp ' + String(value).replace(/\B(?=(\d{3})+(?!\d))/g, '.')
}

const longDateFormatter = new Intl.DateTimeFormat('en-GB', {
  weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'
})
const shortDateFormatter = new Intl.DateTimeFormat('en-GB', {
  weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC'
})
const wibTimeFormatter = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: 'Asia/Jakarta'
})

export function formatLongDate(date) {
  if (!date) return 'Tomorrow in Jakarta'
  return longDateFormatter.format(new Date(date + 'T00:00:00Z'))
}

export function formatShortDate(date) {
  if (!date) return 'Date to be confirmed'
  return shortDateFormatter.format(new Date(date + 'T00:00:00Z'))
}

export function formatTimeWib(epochMs) {
  return wibTimeFormatter.format(new Date(epochMs))
}

export function endTime(time) {
  const [hours, minutes] = String(time || '00:00').split(':').map(Number)
  const total = (hours * 60 + minutes + 60) % (24 * 60)
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`
}

export function formatCountdown(remainingMs) {
  const totalSeconds = Math.max(0, Math.ceil(Number(remainingMs || 0) / 1000))
  return `${Math.floor(totalSeconds / 60)}:${String(totalSeconds % 60).padStart(2, '0')}`
}

export function countdownPercent(remainingMs) {
  return Math.max(0, Math.min(100, (Number(remainingMs || 0) / 300000) * 100))
}

function accountName(actor) {
  if (actor === 'staff') return 'Venue staff'
  if (actor === 'A' || actor === 'B') return `Member ${actor}`
  return ''
}

function isMember(actor) {
  return actor === 'A' || actor === 'B'
}

function slotState(slot) {
  if (slot?.closed) {
    return { available: false, label: 'Unavailable', tone: 'closed', note: 'Closed by venue staff' }
  }
  if (slot?.available) {
    return { available: true, label: 'Available', tone: 'free', note: '' }
  }
  return { available: false, label: 'Unavailable', tone: 'busy', note: 'Already held, booked, or started' }
}

function staffSlotState(slot) {
  if (slot?.closed) return { label: 'Closed', tone: 'closed', note: 'Hidden from sale until reopened' }
  if (slot?.available) return { label: 'Available', tone: 'free', note: '' }
  return { label: 'Unavailable', tone: 'busy', note: 'Held, booked, or already started' }
}

function bookingState(booking) {
  if (booking.status === 'held' && booking.payment === 'pending') {
    return { label: 'Payment pending', tone: 'warning' }
  }
  if (booking.status === 'held') return { label: 'Held', tone: 'warning' }
  if (booking.status === 'confirmed') return { label: 'Confirmed', tone: 'success' }
  if (booking.status === 'failed') return { label: 'Payment failed', tone: 'danger' }
  return { label: 'Expired', tone: 'neutral' }
}

export function Header({ actor, route, onHome, onSchedule, onBookings, onStaff, onSignIn, onSignOut }) {
  const member = isMember(actor)
  const name = accountName(actor)
  const nav = h('nav', { class: 'site-nav', 'aria-label': 'Primary' },
    h('button', {
      class: 'nav-link nav-home', type: 'button',
      'aria-current': route === 'home' ? 'page' : undefined,
      onClick: () => call(onHome)
    }, 'Home'),
    h('button', {
      class: 'nav-link', type: 'button',
      'aria-current': route === 'schedule' || route === 'checkout' ? 'page' : undefined,
      onClick: () => call(onSchedule)
    }, 'Schedule'),
    member && h('button', {
      class: 'nav-link', type: 'button',
      'aria-current': route === 'bookings' ? 'page' : undefined,
      onClick: () => call(onBookings)
    }, 'My bookings'),
    actor === 'staff' && h('button', {
      class: 'nav-link', type: 'button',
      'aria-current': route === 'staff' ? 'page' : undefined,
      onClick: () => call(onStaff)
    }, 'Staff console')
  )

  const account = actor
    ? h('div', { class: 'header-account' },
        h('span', { class: 'account-chip' },
          h('span', { class: 'avatar', 'aria-hidden': 'true' }, actor === 'staff' ? 'S' : actor),
          h('span', { class: 'account-name' }, name)
        ),
        h('button', { class: 'nav-link nav-signout', type: 'button', onClick: () => call(onSignOut) }, 'Sign out')
      )
    : h('div', { class: 'header-account' },
        h('button', { class: 'btn btn-outline btn-sm', type: 'button', onClick: () => call(onSignIn) }, 'Sign in')
      )

  return h('header', { class: 'site-header' },
    h('div', { class: 'container header-inner' },
      h('button', { class: 'brand', type: 'button', onClick: () => call(onHome), 'aria-label': 'Rally home' },
        raw(brandMark, 'brand-mark', true),
        h('span', { class: 'brand-word' }, 'Rally')
      ),
      nav,
      account
    )
  )
}

function Footer() {
  return h('footer', { class: 'site-footer' },
    h('div', { class: 'container footer-grid' },
      h('div', { class: 'footer-brand' },
        h('div', { class: 'brand brand-static' }, raw(brandMark, 'brand-mark', true), h('span', { class: 'brand-word' }, 'Rally')),
        h('p', {}, 'Badminton, booked simply. A local demo at Rally Jakarta.')
      ),
      h('div', { class: 'footer-col' },
        h('p', { class: 'footer-title' }, 'Venue'),
        h('p', {}, 'Rally Jakarta · Court 1'),
        h('p', {}, 'Asia/Jakarta (WIB, UTC+07:00)')
      ),
      h('div', { class: 'footer-col' },
        h('p', { class: 'footer-title' }, 'Good to know'),
        h('p', {}, 'One-hour sessions · Rp 150.000'),
        h('p', {}, 'Payment is simulated in this release.')
      )
    ),
    h('div', { class: 'container footer-base' },
      h('span', {}, 'Rally court booking'),
      h('span', {}, 'No real payments are processed.')
    )
  )
}

function headerFor(props, route) {
  return Header({
    actor: props.actor ?? null,
    route,
    onHome: props.onHome,
    onSchedule: props.onSchedule ?? props.onHome,
    onBookings: props.onBookings,
    onStaff: props.onStaff,
    onSignIn: props.onSignIn,
    onSignOut: props.onSignOut
  })
}

function Alert({ message, kind = 'info', onRetry, retryLabel = 'Try again', onResume, onDismiss }) {
  if (!message) return null
  const role = kind === 'error' ? 'alert' : 'status'
  const iconName = kind === 'success' ? 'check' : kind === 'error' ? 'alert' : kind === 'warning' ? 'clock' : 'info'
  return h('div', {
    class: `alert alert-${kind}`, role, 'data-message-kind': kind, tabindex: '-1'
  },
    iconNode(iconName, 20, 'alert-icon'),
    h('div', { class: 'alert-body' },
      h('p', { class: 'alert-text' }, message),
      onResume && h('button', { class: 'btn btn-sm btn-soft alert-action', type: 'button', onClick: () => call(onResume) }, 'Resume booking')
    ),
    (onRetry || onDismiss) && h('div', { class: 'alert-actions' },
      onRetry && h('button', { class: 'btn btn-sm btn-soft', type: 'button', onClick: () => call(onRetry) }, retryLabel),
      onDismiss && h('button', {
        class: 'icon-btn alert-close', type: 'button', 'aria-label': 'Dismiss message',
        onClick: () => call(onDismiss)
      }, iconNode('close', 18))
    )
  )
}

function SkeletonCards({ count = 2, label = 'Loading sessions' }) {
  return h('div', { class: 'skeleton-list', role: 'status', 'aria-label': label },
    h('span', { class: 'sr-only' }, label + '…'),
    Array.from({ length: count }, () => h('div', { class: 'skeleton-card', 'aria-hidden': 'true' },
      h('span', { class: 'skeleton skeleton-time' }),
      h('span', { class: 'skeleton-lines' },
        h('span', { class: 'skeleton skeleton-line skeleton-line-short' }),
        h('span', { class: 'skeleton skeleton-line' })
      ),
      h('span', { class: 'skeleton skeleton-dot' })
    ))
  )
}

function LoadError({ onRetry, title = 'We couldn’t load the schedule.', text = 'Check your connection and try again. Nothing was booked or charged.' }) {
  return h('div', { class: 'state-card error-state', role: 'alert' },
    iconNode('alert', 28, 'state-icon'),
    h('h2', {}, title),
    h('p', {}, text),
    h('button', { class: 'btn btn-primary', type: 'button', onClick: () => call(onRetry) }, 'Try again')
  )
}

function EmptySlots({ onRetry, title = 'No sessions are open right now.', text = 'Both sessions are unavailable or already started. Refresh to check for changes.' }) {
  return h('div', { class: 'state-card empty-state', role: 'status' },
    raw(emptyCourtArt, 'state-art'),
    h('h2', {}, title),
    h('p', {}, text),
    h('button', { class: 'btn btn-primary', type: 'button', onClick: () => call(onRetry) }, 'Refresh schedule')
  )
}

function SessionButton({ slot, selected = false, onChoose, busy = false }) {
  const state = slotState(slot)
  const accessible = `${slot.time} WIB, ${slot.court}, 60 minutes, ${formatRupiah(slot.price)}, ${state.label}, session ${slot.id}`
  return h('button', {
    class: `session-card${selected ? ' is-selected' : ''}${state.available ? '' : ' is-unavailable'}`,
    type: 'button',
    dataset: { slotId: slot.id },
    'aria-pressed': selected ? 'true' : 'false',
    'aria-label': accessible,
    disabled: !state.available || busy,
    onClick: () => { if (state.available && !busy) call(onChoose, slot.id) }
  },
    h('span', { class: 'slot-time' }, slot.time, h('small', {}, 'WIB')),
    h('span', { class: 'slot-info' },
      h('span', { class: 'slot-meta' }, `${slot.court} · 60 min · Session ${slot.id}`),
      h('span', { class: 'slot-price-row' },
        h('strong', { class: 'slot-price' }, formatRupiah(slot.price)),
        h('span', { class: `status-pill status-${state.tone}` }, state.label)
      ),
      state.note && h('span', { class: 'slot-note' }, state.note)
    ),
    h('span', { class: 'slot-select', 'aria-hidden': 'true' },
      selected ? raw(icon('check', 18), 'select-check', true) : h('span', { class: 'select-ring' })
    )
  )
}

function ReviewRow(label, value) {
  return h('div', { class: 'review-line' }, h('dt', {}, label), h('dd', {}, value))
}

function ReviewCard({ selected, actor, busy, onConfirm, onHome }) {
  const member = isMember(actor)
  const staff = actor === 'staff'
  let ctaLabel = 'Sign in to confirm'
  if (member) ctaLabel = busy ? 'Holding your slot…' : 'Confirm booking'
  if (staff) ctaLabel = 'Staff account'

  let hint = 'Choose an available session above to continue.'
  if (selected) {
    if (staff) hint = 'Staff accounts manage slot availability from the staff console.'
    else if (member) hint = 'Holding is free. You’ll have five minutes to pay — or until the session starts, if sooner.'
    else hint = 'You’ll choose a demo member account before holding the slot.'
  }

  const content = selected
    ? h('div', { class: 'review-selected' },
        h('div', { class: 'review-slot' },
          h('div', { class: 'review-slot-time' }, selected.time, h('span', {}, 'WIB')),
          h('div', { class: 'review-slot-meta' },
            h('strong', {}, selected.court),
            h('span', {}, `Session ${selected.id} · 60 minutes`)
          )
        ),
        h('dl', { class: 'review-lines' },
          ReviewRow('Date', formatShortDate(selected.date)),
          ReviewRow('Venue', selected.venue),
          ReviewRow('Time', `${selected.time} – ${endTime(selected.time)} WIB`)
        ),
        h('div', { class: 'review-total' },
          h('span', {}, 'Total'),
          h('strong', {}, formatRupiah(selected.price))
        ),
        h('p', { class: 'review-price-note' }, 'Full one-hour session. No booking fee.'),
        h('button', {
          class: 'btn btn-primary btn-lg btn-block schedule-confirm',
          type: 'button',
          'data-action': 'confirm',
          disabled: busy || staff,
          'aria-busy': busy ? 'true' : undefined,
          onClick: () => { if (!busy && !staff) call(onConfirm) }
        }, ctaLabel),
        h('p', { class: 'review-note' }, hint)
      )
    : h('div', { class: 'review-empty' },
        raw(emptyCourtArt, 'review-empty-art'),
        h('p', { class: 'review-empty-title' }, 'Pick a time to see your total.'),
        h('p', { class: 'review-empty-text' }, 'The court, start time and full price will appear here before you commit.')
      )

  return h('aside', { class: 'review-card', 'aria-labelledby': 'review-heading' },
    h('div', { class: 'review-head' },
      h('div', {},
        h('p', { class: 'eyebrow' }, 'Review'),
        h('h2', { id: 'review-heading' }, 'Your selection')
      ),
      raw(icon('ticket', 24), 'review-head-icon', true)
    ),
    content,
    h('div', { class: 'review-foot' },
      iconNode('lock', 15),
      h('span', {}, staff ? 'Staff accounts cannot hold or pay for slots.' : 'No payment is taken until the next step.')
    )
  )
}

export function Home(props) {
  const { slots = [], loading = false, error = false, actor = null, message = null, messageKind = 'info', onSchedule, onChoose, onRetry } = props
  const dateLabel = slots[0]?.date ? formatLongDate(slots[0].date) : 'Tomorrow in Jakarta'
  const freeCount = slots.filter(slot => slotState(slot).available).length

  let sessions
  if (loading && !slots.length) sessions = SkeletonCards({ count: 2 })
  else if (error && !slots.length) sessions = LoadError({ onRetry })
  else if (!slots.length) sessions = EmptySlots({ onRetry })
  else sessions = h('div', { class: 'home-sessions' },
    slots.map(slot => SessionButton({
      slot,
      onChoose: id => call(onChoose, id)
    }))
  )

  const steps = [
    { number: '01', icon: 'calendar', title: 'Pick a time', text: 'Compare both one-hour sessions at Rally Jakarta. The full price is shown before you commit.' },
    { number: '02', icon: 'clock', title: 'Hold it for five minutes', text: 'Sign in as a member and confirm the slot. Your hold lasts five minutes or until the session starts, whichever comes first.' },
    { number: '03', icon: 'credit-card', title: 'Pay in the simulator', text: 'Choose success, pending or failure to see how checkout responds. No real money moves.' }
  ]

  return h('div', { class: 'screen' },
    headerFor(props, 'home'),
    h('main', { id: 'main', class: 'page home-page', tabindex: '-1' },
      message && h('div', { class: 'container page-alert' }, Alert({ message, kind: messageKind })),
      h('section', { class: 'hero' },
        h('div', { class: 'container hero-grid' },
          h('div', { class: 'hero-copy' },
            h('p', { class: 'eyebrow' }, h('span', { class: 'eyebrow-dot' }), 'Rally Jakarta · Badminton court booking'),
            h('h1', { class: 'hero-title' }, 'Make the court ', h('em', {}, 'yours.')),
            h('p', { class: 'hero-lede' }, 'Two crisp one-hour sessions. One court in Jakarta. Pick a time, hold it while you pay, and bring your best game.'),
            h('div', { class: 'hero-actions' },
              h('button', { class: 'btn btn-primary btn-lg', type: 'button', onClick: () => call(onSchedule) },
                'See tomorrow’s times', iconNode('arrow-right', 20, 'btn-icon')
              ),
              h('a', { class: 'btn btn-secondary btn-lg', href: '#how-it-works' }, 'How it works')
            ),
            h('dl', { class: 'hero-facts' },
              h('div', { class: 'hero-fact' }, h('dt', {}, 'Venue'), h('dd', {}, 'Rally Jakarta · Court 1')),
              h('div', { class: 'hero-fact' }, h('dt', {}, 'Sessions'), h('dd', {}, '60 minutes each')),
              h('div', { class: 'hero-fact' }, h('dt', {}, 'Price'), h('dd', {}, 'Rp 150.000 ', h('span', {}, '/ hour')))
            )
          ),
          h('div', { class: 'hero-art' },
            raw(courtArt, 'hero-art-svg'),
            h('div', { class: 'hero-ticket hero-ticket-top' },
              h('span', { class: 'ticket-icon' }, iconNode('calendar', 18)),
              h('span', { class: 'ticket-copy' },
                h('small', {}, 'Playing day'),
                h('strong', {}, dateLabel)
              )
            ),
            h('div', { class: 'hero-ticket hero-ticket-bottom' },
              h('span', { class: 'ticket-icon ticket-icon-lime' }, iconNode('ticket', 18)),
              h('span', { class: 'ticket-copy' },
                h('small', {}, freeCount === 0 ? 'Both sessions unavailable' : freeCount === 1 ? '1 session open' : '2 sessions open'),
                h('strong', {}, 'From ' + formatRupiah(150000))
              )
            )
          )
        )
      ),
      h('section', { class: 'section', id: 'sessions', 'aria-labelledby': 'home-sessions-title' },
        h('div', { class: 'container' },
          h('div', { class: 'section-head' },
            h('div', {},
              h('p', { class: 'eyebrow' }, 'Tomorrow at Rally'),
              h('h2', { id: 'home-sessions-title' }, 'Two sessions. Pick your pace.')
            ),
            h('p', { class: 'section-side-copy' }, 'Each session is one full hour on Court 1. The price covers the whole court.')
          ),
          sessions
        )
      ),
      h('section', { class: 'section how-section', id: 'how-it-works', 'aria-labelledby': 'how-title' },
        h('div', { class: 'container' },
          h('div', { class: 'section-head' },
            h('div', {},
              h('p', { class: 'eyebrow' }, 'How it works'),
              h('h2', { id: 'how-title' }, 'From “free?” to “see you on court.”')
            ),
            h('p', { class: 'section-side-copy' }, 'A clear hold, a visible deadline and a checkout you can try without spending a rupiah.')
          ),
          h('ol', { class: 'steps' },
            steps.map(step => h('li', { class: 'step' },
              h('div', { class: 'step-top' },
                h('span', { class: 'step-number' }, step.number),
                h('span', { class: 'step-icon' }, iconNode(step.icon, 22))
              ),
              h('h3', {}, step.title),
              h('p', {}, step.text)
            ))
          ),
          h('div', { class: 'notice-band' },
            iconNode('shield', 24, 'notice-icon'),
            h('div', {},
              h('strong', {}, 'A note on payments'),
              h('p', {}, 'This release uses a controlled payment simulator. Nothing is charged to a real card, and venue staff can only close or reopen free slots — never move a booking.')
            )
          )
        )
      )
    ),
    Footer()
  )
}

export function Schedule(props) {
  const {
    slots = [], selectedId = null, loading = false, error = false, busy = false, message = null,
    messageKind = 'info', actor = null, onChoose, onSchedule, onHome, onConfirm, onRetry, onSignIn,
    onBookings, onStaff, onSignOut, onResume, onDismissMessage
  } = props
  const dateValue = slots[0]?.date
  const selectedSlot = slots.find(slot => slot.id === selectedId)
  const selected = selectedSlot && slotState(selectedSlot).available ? selectedSlot : null

  let sessionList
  if (loading && !slots.length) sessionList = SkeletonCards({ count: 2, label: 'Loading schedule' })
  else if (error && !slots.length) sessionList = LoadError({ onRetry })
  else if (!slots.some(slot => slotState(slot).available)) sessionList = EmptySlots({ onRetry })
  else sessionList = h('div', { class: 'session-list-cards' },
    slots.map(slot => SessionButton({
      slot,
      selected: selected?.id === slot.id,
      busy,
      onChoose: id => call(onChoose, id)
    }))
  )

  return h('div', { class: 'screen' },
    headerFor(props, 'schedule'),
    h('main', { id: 'main', class: 'page schedule-page', tabindex: '-1' },
      h('div', { class: 'container' },
        h('div', { class: 'page-head' },
          h('div', { class: 'page-head-copy' },
            h('nav', { class: 'breadcrumb', 'aria-label': 'Breadcrumb' },
              h('button', { class: 'breadcrumb-link', type: 'button', onClick: () => call(onHome) }, 'Home'),
              raw(icon('chevron-right', 13), 'breadcrumb-sep', true),
              h('span', { 'aria-current': 'page' }, 'Schedule')
            ),
            h('p', { class: 'eyebrow' }, 'Rally Jakarta · Court 1'),
            h('h1', {}, 'Choose your slot.'),
            h('p', { class: 'page-lede' }, 'Two one-hour sessions tomorrow. Times are shown in Jakarta (WIB), and the price is the same for either session.')
          ),
          h('div', { class: 'date-badge' },
            h('span', { class: 'date-badge-label' }, 'Playing day'),
            h('strong', {}, dateValue ? formatShortDate(dateValue) : (loading ? 'Loading…' : 'Tomorrow')),
            h('span', { class: 'date-badge-zone' }, iconNode('map-pin', 14), 'Jakarta · WIB')
          )
        ),
        Alert({ message, kind: messageKind, onResume, onDismiss: onDismissMessage }),
        h('div', { class: 'schedule-grid' },
          h('section', { class: 'session-list', 'aria-labelledby': 'sessions-heading', 'aria-busy': loading ? 'true' : 'false' },
            h('div', { class: 'list-head' },
              h('div', {},
                h('p', { class: 'eyebrow' }, 'Tomorrow’s sessions'),
                h('h2', { id: 'sessions-heading' }, 'Court 1 availability')
              ),
              h('span', { class: 'list-count' }, loading ? 'Loading' : `${slots.length} ${slots.length === 1 ? 'session' : 'sessions'}`)
            ),
            sessionList,
            h('div', { class: 'list-foot' },
              iconNode('clock', 15),
              h('span', {}, 'Holds last five minutes, capped at the session start. Prices are in Indonesian rupiah.')
            )
          ),
          ReviewCard({ selected, actor, busy, onConfirm, onHome })
        )
      )
    ),
    Footer()
  )
}

function ReceiptRow(label, value) {
  return h('div', { class: 'receipt-row' }, h('dt', {}, label), h('dd', {}, value))
}

function RefundCallout(refunds, price) {
  if (!refunds) return null
  return h('div', { class: 'refund-callout', role: 'status' },
    iconNode('refund', 22, 'refund-icon'),
    h('div', {},
      h('strong', {}, `${refunds} full ${refunds === 1 ? 'refund' : 'refunds'} issued`),
      h('p', {}, `${formatRupiah(price * refunds)} returned in the simulator. A refund never changes or displaces another player’s booking.`)
    )
  )
}

function CheckoutSummary({ booking, slot, price }) {
  const state = bookingState(booking)
  return h('aside', { class: 'summary-card', 'aria-labelledby': 'summary-heading', dataset: { bookingId: booking.id } },
    h('div', { class: 'summary-head' },
      h('p', { class: 'eyebrow' }, 'Your session'),
      h('h2', { id: 'summary-heading', class: 'sr-only' }, 'Booking summary')
    ),
    h('div', { class: 'summary-time' }, slot.time, h('span', {}, 'WIB')),
    h('p', { class: 'summary-meta' }, `${slot.court} · 60 minutes`),
    h('dl', { class: 'summary-lines' },
      ReceiptRow('Date', formatShortDate(slot.date)),
      ReceiptRow('Venue', slot.venue),
      ReceiptRow('Reference', h('code', { class: 'booking-ref', title: booking.id }, booking.id.slice(0, 8).toUpperCase())),
      ReceiptRow('Status', h('span', { class: `status-pill status-${state.tone}` }, state.label))
    ),
    h('div', { class: 'summary-total' },
      h('span', {}, 'Total'),
      h('strong', {}, formatRupiah(price))
    ),
    h('p', { class: 'summary-note' }, 'Full one-hour session. Payment is simulated.')
  )
}

export function Checkout(props) {
  const {
    booking, slot, actor = null, remainingMs = 0, busy = false, message = null, messageKind = 'error',
    outcome = 'success', loading = false, loadError = false, requiresSignIn = false, paymentUnknown = false,
    onOutcome, onPay, onCheckStatus, onRetry, onSchedule, onBookings, onHome, onSignIn, onSignOut
  } = props

  if (!booking || !slot) {
    let unavailable
    if (loading) {
      unavailable = h('div', { class: 'state-card', role: 'status', 'aria-busy': 'true' },
        iconNode('ticket', 30, 'state-icon'),
        h('h1', {}, 'Loading your booking.'),
        h('p', {}, 'Checking the latest status with the server.')
      )
    } else if (requiresSignIn) {
      unavailable = h('div', { class: 'state-card', role: 'status' },
        iconNode('lock', 30, 'state-icon'),
        h('h1', {}, 'Sign in to view this booking.'),
        h('p', {}, 'Bookings are private to the member account that placed the hold.'),
        h('button', { class: 'btn btn-primary', type: 'button', onClick: () => call(onSignIn) }, 'Sign in')
      )
    } else if (loadError) {
      unavailable = LoadError({
        onRetry,
        title: 'We couldn’t load this booking.',
        text: 'Check your connection and try again. Nothing was changed.'
      })
    } else {
      unavailable = h('div', { class: 'state-card', role: 'status' },
        iconNode('ticket', 30, 'state-icon'),
        h('h1', {}, 'Booking unavailable.'),
        h('p', {}, 'We couldn’t open this booking. It may belong to another account.'),
        h('button', { class: 'btn btn-primary', type: 'button', onClick: () => call(onBookings) }, 'Go to my bookings')
      )
    }
    return h('div', { class: 'screen' },
      headerFor(props, 'checkout'),
      h('main', { id: 'main', class: 'page', tabindex: '-1' },
        h('div', { class: 'container narrow-container' }, unavailable)
      ),
      Footer()
    )
  }

  const price = slot.price
  const state = bookingState(booking)
  const held = booking.status === 'held'
  const pending = held && booking.payment === 'pending'
  const showPay = held && booking.payment === 'none'
  const confirmed = booking.status === 'confirmed'
  const expired = booking.status === 'expired'
  const failed = booking.status === 'failed'
  const refunds = booking.refunds || 0

  let eyebrow = `Checkout · ${slot.time} WIB`
  let title = 'Almost on court.'
  let lede = `We’re holding ${slot.time} WIB on Court 1 for you. Finish payment before the hold runs out.`
  if (pending) {
    eyebrow = 'Payment pending'
    title = 'We’re checking your payment.'
    lede = 'The simulator hasn’t confirmed yet. Your hold still ends at its original deadline.'
  } else if (confirmed) {
    eyebrow = 'Booking confirmed'
    title = 'You’re on court.'
    lede = 'Your session is locked in. We’ll see you at Rally Jakarta.'
  } else if (expired) {
    eyebrow = 'Hold expired'
    title = 'This hold has expired.'
    lede = 'The slot is back on the schedule for other players.'
  } else if (failed) {
    eyebrow = 'Payment failed'
    title = 'Payment didn’t go through.'
    lede = 'The hold was released right away. Choose another time to try again.'
  }

  const countdown = held
    ? h('div', { class: 'countdown-card' },
        h('div', { class: 'countdown-copy' },
          h('div', {},
            h('span', { class: 'countdown-label' }, pending ? 'Hold still ends in' : 'Time left to pay'),
            h('strong', { class: 'countdown', dataset: { countdown: '' } }, formatCountdown(remainingMs))
          ),
          h('span', { class: 'countdown-note' }, `Hold ends at ${formatTimeWib(booking.expiresAt)} WIB, or when the session starts.`)
        ),
        h('div', { class: 'countdown-track', 'aria-hidden': 'true' },
          h('span', { class: 'countdown-bar', dataset: { countdownBar: '' }, style: { width: countdownPercent(remainingMs) + '%' } })
        )
      )
    : null

  let panel
  if (showPay && paymentUnknown) {
    panel = h('section', { class: 'state-card', role: 'status', 'aria-labelledby': 'payment-unknown-title' },
      iconNode('alert', 30, 'state-icon'),
      h('h2', { id: 'payment-unknown-title' }, 'Payment status unknown'),
      h('p', {}, 'We couldn’t confirm whether the payment reached the server. Your payment will not be repeated automatically. Check the booking status before trying again.'),
      h('div', { class: 'state-actions' },
        h('button', {
          class: 'btn btn-primary btn-lg', type: 'button', disabled: busy,
          onClick: () => call(onCheckStatus)
        }, busy ? 'Checking…' : 'Check status'),
        h('button', { class: 'btn btn-secondary btn-lg', type: 'button', onClick: () => call(onBookings) }, 'View my bookings')
      )
    )
  } else if (showPay) {
    const options = [
      { value: 'success', title: 'Success', desc: 'Confirm the booking if the hold is still active.' },
      { value: 'pending', title: 'Pending', desc: 'Keep the hold active and check back later.' },
      { value: 'failure', title: 'Failure', desc: 'Release the hold immediately.' }
    ]
    panel = h('section', { class: 'pay-card', 'aria-labelledby': 'pay-heading' },
      h('div', { class: 'pay-head' },
        h('div', {},
          h('p', { class: 'eyebrow' }, 'Step 2 of 2'),
          h('h2', { id: 'pay-heading' }, 'Payment simulator')
        ),
        h('span', { class: 'sim-chip' }, iconNode('spark', 14), 'No real money')
      ),
      h('p', { class: 'pay-lede' }, 'Choose a result to simulate how checkout responds. The server records the charge or failure; nothing is sent to a real provider.'),
      h('fieldset', { class: 'outcome-set' },
        h('legend', {}, 'Simulate a result'),
        h('div', { class: 'outcome-options' },
          options.map(option => h('label', { class: 'outcome-option' },
            h('input', {
              type: 'radio', name: 'pay-outcome', value: option.value,
              checked: (outcome || 'success') === option.value,
              onChange: () => call(onOutcome, option.value)
            }),
            h('span', { class: 'outcome-radio', 'aria-hidden': 'true' }),
            h('span', { class: 'outcome-copy' },
              h('strong', {}, option.title),
              h('small', {}, option.desc)
            )
          ))
        )
      ),
      h('button', {
        class: 'btn btn-primary btn-lg btn-block pay-button', type: 'button', disabled: busy,
        'aria-busy': busy ? 'true' : undefined,
        onClick: event => {
          const card = event.currentTarget.closest('.pay-card')
          const chosen = card?.querySelector('input[name="pay-outcome"]:checked')?.value ?? outcome ?? 'success'
          if (!busy) call(onPay, chosen)
        }
      }, busy ? 'Processing…' : `Pay ${formatRupiah(price)}`),
      h('p', { class: 'pay-note' }, 'Verified payment confirms only if it reaches the server strictly before the hold expires. A later verified charge is refunded in full once and never takes someone else’s slot.')
    )
  } else if (pending) {
    panel = h('section', { class: 'state-card pending-state', 'aria-labelledby': 'pending-title' },
      iconNode('clock', 30, 'state-icon'),
      h('h2', { id: 'pending-title' }, 'Waiting for the simulator'),
      h('p', {}, 'A pending result keeps your hold active. Check the status after the simulator settles. The original expiry still applies, and a verified payment after expiry is refunded in full once.'),
      h('div', { class: 'state-actions' },
        h('button', {
          class: 'btn btn-primary btn-lg', type: 'button', disabled: busy,
          onClick: () => call(onCheckStatus)
        }, busy ? 'Checking…' : 'Check payment status'),
        h('button', { class: 'btn btn-secondary btn-lg', type: 'button', onClick: () => call(onBookings) }, 'View my bookings')
      )
    )
  } else if (confirmed) {
    panel = h('section', { class: 'confirm-card', 'aria-labelledby': 'confirmed-title' },
      h('div', { class: 'confirm-seal', 'aria-hidden': 'true' }, raw(icon('check', 30), '', true)),
      h('p', { class: 'eyebrow' }, 'Paid · ' + formatRupiah(price)),
      h('h2', { id: 'confirmed-title' }, 'Booking confirmed'),
      h('p', { class: 'confirm-lede' }, 'Your session on Court 1 is locked in. The court is kept for you until the session ends.'),
      h('dl', { class: 'receipt' },
        ReceiptRow('Reference', h('code', { class: 'booking-ref', title: booking.id }, booking.id.slice(0, 8).toUpperCase())),
        ReceiptRow('Court', `${slot.venue} · ${slot.court}`),
        ReceiptRow('Date', formatShortDate(slot.date)),
        ReceiptRow('Time', `${slot.time} – ${endTime(slot.time)} WIB`),
        ReceiptRow('Paid', formatRupiah(price) + ' (simulated)')
      ),
      RefundCallout(refunds, price),
      h('div', { class: 'state-actions' },
        h('button', { class: 'btn btn-primary btn-lg', type: 'button', onClick: () => call(onBookings) }, 'View my bookings'),
        h('button', { class: 'btn btn-secondary btn-lg', type: 'button', onClick: () => call(onSchedule) }, 'Book another slot')
      )
    )
  } else if (expired) {
    panel = h('section', { class: 'state-card expired-state', 'aria-labelledby': 'expired-title' },
      iconNode('clock', 30, 'state-icon'),
      h('h2', { id: 'expired-title' }, 'This hold has expired'),
      h('p', {}, booking.payment === 'pending'
        ? 'A pending payment has not been confirmed. If the simulator verifies it later, it will be refunded in full once and this slot stays available to other players.'
        : 'The slot is back on the schedule. Start a new hold to book this or another session.'),
      RefundCallout(refunds, price),
      h('div', { class: 'state-actions' },
        h('button', { class: 'btn btn-primary btn-lg', type: 'button', onClick: () => call(onSchedule) }, 'Choose another time'),
        h('button', { class: 'btn btn-secondary btn-lg', type: 'button', onClick: () => call(onBookings) }, 'View my bookings'),
        booking.payment === 'pending' && h('button', {
          class: 'btn btn-text btn-lg', type: 'button', onClick: () => call(onCheckStatus)
        }, 'Check payment status')
      )
    )
  } else if (failed) {
    panel = h('section', { class: 'state-card failed-state', 'aria-labelledby': 'failed-title' },
      iconNode('alert', 30, 'state-icon'),
      h('h2', { id: 'failed-title' }, 'Payment failed'),
      h('p', {}, 'The simulator declined the charge and the hold was released immediately. No charge was recorded for the failed attempt.'),
      RefundCallout(refunds, price),
      h('div', { class: 'state-actions' },
        h('button', { class: 'btn btn-primary btn-lg', type: 'button', onClick: () => call(onSchedule) }, 'Choose another time'),
        h('button', { class: 'btn btn-secondary btn-lg', type: 'button', onClick: () => call(onBookings) }, 'View my bookings')
      )
    )
  } else {
    panel = h('section', { class: 'state-card', role: 'status' },
      iconNode('info', 30, 'state-icon'),
      h('h2', {}, 'Refreshing this booking'),
      h('p', {}, 'Checking the latest status with the server.'),
      h('div', { class: 'state-actions' },
        h('button', { class: 'btn btn-primary btn-lg', type: 'button', onClick: () => call(onCheckStatus) }, 'Refresh status')
      )
    )
  }

  return h('div', { class: 'screen' },
    headerFor(props, 'checkout'),
    h('main', { id: 'main', class: 'page checkout-page', tabindex: '-1' },
      h('div', { class: 'container' },
        h('div', { class: 'page-head checkout-head' },
          h('div', { class: 'page-head-copy' },
            h('nav', { class: 'breadcrumb', 'aria-label': 'Breadcrumb' },
              h('button', { class: 'breadcrumb-link', type: 'button', onClick: () => call(onHome) }, 'Home'),
              raw(icon('chevron-right', 13), 'breadcrumb-sep', true),
              h('button', { class: 'breadcrumb-link', type: 'button', onClick: () => call(onSchedule) }, 'Schedule'),
              raw(icon('chevron-right', 13), 'breadcrumb-sep', true),
              h('span', { 'aria-current': 'page' }, 'Checkout')
            ),
            h('p', { class: 'eyebrow' }, eyebrow),
            h('h1', {}, title),
            h('p', { class: 'page-lede' }, lede)
          ),
          h('div', { class: 'checkout-status-badge' },
            h('span', { class: 'checkout-status-label' }, 'Booking status'),
            h('span', { class: `status-pill status-${state.tone} status-pill-lg` }, state.label)
          )
        ),
        Alert({ message, kind: messageKind }),
        h('div', { class: 'checkout-grid' },
          h('div', { class: 'checkout-main' },
            countdown,
            panel
          ),
          CheckoutSummary({ booking, slot, price })
        )
      )
    ),
    Footer()
  )
}

function BookingCard({ booking, slot, onOpen }) {
  const state = bookingState(booking)
  const dateText = slot ? `${formatShortDate(slot.date)} · ${slot.court}` : `Session ${booking.slotId}`
  const price = slot ? formatRupiah(slot.price) : 'Price on detail'
  return h('button', {
    class: 'booking-card', type: 'button', dataset: { bookingId: booking.id },
    onClick: () => call(onOpen, booking.id),
    'aria-label': `${slot ? slot.time + ' WIB, ' + formatShortDate(slot.date) : 'Booking ' + booking.slotId}, ${state.label}, reference ${booking.id.slice(0, 8).toUpperCase()}`
  },
    h('span', { class: 'booking-time' }, slot ? slot.time : '--:--', h('small', {}, 'WIB')),
    h('span', { class: 'booking-info' },
      h('span', { class: 'booking-date' }, dateText),
      h('span', { class: 'booking-meta' }, `Ref ${booking.id.slice(0, 8).toUpperCase()} · ${price}`),
      booking.refunds > 0 && h('span', { class: 'booking-refund' }, `${booking.refunds} full ${booking.refunds === 1 ? 'refund' : 'refunds'} issued`)
    ),
    h('span', { class: 'booking-side' },
      h('span', { class: `status-pill status-${state.tone}` }, state.label),
      raw(icon('chevron-right', 20), 'booking-chevron', true)
    )
  )
}

export function Bookings(props) {
  const {
    bookings = [], slots = [], loading = false, error = false, actor = null, message = null,
    messageKind = 'info', onOpen, onSchedule, onRetry, onHome, onStaff, onSignIn, onSignOut
  } = props
  const member = isMember(actor)

  let content
  if (!member) {
    content = h('div', { class: 'state-card', role: 'status' },
      iconNode('lock', 30, 'state-icon'),
      h('h2', {}, actor === 'staff' ? 'Staff accounts don’t have member bookings.' : 'Sign in to see your bookings.'),
      h('p', {}, actor === 'staff'
        ? 'Use the staff console to close or reopen free slots. Member bookings stay private.'
        : 'Your holds, confirmed sessions and simulated refunds appear here after you sign in.'),
      actor === 'staff'
        ? h('button', { class: 'btn btn-primary btn-lg', type: 'button', onClick: () => call(onStaff) }, 'Go to staff console')
        : h('button', { class: 'btn btn-primary btn-lg', type: 'button', onClick: () => call(onSignIn) }, 'Sign in')
    )
  } else if (loading && !bookings.length) {
    content = SkeletonCards({ count: 3, label: 'Loading your bookings' })
  } else if (error && !bookings.length) {
    content = LoadError({
      onRetry,
      title: 'We couldn’t load your bookings.',
      text: 'Check your connection and try again. Nothing was changed.'
    })
  } else if (!bookings.length) {
    content = h('div', { class: 'state-card empty-state', role: 'status' },
      raw(icon('ticket', 34), 'state-icon', true),
      h('h2', {}, 'No bookings yet.'),
      h('p', {}, 'When you hold a slot, it will show up here with its deadline, payment state and any simulated refunds.'),
      h('button', { class: 'btn btn-primary btn-lg', type: 'button', onClick: () => call(onSchedule) }, 'Find a slot')
    )
  } else {
    content = h('div', { class: 'booking-list' },
      bookings.map(booking => BookingCard({
        booking,
        slot: slots.find(slot => slot.id === booking.slotId) ?? null,
        onOpen
      }))
    )
  }

  return h('div', { class: 'screen' },
    headerFor(props, 'bookings'),
    h('main', { id: 'main', class: 'page bookings-page', tabindex: '-1' },
      h('div', { class: 'container' },
        h('div', { class: 'page-head' },
          h('div', { class: 'page-head-copy' },
            h('nav', { class: 'breadcrumb', 'aria-label': 'Breadcrumb' },
              h('button', { class: 'breadcrumb-link', type: 'button', onClick: () => call(onHome) }, 'Home'),
              raw(icon('chevron-right', 13), 'breadcrumb-sep', true),
              h('span', { 'aria-current': 'page' }, 'My bookings')
            ),
            h('p', { class: 'eyebrow' }, member ? `Member ${actor} · Rally Jakarta` : 'Rally Jakarta'),
            h('h1', {}, 'My bookings.'),
            h('p', { class: 'page-lede' }, 'Every hold and confirmed session tied to your account, newest first. Only you can see this list.')
          ),
          h('div', { class: 'date-badge privacy-badge' },
            iconNode('shield', 22, 'privacy-badge-icon'),
            h('div', {},
              h('strong', {}, 'Private to you'),
              h('span', {}, 'Signed-in member access only')
            )
          )
        ),
        Alert({ message, kind: messageKind }),
        content,
        h('p', { class: 'page-footnote' }, 'Holds last five minutes, capped at the session start. A late verified payment is refunded once and never moves another booking.')
      )
    ),
    Footer()
  )
}

export function StaffConsole(props) {
  const {
    slots = [], loading = false, error = false, busyId = null, message = null, messageKind = 'info',
    actor = null, onToggle, onRetry, onHome, onSchedule, onSignIn, onSignOut
  } = props
  const dateValue = slots[0]?.date
  const allowed = actor === 'staff'

  let content
  if (!allowed) {
    content = h('div', { class: 'state-card', role: 'status' },
      iconNode('lock', 30, 'state-icon'),
      h('h2', {}, 'Staff access required.'),
      h('p', {}, 'Sign in with the venue staff demo account to close or reopen free slots.'),
      h('button', { class: 'btn btn-primary btn-lg', type: 'button', onClick: () => call(onSignIn) }, 'Sign in as venue staff')
    )
  } else if (loading && !slots.length) {
    content = SkeletonCards({ count: 2, label: 'Loading slot controls' })
  } else if (error && !slots.length) {
    content = LoadError({
      onRetry,
      title: 'We couldn’t load the slot controls.',
      text: 'Check your connection and try again. No availability was changed.'
    })
  } else {
    content = h('div', { class: 'staff-list' },
      slots.map(slot => {
        const state = staffSlotState(slot)
        const saving = busyId === slot.id
        let action
        if (slot.closed) {
          action = h('button', {
            class: 'btn btn-secondary btn-sm staff-action', type: 'button', disabled: saving || !allowed,
            onClick: () => call(onToggle, { slotId: slot.id, closed: false })
          }, saving ? 'Saving…' : 'Reopen slot')
        } else if (slot.available) {
          action = h('button', {
            class: 'btn btn-primary btn-sm staff-action', type: 'button', disabled: saving || !allowed,
            onClick: () => call(onToggle, { slotId: slot.id, closed: true })
          }, saving ? 'Saving…' : 'Close slot')
        } else {
          action = h('button', {
            class: 'btn btn-disabled btn-sm staff-action', type: 'button', disabled: true
          }, 'No action')
        }
        return h('article', {
          class: `staff-slot${slot.closed ? ' is-closed' : ''}${!slot.available && !slot.closed ? ' is-busy-slot' : ''}`,
          dataset: { slotId: slot.id }
        },
          h('span', { class: 'slot-time' }, slot.time, h('small', {}, 'WIB')),
          h('span', { class: 'slot-info' },
            h('span', { class: 'slot-meta' }, `${slot.court} · 60 min · Session ${slot.id}`),
            h('span', { class: 'slot-price-row' },
              h('strong', { class: 'slot-price' }, formatRupiah(slot.price)),
              h('span', { class: `status-pill status-${state.tone}` }, state.label)
            ),
            state.note && h('span', { class: 'slot-note' }, state.note)
          ),
          h('span', { class: 'staff-slot-action' }, action)
        )
      })
    )
  }

  return h('div', { class: 'screen' },
    headerFor(props, 'staff'),
    h('main', { id: 'main', class: 'page staff-page', tabindex: '-1' },
      h('div', { class: 'container' },
        h('div', { class: 'page-head' },
          h('div', { class: 'page-head-copy' },
            h('nav', { class: 'breadcrumb', 'aria-label': 'Breadcrumb' },
              h('button', { class: 'breadcrumb-link', type: 'button', onClick: () => call(onHome) }, 'Home'),
              raw(icon('chevron-right', 13), 'breadcrumb-sep', true),
              h('span', { 'aria-current': 'page' }, 'Staff console')
            ),
            h('p', { class: 'eyebrow' }, 'Staff console · Rally Jakarta'),
            h('h1', {}, 'Slot controls.'),
            h('p', { class: 'page-lede' }, 'Close a free session to take it off sale, or reopen a session you closed. Bookings already held or confirmed are never moved.')
          ),
          h('div', { class: 'date-badge' },
            h('span', { class: 'date-badge-label' }, 'Playing day'),
            h('strong', {}, dateValue ? formatShortDate(dateValue) : (loading ? 'Loading…' : 'Tomorrow')),
            h('span', { class: 'date-badge-zone' }, iconNode('map-pin', 14), 'Jakarta · WIB')
          )
        ),
        Alert({ message, kind: messageKind }),
        h('div', { class: 'staff-grid' },
          h('section', { class: 'staff-list-card', 'aria-labelledby': 'staff-list-heading', 'aria-busy': loading ? 'true' : 'false' },
            h('div', { class: 'list-head' },
              h('div', {},
                h('p', { class: 'eyebrow' }, 'Court 1'),
                h('h2', { id: 'staff-list-heading' }, 'Tomorrow’s availability')
              ),
              h('span', { class: 'list-count' }, loading ? 'Loading' : `${slots.length} sessions`)
            ),
            content
          ),
          h('aside', { class: 'staff-info-card' },
            iconNode('shield', 26, 'staff-info-icon'),
            h('h2', {}, 'How staff controls work'),
            h('ol', { class: 'mini-steps' },
              h('li', {}, 'Closing removes a free session from sale immediately.'),
              h('li', {}, 'Reopening makes a staff-closed session bookable again.'),
              h('li', {}, 'Held, booked or started sessions cannot be closed. The list refreshes and explains the refusal.')
            ),
            h('p', { class: 'staff-privacy' }, iconNode('lock', 15), 'Member names, payments and references are never shown here.')
          )
        )
      )
    ),
    Footer()
  )
}

export function SignInDialog({ busy = false, error = null, onChoose, onClose }) {
  const accounts = [
    { actor: 'A', name: 'Member A', tag: 'Customer', desc: 'Hold a slot, pay in the simulator and view my bookings.' },
    { actor: 'B', name: 'Member B', tag: 'Customer', desc: 'A second member for testing conflicts and privacy.' },
    { actor: 'staff', name: 'Venue staff', tag: 'Operator', desc: 'Close or reopen free slots. Cannot hold or pay.' }
  ]
  return h('dialog', { class: 'signin-dialog', 'aria-labelledby': 'signin-title' },
    h('div', { class: 'dialog-panel' },
      h('button', {
        class: 'icon-btn dialog-close', type: 'button', 'aria-label': 'Close sign in',
        onClick: () => call(onClose)
      }, iconNode('close', 20)),
      h('div', { class: 'dialog-brand' },
        raw(brandMark, 'dialog-mark', true),
        h('span', { class: 'eyebrow' }, 'Welcome to Rally')
      ),
      h('h2', { id: 'signin-title' }, 'Sign in to play.'),
      h('p', { class: 'dialog-lede' }, 'Choose a demo account. No password, email or real identity is used in this release.'),
      h('div', { class: 'account-list' },
        accounts.map(account => h('button', {
          class: 'account-option', type: 'button', dataset: { actor: account.actor }, disabled: busy,
          onClick: () => { if (!busy) call(onChoose, account.actor) }
        },
          h('span', { class: 'avatar avatar-lg', 'aria-hidden': 'true' }, account.actor === 'staff' ? 'S' : account.actor),
          h('span', { class: 'account-copy' },
            h('span', { class: 'account-option-name' },
              account.name,
              h('span', { class: 'account-tag' }, account.tag)
            ),
            h('span', { class: 'account-desc' }, account.desc)
          ),
          raw(icon('chevron-right', 18), 'account-arrow', true)
        ))
      ),
      h('p', { class: 'form-error', role: 'alert', hidden: !error }, error || ''),
      h('p', { class: 'dialog-note' }, iconNode('lock', 14), 'Synthetic accounts for a local booking demo. Signing out clears private views.')
    )
  )
}

export function NotFound(props) {
  return h('div', { class: 'screen' },
    Header({
      actor: props.actor ?? null,
      route: 'notfound',
      onHome: props.onHome,
      onSchedule: props.onSchedule,
      onBookings: props.onBookings,
      onStaff: props.onStaff,
      onSignIn: props.onSignIn,
      onSignOut: props.onSignOut
    }),
    h('main', { id: 'main', class: 'page', tabindex: '-1' },
      h('div', { class: 'container narrow-container' },
        h('div', { class: 'state-card', role: 'status' },
          iconNode('ticket', 30, 'state-icon'),
          h('h1', {}, 'Page not found.'),
          h('p', {}, 'The page you opened doesn’t exist or has moved.'),
          h('button', { class: 'btn btn-primary btn-lg', type: 'button', onClick: () => call(props.onSchedule) }, 'Go to schedule')
        )
      )
    ),
    Footer()
  )
}
