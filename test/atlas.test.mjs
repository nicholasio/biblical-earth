import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright'
import { places, byName, artFor } from '../src/atlas.js'
import { lessons, noteIndex } from '../src/guide.js'
import { routes, routeNotes } from '../src/paths.js'

const hasHandouts = existsSync('public/notes/0.pdf')

test('All place, teaching and source links resolve', () => {
  assert.equal(places.length, Object.keys(byName).length)
  for (const p of places) {
    assert.ok(p.description?.length > 30, p.name)
    assert.ok(lessons[p.lesson], p.name)
    assert.ok(existsSync(`public/art/${artFor(p)}.webp`))
    assert.ok(p.x > 32 && p.x < 38 && p.y > 27 && p.y < 35)
  }
  for (const [name, i, coords] of routes) {
    assert.ok(routeNotes[name] && lessons[i - 1], name)
    assert.equal(coords.length % 2, 0)
  }
  for (const [i, lesson] of lessons.entries()) {
    if (hasHandouts) {
      assert.ok(existsSync(`public/notes/${noteIndex(i)}.pdf`))
      for (const n of lesson.sheets) assert.ok(existsSync(`public/sheets/${n}.pdf`))
    }
    for (const [name] of lesson.stops) assert.ok(byName[name], name)
    assert.ok(lesson.quiz[1][lesson.quiz[2]])
  }
})

const url = pathToFileURL('portable/Biblical Earth.html').href
async function browserPage(t, viewport, options = {}) {
  const browser = await chromium.launch({ args: ['--no-sandbox'] })
  const page = await browser.newPage({ viewport, reducedMotion: 'reduce', offline: true, ...options })
  const errors = []
  t.after(async () => {
    await browser.close()
    assert.deepEqual(errors, [])
  })
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('requestfailed', (r) => errors.push(r.url().slice(0, 60)))
  page.setDefaultTimeout(4500)
  await page.goto(url)
  await page.waitForSelector('#panel.place')
  return page
}

test('Offline atlas: search, saved places, layers, all 45 stops and review questions', async (t) => {
  const p = await browserPage(t, { width: 1440, height: 900 })
  const click = (cmd, i) => p.click(`[data-do="${cmd}"]${i == null ? '' : `[data-id="${i}"]`}`)
  assert.equal(await p.textContent('h1'), 'Jerusalem')
  await p.mouse.move(705, 535)
  await p.waitForSelector('#tooltip strong')
  assert.equal(await p.textContent('#tooltip strong'), 'Joppa')
  await p.mouse.click(705, 535)
  assert.equal(await p.textContent('h1'), 'Joppa')
  await click('save')
  await p.reload()
  await click('saved')
  assert.equal(await p.textContent('#panel .row b'), 'Joppa')
  await p.keyboard.press('/')
  await p.fill('input', 'Gihon')
  await p.keyboard.press('Enter')
  assert.equal(await p.textContent('h1'), 'Gihon Spring')
  await click('layers')
  await click('toggle', 'mountains')
  assert.equal(await p.getAttribute('#popup [data-id=mountains]', 'aria-checked'), 'false')
  await click('library')
  assert.equal(
    await p.locator('dialog a[href^="blob:"]').evaluateAll((links) => new Set(links.map((a) => a.href)).size),
    hasHandouts ? 24 : 0,
  )
  await p.keyboard.press('Escape')
  await click('study')
  for (const [i, l] of lessons.entries()) {
    await p.click(`#panel [data-do=lesson][data-id="${i}"]`)
    for (const [name] of l.stops) {
      assert.equal(await p.textContent('.location'), name)
      await click('next')
    }
    await click('answer', (l.quiz[2] + 1) % 3)
    assert.ok(await p.isVisible('.bad'))
    await click('answer', l.quiz[2])
    assert.ok(await p.isVisible('.good'))
    await p.click('nav [data-do=study]')
  }
  assert.equal(await p.locator('.number.complete').count(), lessons.length)
})

test('Small screen navigation, map, resume and search', async (t) => {
  const p = await browserPage(t, { width: 390, height: 844 })
  await p.click('[data-do=search]')
  await p.fill('input', 'Capernaum')
  await p.click('#results .row')
  assert.equal(await p.textContent('h1'), 'Capernaum')
  await p.click('[data-do=study-place]')
  await p.click('[data-do=next]')
  await p.reload()
  await p.click('nav [data-do=study]')
  await p.click('[data-do=resume]')
  assert.equal(await p.textContent('.location'), 'Hippos')
  await p.click('[data-do=regions]')
  await p.click('[data-do=region][data-id="9"]')
  await p.click('#panel [data-do=lesson]')
  assert.equal(await p.textContent('.location'), 'Jerusalem')
  await p.click('[data-do=plus]')
  await p.click('[data-do=minus]')
  assert.ok(await p.evaluate(() => document.body.scrollWidth <= window.innerWidth))
})

test('Offline Jerusalem: zoom from a lesson, orbit, land, fly, visit a site and return', async (t) => {
  const page = await browserPage(t, { width: 1040, height: 716 })
  page.setDefaultTimeout(12000)
  await page.click('[data-do=study-place]')
  for (let i = 0; i < 3; i++) await page.click('[data-do=plus]')
  assert.equal(await page.isVisible('#city'), false)
  await page.click('[data-do=plus]')
  await page.waitForSelector('#city canvas')
  const label = page.locator('.city-labels [data-camera=site-0]')
  await label.waitFor()
  const before = await label.getAttribute('style')
  await page.mouse.move(380, 375)
  await page.mouse.down()
  await page.mouse.move(448, 385)
  await page.mouse.up()
  await page.waitForFunction(
    (start) => document.querySelector('.city-label').getAttribute('style') !== start,
    before,
  )
  await page.dblclick('#city canvas', { position: { x: 590, y: 404 } })
  assert.equal(await page.getAttribute('[data-camera=fly]', 'aria-pressed'), 'true')
  await page.keyboard.down('w')
  await page.waitForTimeout(280)
  await page.keyboard.up('w')
  await page.click('[data-camera=sights]')
  await page.click('.city-menu [data-camera=site-8]')
  assert.equal(await page.textContent('.city-info h3'), 'Pool of Siloam')
  assert.equal(await page.getAttribute('[data-camera=orbit]', 'aria-pressed'), 'true')
  await page.click('[data-camera=labels]')
  await page.waitForSelector('.city-label:visible', { state: 'hidden' })
  await page.keyboard.press('Escape')
  assert.equal(await page.isVisible('#city'), false)
  assert.equal(await page.textContent('#panel.stop .location'), 'Jerusalem')
  await page.click('[data-do=next]')
  assert.equal(await page.textContent('.location'), 'Ophel Excavations')
})

test('Touch controls and direct 3D shortcut work in the offline edition', async (t) => {
  const p = await browserPage(t, { width: 390, height: 844 }, { hasTouch: true })
  p.setDefaultTimeout(10000)
  await p.tap('[data-do=city]')
  await p.tap('[data-camera=fly]')
  await p.tap('[data-camera=move-w]')
  await p.tap('[data-camera=move-e]')
  assert.ok(await p.isVisible('.flight-pad'))
  await p.tap('.city-zoom [data-camera=reset]')
  await p.tap('[data-camera=back]')
  assert.equal(await p.isVisible('#city'), false)
  await p.tap('[data-do=city]')
  await p.waitForSelector('#city canvas')
})
