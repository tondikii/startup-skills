import assert from 'node:assert/strict'
import { mkdirSync } from 'node:fs'
import { createRequire } from 'node:module'
import { createApp } from '../foundation.mjs'

const require = createRequire(import.meta.url)
const { chromium } = require('playwright')
const out = new URL('../artifacts/preview/', import.meta.url)
mkdirSync(out, { recursive: true })

const { server, db } = await createApp({ preview: true })
const browser = await chromium.launch({ channel: 'chrome' })
try {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  const base = 'http://127.0.0.1:' + server.address().port
  const url = base + '/preview/index.html'
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true })
  page.setDefaultTimeout(5000)
  page.on('pageerror', error => { throw error })

  const capture = async name => {
    const overflow = await page.evaluate(() => ({
      width: innerWidth,
      body: document.body.scrollWidth,
      html: document.documentElement.scrollWidth
    }))
    assert.ok(overflow.body <= overflow.width, `${name}: body overflows ${overflow.body} > ${overflow.width}`)
    assert.ok(overflow.html <= overflow.width, `${name}: html overflows ${overflow.html} > ${overflow.width}`)
    await page.screenshot({ path: new URL(name + '.png', out).pathname.slice(1), fullPage: true })
  }

  const goSchedule = async () => {
    await page.getByRole('button', { name: "See tomorrow’s times" }).click()
    await page.locator('[data-slot-id="S1"]').waitFor()
  }

  for (const width of [390, 1280, 760, 761, 320]) {
    await page.setViewportSize({ width, height: width >= 1000 ? 900 : 844 })
    await page.goto(url)
    assert.match(await page.locator('h1').innerText(), /Make the court yours/i)
    assert.match(await page.locator('.hero-facts').innerText(), /Rp 150\.000/)
    await capture(`home-${width}`)
    await goSchedule()
    await page.locator('[data-slot-id="S2"]').click()
    assert.equal(await page.locator('[data-slot-id="S2"]').getAttribute('aria-pressed'), 'true')
    assert.equal(await page.locator('[data-slot-id="S1"]').getAttribute('aria-pressed'), 'false')
    assert.match(await page.locator('.review-card').innerText(), /11:00\s+WIB/)
    assert.match(await page.locator('.review-card').innerText(), /Rp 150\.000/)
    const confirmStyle = await page.locator('.schedule-confirm').evaluate(node => {
      const style = getComputedStyle(node)
      return { background: style.backgroundColor, color: style.color, height: node.getBoundingClientRect().height }
    })
    assert.ok(confirmStyle.height >= 44, 'confirm target is at least 44px tall')
    await capture(`schedule-${width}`)
    console.log(`width ${width}: home and schedule captured; confirm ${confirmStyle.background}`)
  }

  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto(url)
  await goSchedule()
  await page.locator('[data-slot-id="S2"]').click()
  await page.locator('.schedule-confirm').click()
  const dialog = page.locator('dialog.signin-dialog')
  await dialog.waitFor()
  await page.locator('[data-actor="A"]').click()
  assert.equal(await page.locator('dialog.signin-dialog').count(), 0)
  assert.match(await page.locator('.account-chip').innerText(), /Member A/)
  assert.equal(await page.locator('[data-slot-id="S2"]').getAttribute('aria-pressed'), 'true')
  await page.locator('.schedule-confirm').click()
  const heldAlert = page.locator('.alert')
  await heldAlert.waitFor()
  assert.match(await heldAlert.innerText(), /11:00 WIB · S2/)
  assert.match(await page.locator('[data-slot-id="S1"]').innerText(), /Available/)
  assert.match(await page.locator('[data-slot-id="S2"]').innerText(), /Unavailable/)
  assert.equal(await page.locator('[data-slot-id="S1"]').isEnabled(), true)
  assert.equal(await page.locator('[data-slot-id="S2"]').isDisabled(), true)
  assert.equal(await page.locator('.schedule-confirm').count(), 0)
  await capture('hold-390')
  console.log('S2 preview hold: notice names S2 and S1 stays available')

  await page.getByRole('button', { name: 'Reset preview' }).click()
  await goSchedule()
  await page.locator('[data-slot-id="S2"]').click()
  await page.locator('.schedule-confirm').click()
  await page.locator('[data-actor="B"]').click()
  await page.locator('#scenario').selectOption('Conflict')
  await page.locator('[data-slot-id="S2"]').click()
  await page.locator('.schedule-confirm').click()
  const conflictAlert = page.locator('.alert-error')
  await conflictAlert.waitFor()
  assert.match(await conflictAlert.innerText(), /just taken/i)
  assert.equal(await page.locator('.schedule-confirm').count(), 0)
  assert.equal(await page.locator('[data-slot-id="S2"]').isDisabled(), true)
  assert.equal(await page.locator('[data-slot-id="S1"]').isEnabled(), true)
  await capture('conflict-390')
  console.log('Conflict clears selection, disables S2 and keeps S1 available')

  await page.locator('#scenario').selectOption('Sold out')
  assert.equal(await page.locator('[data-slot-id]').count(), 0)
  assert.match(await page.locator('.empty-state').innerText(), /No sessions are open right now/i)
  await capture('sold-out-390')

  await page.locator('#scenario').selectOption('Loading')
  assert.match(await page.locator('.skeleton-list').getAttribute('aria-label'), /Loading schedule/)
  await capture('loading-390')

  await page.locator('#scenario').selectOption('Offline')
  assert.match(await page.locator('.error-state').innerText(), /couldn.t load/i)
  await page.getByRole('button', { name: 'Try again' }).click()
  await page.locator('[data-slot-id="S1"]').waitFor()
  assert.equal(await page.locator('#scenario').inputValue(), 'Normal')
  assert.match(await page.locator('.account-chip').innerText(), /Member B/)
  console.log('Sold out, loading and offline retry states work')

  const swapped = await browser.newPage({ viewport: { width: 390, height: 844 } })
  await swapped.route('**/preview/demo.js', async route => {
    const response = await route.fetch()
    const body = (await response.text())
      .replace('const slot = fixtureSlots().find(item => item.id === selectedId)', "const slot = fixtureSlots().find(item => item.id === 'S1')")
      .replace('heldId = selectedId', "heldId = 'S1'")
    assert.notEqual(body, await response.text(), 'negative control swap must change the disposable script')
    await route.fulfill({ response, body })
  })
  await swapped.goto(url)
  await swapped.getByRole('button', { name: "See tomorrow’s times" }).click()
  await swapped.locator('[data-slot-id="S2"]').click()
  await swapped.locator('.schedule-confirm').click()
  await swapped.locator('[data-actor="A"]').click()
  await swapped.locator('.schedule-confirm').click()
  const swappedAlert = await swapped.locator('.alert').innerText()
  assert.doesNotMatch(swappedAlert, /11:00 WIB · S2/)
  assert.match(swappedAlert, /10:00 WIB · S1/)
  await swapped.close()
  console.log('Negative control: swapped ID makes the S2 assertion fail as expected')
} finally {
  await browser.close()
  server.close()
  db.close()
}
