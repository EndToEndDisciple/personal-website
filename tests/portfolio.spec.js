import { readFileSync } from 'node:fs'
import { test as base, expect } from '@playwright/test'

const messages = Object.fromEntries(['en', 'de', 'bg'].map(locale => [
  locale,
  JSON.parse(readFileSync(new URL(`../src/locales/${locale}.json`, import.meta.url), 'utf8'))
]))

const test = base.extend({
  page: async ({ page, baseURL }, use) => {
    const errors = []
    const origin = new URL(baseURL).origin
    page.on('pageerror', error => errors.push(error.message))
    page.on('console', message => {
      if (message.text().includes('[Vue warn]')) errors.push(message.text())
    })
    page.on('response', response => {
      if (response.url().startsWith(`${origin}/`) && response.status() >= 400) {
        errors.push(`${response.status()} ${response.url()}`)
      }
    })
    await use(page)
    expect(errors).toEqual([])
  }
})

async function expectSectionAtTop(page, selector) {
  await expect.poll(() => page.evaluate(selector => {
    const sectionTop = document.querySelector(selector).getBoundingClientRect().top
    const headerBottom = document.querySelector('.v-app-bar').getBoundingClientRect().bottom
    return Math.abs(sectionTop - Math.max(0, headerBottom))
  }, selector)).toBeLessThan(10)
}

test('loads the portfolio, images and both icon sets', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('.spinner')).toBeVisible()
  await expect(page).toHaveURL(/#\/main$/)
  await expect(page.locator('#about')).toContainText(messages.en.about['about-me'])
  await expect(page.locator('#experience')).toContainText(messages.en.exp.done)
  await expect(page.locator('#projects')).toContainText(messages.en.proj.title)
  await expect(page.locator('#contact')).toContainText(messages.en.cont.title)
  await expect(page.locator('.v-timeline-item')).toHaveCount(6)

  const images = page.locator('.profile-picture-container .v-img, .v-timeline .v-img')
  await expect(images).toHaveCount(7)
  for (const image of await images.all()) {
    await image.scrollIntoViewIfNeeded()
    await expect.poll(() => image.locator('img.v-img__img').first()
      .evaluate(element => element.naturalWidth)).toBeGreaterThan(0)
  }

  const github = page.locator('.social-links .fa-github')
  await expect(github).toBeVisible()
  await expect(github).toHaveCSS('font-family', /Font Awesome.*Brands/)
  const globe = page.locator('.v-app-bar .mdi-web')
  expect(await globe.evaluate(element =>
    getComputedStyle(element, '::before').fontFamily)).toContain('Material Design Icons')
})

test('switches themes and all three languages without reloading', async ({ page }) => {
  await page.goto('/#/main')
  const application = page.locator('.v-application')
  const themeSwitch = page.locator('.v-switch input[type="checkbox"]')
  await expect(application).toHaveClass(/v-theme--light/)
  await themeSwitch.check()
  await expect(application).toHaveClass(/v-theme--dark/)
  await expect(application).toHaveCSS('background-color', 'rgb(66, 66, 66)')
  await expect(page.locator('.skill span').first()).toHaveCSS('color', 'rgb(255, 255, 255)')

  for (const [locale, index] of [['de', 1], ['bg', 2], ['en', 0]]) {
    await page.locator('.locale-changer .v-field').click()
    await page.getByRole('option').nth(index).click()
    await expect(page.locator('#about')).toContainText(messages[locale].about['about-me'])
    await expect(page.locator('#projects')).toContainText(messages[locale].proj.title)
    await expect(application).toHaveClass(/v-theme--dark/)
  }

  await themeSwitch.uncheck()
  await expect(application).toHaveClass(/v-theme--light/)
})

