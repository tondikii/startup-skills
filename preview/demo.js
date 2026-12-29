import { Home, Schedule, SignInDialog } from '/ui/screens.js'

const app = document.querySelector('#app')
const scenarioSelect = document.querySelector('#scenario')
const resetButton = document.querySelector('#reset')
const DATE = '2026-12-30'
let screen = 'home'
let actor = null
let scenario = 'Normal'
let selectedId = null
let heldId = null
let unavailableId = null
let message = null
let messageKind = 'info'
let dialog = null

function fixtureSlots() {
  if (scenario === 'Loading' || scenario === 'Offline') return []
  return [['S1', '10:00'], ['S2', '11:00']].map(([id, time]) => ({
    id,
    venue: 'Rally Jakarta',
    court: 'Court 1',
    date: DATE,
    time,
    price: 150000,
    closed: false,
    available: scenario !== 'Sold out' && id !== unavailableId && id !== heldId
  }))
}

function closeDialog() {
  if (!dialog) return
  const node = dialog
  dialog = null
  if (node.open) node.close()
  node.remove()
}

function openSignIn() {
  if (dialog) return
  dialog = SignInDialog({
    busy: false,
    error: null,
    onClose: closeDialog,
    onChoose(chosen) {
      closeDialog()
      actor = chosen
      if (scenario === 'Loading' || scenario === 'Offline') return render()
      render(screen === 'schedule' ? '.schedule-confirm' : 'h1')
    }
  })
  const node = dialog
  node.addEventListener('close', () => {
    if (dialog === node) closeDialog()
  })
  document.body.append(node)
  node.showModal()
}

function confirmSelected() {
  if (!selectedId) return
  if (actor === null) return openSignIn()
  if (actor === 'staff') return
  const slot = fixtureSlots().find(item => item.id === selectedId)
  if (!slot || !slot.available) return
  if (scenario === 'Conflict') {
    unavailableId = selectedId
    selectedId = null
    message = 'That time was just taken. We cleared your selection and refreshed the schedule, so choose another session.'
    messageKind = 'error'
    return render('.alert')
  }
  heldId = selectedId
  selectedId = null
  message = `Preview hold placed for ${slot.time} WIB · ${slot.id}. The other session stays available.`
  messageKind = 'success'
  render('.alert')
}

function props() {
  const slots = fixtureSlots()
  const loading = scenario === 'Loading'
  const error = scenario === 'Offline' ? 'We could not load the schedule. This is the preview offline state.' : false
  const base = {
    slots,
    loading,
    error,
    actor,
    selectedId,
    message,
    messageKind,
    onHome() {
      screen = 'home'
      render('h1')
    },
    onSchedule() {
      screen = 'schedule'
      render('h1')
    },
    onChoose(id) {
      selectedId = id
      screen = 'schedule'
      message = null
      render('[data-slot-id="' + id + '"]')
    },
    onSignIn: openSignIn,
    onSignOut() {
      closeDialog()
      actor = null
      selectedId = null
      message = null
      render('h1')
    },
    onRetry() {
      scenario = 'Normal'
      scenarioSelect.value = 'Normal'
      unavailableId = null
      selectedId = null
      heldId = null
      message = null
      render('h1')
    }
  }
  if (screen === 'schedule') {
    return {
      ...base,
      busy: false,
      onConfirm: confirmSelected,
      onDismissMessage() {
        message = null
        render()
      }
    }
  }
  return base
}

function render(focusSelector) {
  const view = screen === 'schedule' ? Schedule : Home
  app.replaceChildren(view(props()))
  if (focusSelector) {
    const target = app.querySelector(focusSelector)
    if (target) {
      if (target.tagName !== 'BUTTON' && target.tagName !== 'SELECT') target.tabIndex = -1
      target.focus({ preventScroll: true })
    }
  }
}

function resetPreview() {
  closeDialog()
  screen = 'home'
  actor = null
  scenario = 'Normal'
  scenarioSelect.value = 'Normal'
  selectedId = null
  heldId = null
  unavailableId = null
  message = null
  messageKind = 'info'
  render()
  window.scrollTo(0, 0)
}

scenarioSelect.addEventListener('change', () => {
  closeDialog()
  scenario = scenarioSelect.value
  selectedId = null
  heldId = null
  unavailableId = null
  message = null
  if (scenario === 'Conflict') message = 'Preview conflict mode: the next confirmed request will be refused so you can inspect recovery.'
  if (scenario === 'Conflict') messageKind = 'info'
  render()
})

resetButton.addEventListener('click', resetPreview)
resetPreview()
