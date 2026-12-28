# Journey automation

## Playwright

Use a project server bound to loopback with an isolated database. Create separate contexts for identities. Use role and accessible name or durable test IDs for ambiguous rows. Scope locators to the intended card. Register response waits before clicking. Assert visible results and read persisted state independently. Example inside an authenticated test:

~~~js
const slot = page.getByRole('button', {name:'Court 2 at 11'})
await slot.click()
const reply = page.waitForResponse(r =>
  r.url().endsWith('/holds') && r.request().method() === 'POST')
await page.getByRole('button',{name:'Confirm'}).click()
expect((await reply).status()).toBe(201)
await expect(page.getByRole('status')).toContainText('Court 2')
await expect.poll(() => store.owner('S2')).toBe(member.id)
expect(await store.owner('S1')).toBeNull()
~~~

Swap IDs in a disposable adapter and confirm failure. Test reload and keyboard focus separately. Keep traces on failure, strip session data before sharing.

## Maestro

Boot a disposable simulator or emulator, verify device ID, space, app build, test backend reachability from the device and seed. Choose permission states explicitly including denial. Use platform accessibility identifiers. Example for an isolated test build with synthetic sign-in:

~~~yaml
appId: org.example.lab
---
- launchApp:
    clearState: true
- tapOn:
    id: "slot-S2"
- tapOn: "Confirm"
- extendedWaitUntil:
    visible: "Court 2 held"
    timeout: 10000
- stopApp
- launchApp
- assertVisible: "Court 2 held"
~~~

Run maestro test on the designated device. Check backend ownership, reset data and repeat. Test keyboard dismissal, interruption and return. Keep OS, permissions, app revision, screenshots and failure hierarchy. Never clear a personal installation.