test('preserves production navigation backgrounds and responsive height', async ({ page }) => {
  await page.goto('/#/main')
  const header = page.locator('.v-app-bar')
  const themeSwitch = page.locator('.v-switch input[type="checkbox"]')

  for (const [dark, background] of [[false, 'rgb(245, 245, 245)'], [true, 'rgb(39, 39, 39)']]) {
    await themeSwitch.setChecked(dark)
    await expect(header).toHaveCSS('background-color', background)
    await page.locator('.locale-changer .v-field').click()
    const languageMenu = page.locator('.v-overlay--active .v-list')
    await expect(languageMenu).toHaveCSS('background-color', 'rgb(216, 216, 216)')
    await expect(languageMenu.locator('.v-list-item-title').first()).toHaveCSS('letter-spacing', 'normal')
    const field = await page.locator('.locale-changer .v-field').boundingBox()
    await expect.poll(async () => Math.abs((await languageMenu.boundingBox()).y - field.y)).toBeLessThan(1)
    await page.keyboard.press('Escape')
    await expect(languageMenu).toBeHidden()
  }

  for (const width of [768, 390]) {
    await page.setViewportSize({ width, height: 844 })
    await expect(header).toHaveCSS('height', '56px')
  }
  await page.locator('.v-app-bar-nav-icon').click()
  const drawer = page.locator('.v-navigation-drawer')
  await expect(drawer).toHaveClass(/v-navigation-drawer--active/)
  await expect(drawer).toHaveCSS('background-color', 'rgb(54, 54, 54)')
  await expect(drawer).toHaveCSS('top', '0px')
  await expect(drawer).toHaveCSS('height', '844px')
  await expect(drawer.locator('.v-list-item').nth(1)).toHaveCSS('height', '69.1875px')
})

test('keeps skills-table rows contiguous with padded content and full-width labels', async ({ page }) => {
  await page.goto('/#/main')
  const rows = page.locator('.skill-group-container')
  await expect(rows).toHaveCount(7)

  for (const width of [1366, 768, 390]) {
    await page.setViewportSize({ width, height: 900 })
    const measurements = await rows.evaluateAll(elements => elements.map((element, index) => {
      const row = element.getBoundingClientRect()
      const label = element.querySelector('.skill-header-container').getBoundingClientRect()
      const content = getComputedStyle(element.querySelector('.skill-container'))
      return {
        width: row.width,
        height: row.height,
        labelWidth: label.width,
        labelHeight: label.height,
        contentPadding: content.padding,
        gapAfter: elements[index + 1] ? elements[index + 1].getBoundingClientRect().top - row.bottom : 0
      }
    }))

    for (const row of measurements) {
      expect(Math.abs(row.gapAfter)).toBeLessThan(1)
      expect(Math.abs(row.labelWidth - row.width / (width < 600 ? 6 : 12))).toBeLessThan(1)
      expect(Math.abs(row.labelHeight - row.height)).toBeLessThan(1)
      expect(row.contentPadding).toBe('12px')
    }
  }
})

test('preserves production typography, button sizing and social placement', async ({ page }) => {
  await page.goto('/#/main')
  await expect(page.locator('.description')).toBeVisible()
  await page.evaluate(() => document.fonts.ready)

  await expect(page.locator('.text-sm-display-large')).toHaveCSS('line-height', '60px')
  await expect(page.locator('#about')).toHaveCSS('line-height', '40px')
  await expect(page.locator('.nav-links span').first()).toHaveCSS('color', 'rgb(33, 150, 243)')
  await expect(page.locator('.v-app-bar .mdi-white-balance-sunny')).toHaveCSS('opacity', '1')
  await expect(page.locator('.v-app-bar .mdi-web')).toHaveCSS('opacity', '1')
  await expect(page.locator('.social-links .v-icon').first()).toHaveCSS('opacity', '1')
  const contactButton = page.locator('.v-main .v-btn').first()
  await expect(contactButton).toHaveCSS('letter-spacing', '1.25px')
  await expect.poll(async () => Math.abs((await contactButton.boundingBox()).width - 207.25)).toBeLessThan(1)
  await expect.poll(() => page.evaluate(() => {
    const social = document.querySelector('.social-links')
    return Math.abs(social.querySelector('.v-icon').getBoundingClientRect().top -
      social.getBoundingClientRect().top - 18)
  })).toBeLessThan(1)

  await page.setViewportSize({ width: 390, height: 900 })
  await expect(page.locator('.text-sm-display-large')).toHaveCSS('line-height', '40px')
  await expect(page.locator('#about')).toHaveCSS('line-height', '32px')
  await expect(page.locator('.repo-link')).toHaveCSS('font-size', '16px')
  await expect.poll(async () => (await page.locator('.v-app-bar .mdi-web').boundingBox()).x).toBe(138)
  const menuButton = await page.locator('.v-app-bar-nav-icon').boundingBox()
  expect(menuButton.x + menuButton.width).toBeLessThanOrEqual(390)
})

