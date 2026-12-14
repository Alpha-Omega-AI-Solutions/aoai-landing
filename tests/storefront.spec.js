import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { mkdir, writeFile } from 'node:fs/promises'

const previewBuild = process.env.AOAI_TEST_PREVIEW === '1'
const evidence = process.env.AOAI_EVIDENCE_DIR || 'docs/phase-0/evidence'

test.beforeEach(async ({ page }) => {
  // These checks never deliver data to an external service.
  await page.route('**/*', route => {
    if (!['GET', 'HEAD'].includes(route.request().method())) return route.abort()
    return route.continue()
  })
})

for (const width of [320, 390, 768, 1440]) {
  for (const [name, path] of [['home', '/'], ['catalog', '/catalog.html']]) {
    test(`${name} at ${width}px has accessible content and fits the viewport`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 })
      await page.goto(path)
      await expect(page.locator('h1')).toBeVisible()
      await page.evaluate(() => document.fonts.ready)
      await expect(page.getByText(/grand launch|pre-launch/i)).toHaveCount(0)
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
      const overflow = await page.locator('a, input:not([aria-hidden]), select, textarea, button').evaluateAll(elements =>
        elements.filter(element => {
          const box = element.getBoundingClientRect()
          return box.width > 0 && (box.right > innerWidth + 1 || box.left < -1)
        }).map(element => element.outerHTML.slice(0, 200)))
      expect(overflow).toEqual([])
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
      await mkdir(evidence, { recursive: true })
      await writeFile(`${evidence}/accessibility-${name}-${width}.json`, JSON.stringify({
        capturedAt: new Date().toISOString(), violations: results.violations, incomplete: results.incomplete,
      }, null, 2))
      if ([390, 1440].includes(width)) {
        await page.screenshot({ path: `${evidence}/after-${name}-${width}.png`, fullPage: true })
        await page.screenshot({ path: `${evidence}/after-${name}-viewport-${width}.png` })
      }
      expect(results.violations).toEqual([])
    })
  }
}

test('catalog contact links stay on the same origin and print remains available', async ({ page }) => {
  await page.goto('/catalog.html')
  const links = await page.locator('a[href*="#contact"]').evaluateAll(elements => elements.map(element => element.origin))
  expect(links.length).toBeGreaterThan(10)
  expect(new Set(links)).toEqual(new Set(['http://127.0.0.1:5173']))
  await page.evaluate(() => { window.print = () => { window.printRequested = true } })
  await page.getByRole('button', { name: /Export PDF/ }).click()
  expect(await page.evaluate(() => window.printRequested)).toBe(true)
  await page.emulateMedia({ media: 'print' })
  await expect(page.locator('#catalog-nav')).toBeHidden()
  await expect(page.locator('#p3')).toBeVisible()
})

test('a catalog service selection reaches the consultation form', async ({ page }) => {
  await page.goto('/catalog.html')
  await page.locator('a[href="/?service=local-seo#contact"]').click()
  await expect(page.getByLabel('Service Interest')).toHaveValue('local-seo')
  await page.goto('/?service=unrecognized')
  await expect(page.getByLabel('Service Interest')).toHaveValue('')
})

test('a pending review blocks duplicate submissions and a network error permits retry', async ({ page }) => {
  test.skip(previewBuild, 'Uses intercepted API responses')
  let releaseRequest
  let submissions = 0
  const pendingRequest = new Promise(resolve => { releaseRequest = resolve })
  await page.route('**/api/public-review', async route => {
    submissions++
    await pendingRequest
    await route.abort('failed')
  })
  await page.goto('/')
  const form = page.getByRole('form', { name: 'Submit a review' })
  await form.getByLabel('Full Name *').fill('[TEST] Reviewer')
  await form.getByLabel('Your Review *').fill('[TEST] Duplicate request check')
  await form.getByRole('button', { name: /Submit Review/ }).click()
  await expect(form.getByRole('button')).toBeDisabled()
  await form.evaluate(element => element.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })))
  await expect.poll(() => submissions).toBe(1)
  releaseRequest()
  await expect(form.getByRole('alert')).toContainText('Connection interrupted')
  await expect(form.getByRole('button')).toBeEnabled()
  expect(submissions).toBe(1)
})

test('preview build pauses submissions and exposes noindex', async ({ page }) => {
  test.skip(!previewBuild, 'Runs against the preview build')
  let submissions = 0
  page.on('request', request => { if (request.method() === 'POST') submissions++ })
  await page.goto('/')
  await expect(page.getByRole('button', { name: 'Preview · Submissions paused' })).toHaveCount(2)
  for (const button of await page.locator('button[type="submit"]').all()) await expect(button).toBeDisabled()
  await page.locator('form').evaluateAll(forms => forms.forEach(form => form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }))))
  expect(submissions).toBe(0)
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow')
  await page.goto('/catalog.html')
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow')
})

test('review errors preserve text, accept retry, and announce moderation', async ({ page }) => {
  test.skip(previewBuild, 'Form behavior uses intercepted API responses on the development build')
  let submissions = 0
  await page.route('**/api/public-review', async route => {
    submissions++
    expect(route.request().postDataJSON().review).toContain('[TEST]')
    await route.fulfill({ status: submissions === 1 ? 502 : 200, json: { success: submissions > 1 } })
  })
  await page.goto('/')
  const form = page.getByRole('form', { name: 'Submit a review' })
  await form.getByLabel('Full Name *').fill('[TEST] Preview Reviewer')
  await form.getByLabel('Your Review *').fill('[TEST] Local browser verification only.')
  await form.getByRole('radio', { name: '5 stars' }).focus()
  await page.keyboard.press('ArrowLeft')
  await expect(form.getByRole('radio', { name: '4 stars' })).toBeChecked()
  await form.getByRole('button', { name: /Submit Review/ }).click()
  await expect(form.getByRole('alert')).toBeFocused()
  await expect(form.getByLabel('Your Review *')).toHaveValue('[TEST] Local browser verification only.')
  await form.getByRole('button', { name: /Submit Review/ }).click()
  await expect(page.getByRole('status')).toContainText('received for moderation')
  expect(submissions).toBe(2)
})

test('contact rejects invalid responses, retains input, and confirms only successful saves', async ({ page }) => {
  test.skip(previewBuild, 'Uses intercepted API responses')
  let submissions = 0
  await page.route('**/api/public-inquiry', async route => {
    submissions++
    if (submissions === 1) return route.fulfill({ status: 200, contentType: 'text/html', body: '<h1>Unexpected response</h1>' })
    await route.fulfill({ status: 200, json: { success: true, id: 'local-test' } })
  })
  await page.goto('/')
  const form = page.getByRole('form', { name: 'Consultation request' })
  await form.getByLabel('Full Name *').fill('[TEST] Preview Contact')
  await form.getByLabel('Business Name *').fill('[TEST] AOAI')
  await form.getByLabel('Email *').fill('preview@example.test')
  await form.getByRole('button', { name: /Request Consultation/ }).click()
  await expect(form.getByRole('alert')).toBeFocused()
  await expect(form.getByLabel('Email *')).toHaveValue('preview@example.test')
  await form.getByRole('button', { name: /Request Consultation/ }).click()
  await expect(page.getByRole('status')).toContainText('Your request has been saved')
  expect(submissions).toBe(2)
})