test('preserves production card spacing, timeline gutters and portrait cropping', async ({ page }) => {
  await page.goto('/#/main')
  const card = page.locator('.v-timeline .v-card').first()
  await expect(card.locator('.v-card-title')).toHaveCSS('padding', '16px')
  await expect(card.locator('.v-card-title')).toHaveCSS('height', '80px')
  await expect(card.locator('.v-card-subtitle')).toHaveCSS('opacity', '1')
  await expect(card.locator('.v-card-subtitle')).toHaveCSS('margin-top', '-16px')
  await expect(card.locator('.v-card-text').first()).toHaveCSS('line-height', '22px')
  await expect(card.locator('.v-card-actions')).toHaveCSS('height', '36px')
  await expect(page.locator('.v-timeline .v-avatar').first()).toHaveCSS('width', '48px')

  for (const width of [1366, 390]) {
    await page.setViewportSize({ width, height: 900 })
    await expect.poll(() => page.evaluate(() => {
      const timeline = document.querySelector('.v-timeline').getBoundingClientRect()
      const card = document.querySelector('.v-timeline .v-card').getBoundingClientRect()
      const expected = innerWidth < 1264 ? timeline.left + 96 : timeline.left + timeline.width / 2 + 48
      const right = timeline.right
      return Math.max(Math.abs(card.left - expected), Math.abs(card.right - right))
    })).toBeLessThan(1)
    const centerDifference = await page.locator('.v-timeline-item').first().evaluate(element => {
      const avatar = element.querySelector('.v-avatar').getBoundingClientRect()
      const card = element.querySelector('.v-card').getBoundingClientRect()
      return Math.abs(avatar.top + avatar.height / 2 - card.top - card.height / 2)
    })
    expect(centerDifference).toBeLessThan(1)
  }

  const portrait = page.locator('.profile-picture-container .v-img')
  await portrait.scrollIntoViewIfNeeded()
  await expect.poll(() => portrait.evaluate(element => {
    const image = element.querySelector('img.v-img__img')
    if (!image?.naturalWidth) return Infinity
    return Math.abs(element.clientHeight - element.clientWidth * image.naturalHeight / image.naturalWidth)
  })).toBeLessThan(1)

  const university = page.locator('.v-timeline .v-card').nth(3)
  await expect(university.locator('.v-card-subtitle')).toHaveCSS('white-space', 'normal')
  await expect(university.locator('.v-card-actions')).toHaveCSS('height', '36px')
})

test('preserves mobile navigation and direct hash links', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/#/main')
  await expect(page.locator('.social-links')).toBeHidden()
  await page.locator('.v-app-bar-nav-icon').click()
  const drawer = page.locator('.v-navigation-drawer')
  await expect(drawer).toHaveClass(/v-navigation-drawer--active/)
  await drawer.getByText(messages.en.home['right-nav'].contact, { exact: true }).click()
  await expect(drawer).not.toHaveClass(/v-navigation-drawer--active/)
  await expectSectionAtTop(page, '#contact')
  expect(await page.evaluate(() =>
    document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(1)

  await page.goto('/#/main#experience')
  await expect(page.locator('.v-timeline')).toBeVisible()
  await expectSectionAtTop(page, '#experience')
  await page.reload()
  await expectSectionAtTop(page, '#experience')
})

test.describe('unsupported browser language', () => {
  test.use({ locale: 'fr-FR' })

  test('uses the English fallback for content and the language selector', async ({ page }) => {
    await page.goto('/#/main')
    await expect(page.locator('#about')).toContainText(messages.en.about['about-me'])
    await expect(page.locator('.v-select__selection-text')).toHaveText('English')
  })
})
