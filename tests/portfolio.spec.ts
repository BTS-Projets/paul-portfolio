import { expect, test, type Page } from '@playwright/test'

// Le canal Chromium utilise le navigateur complet et son lecteur PDF intégré.
test.use({ channel: 'chromium' })

function monitorBrowserErrors(page: Page): () => void {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })

  return () => expect(errors).toEqual([])
}

test('charge le portfolio et permet la navigation depuis la sidebar', async ({ page, request }) => {
  const response = await request.get('/')
  expect(response.ok()).toBe(true)
  const html = await response.text()
  expect(html).toContain('Paul Muller')
  expect(html).toContain('Portfolio professionnel de Paul Muller')

  const expectNoBrowserErrors = monitorBrowserErrors(page)
  await page.goto('/')
  await expect(page).toHaveTitle('Paul Muller - Portfolio | BTS SIO SLAM')
  await expect(page.getByRole('heading', { level: 1, name: 'Paul Muller' })).toBeVisible()

  const sidebar = page.locator('.site-sidebar')
  await expect(sidebar).toBeVisible()
  await sidebar.getByRole('link', { name: 'Parcours', exact: true }).click()
  await expect(page).toHaveURL(/#parcours$/)
  await expect(page.getByRole('heading', { name: 'Parcours' })).toBeInViewport()
  await expect(sidebar.getByRole('link', { name: 'Parcours', exact: true })).toHaveAttribute(
    'aria-current',
    'location',
  )

  const projectsLink = sidebar.getByRole('link', { name: /Réalisations BTS/ })
  await expect(projectsLink).toHaveAttribute('href', 'https://bts.paulmuller.dev/')
  await expect(projectsLink).toHaveAttribute('target', '_blank')

  await page.goto('/#contact')
  await expect(sidebar.getByRole('link', { name: 'Contact', exact: true })).toHaveAttribute(
    'aria-current',
    'location',
  )
  expectNoBrowserErrors()
})

test('expose le tableau de synthèse officiel avec ses actions', async ({ page }) => {
  await page.goto('/#tableau-synthese')

  const viewer = page.getByTitle('Tableau de synthèse officiel E5 de Paul Muller')
  await expect(viewer).toBeVisible()
  await expect(viewer).toHaveAttribute('data', '/documents/tableau-synthese-e5.pdf')

  const fullScreenLink = page.getByRole('link', { name: /Ouvrir en plein écran/ })
  await expect(fullScreenLink).toHaveAttribute('href', '/documents/tableau-synthese-e5.pdf')
  await expect(fullScreenLink).toHaveAttribute('target', '_blank')

  const downloadLink = page.getByRole('link', { name: 'Télécharger le PDF' })
  await expect(downloadLink).toHaveAttribute('href', '/documents/tableau-synthese-e5.pdf')
  await expect(downloadLink).toHaveAttribute('download', 'tableau-synthese-e5.pdf')
})

test('affiche brièvement le loader sur un chargement rapide', async ({ page }) => {
  await page.addInitScript(() => {
    function observeLoader(): void {
      const loader = document.querySelector('.page-loading')
      if (loader && Number(getComputedStyle(loader).opacity) > 0) {
        document.documentElement.dataset.loaderRendered = 'true'
      } else {
        requestAnimationFrame(observeLoader)
      }
    }

    requestAnimationFrame(observeLoader)
  })

  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('data-loader-rendered', 'true')
  await expect(page.locator('html')).toHaveAttribute('data-page-loading', 'complete')
  await expect(page.locator('.page-loading')).toHaveCSS('opacity', '0')
})

test('diffère le chargement du PDF et signale une attente', async ({ page }) => {
  let releasePdf!: () => void
  const pendingPdf = new Promise<void>((resolve) => {
    releasePdf = resolve
  })

  await page.route('**/documents/tableau-synthese-e5.pdf', async (route) => {
    await pendingPdf
    await route.continue()
  })

  try {
    await page.goto('/')
    await expect(page.locator('.pdf-viewer object')).toHaveCount(0)

    await page.locator('#accueil').getByRole('link', { name: 'Tableau de synthèse', exact: true }).click()
    const status = page.locator('#tableau-synthese').getByRole('status')
    await expect(status).toHaveText('Chargement de l’aperçu PDF')
    await expect(page.getByRole('link', { name: 'Télécharger le PDF' })).toBeVisible()

    releasePdf()
    await expect(status).toBeEmpty()
  } finally {
    releasePdf()
  }
})

test('sert les métadonnées et les ressources SEO sans JavaScript', async ({ baseURL, browser, request }) => {
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false })
  await page.goto('/')

  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://paulmuller.dev/')
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    'content',
    'https://paulmuller.dev/portfolio-social.png',
  )
  const structuredData = JSON.parse(
    (await page.locator('script[type="application/ld+json"]').textContent()) ?? '',
  )
  expect(structuredData).toMatchObject({
    '@type': 'ProfilePage',
    mainEntity: { '@type': 'Person', name: 'Paul Muller' },
  })

  const llms = await request.get('/llms.txt')
  expect(llms.ok()).toBe(true)
  expect(await llms.text()).toContain('https://paulmuller.dev/index.md')
  const markdown = await request.get('/index.md')
  expect(markdown.ok()).toBe(true)
  expect(await markdown.text()).toMatch(/^# Paul Muller/)
  const image = await request.get('/portfolio-social.png')
  expect(image.ok()).toBe(true)
  expect(image.headers()['content-type']).toContain('image/png')
  await page.close()
})

test('expose un aperçu Discord statique avec ses liens et sa vignette', async ({
  baseURL,
  browser,
  request,
}) => {
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false })
  await page.goto('/')

  await expect(page.locator('meta[property="og:site_name"]')).toHaveAttribute(
    'content',
    'Carnet de développement',
  )
  await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#075bc3')
  const script = page.locator('head script[id="discord:component-embed"][type="application/json"]')
  const payload = (await script.textContent()) ?? ''
  expect(Buffer.byteLength(payload, 'utf8')).toBeLessThanOrEqual(3000)
  expect(JSON.parse(payload)).toMatchObject({
    component: {
      type: 17,
      accent_color: 0x075bc3,
      components: [
        {
          type: 9,
          components: [{ type: 10, content: expect.stringContaining('BTS SIO | option SLAM') }],
          accessory: { type: 11, media: { url: 'https://paulmuller.dev/discord-mark.png' } },
        },
        { type: 14 },
        {
          type: 1,
          components: [
            { type: 2, style: 5, label: 'Réalisations', url: 'https://bts.paulmuller.dev/' },
            { type: 2, style: 5, label: 'Compétences', url: 'https://paulmuller.dev/#competences' },
            { type: 2, style: 5, label: 'Tableau E5', url: 'https://paulmuller.dev/#tableau-synthese' },
          ],
        },
        { type: 10, content: expect.stringContaining('https://paulmuller.dev/#veille') },
      ],
    },
  })
  await expect(page.locator('#competences')).toHaveCount(1)
  await expect(page.locator('#tableau-synthese')).toHaveCount(1)
  await expect(page.locator('#veille')).toHaveCount(1)

  const thumbnail = await request.get('/discord-mark.png')
  expect(thumbnail.ok()).toBe(true)
  expect(thumbnail.headers()['content-type']).toContain('image/png')
  const png = await thumbnail.body()
  expect(png.readUInt32BE(16)).toBe(192)
  expect(png.readUInt32BE(20)).toBe(192)
  await page.close()
})

test('gère le menu mobile et la navigation critique au clavier', async ({ page }) => {
  const expectNoBrowserErrors = monitorBrowserErrors(page)
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')

  await page.keyboard.press('Tab')
  const skipLink = page.getByRole('link', { name: 'Aller au contenu principal' })
  await expect(skipLink).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('#contenu')).toBeFocused()

  const menuButton = page.getByRole('button', { name: 'Ouvrir la navigation' })
  await menuButton.focus()
  await page.keyboard.press('Enter')
  await expect(menuButton).toHaveAttribute('aria-expanded', 'true')

  const drawer = page.getByRole('dialog', { name: 'Portfolio' })
  await expect(drawer).toBeVisible()
  await expect(drawer.getByRole('link', { name: 'Accueil', exact: true })).toBeFocused()
  await expect(drawer.getByRole('link', { name: /Réalisations BTS/ })).toHaveAttribute(
    'href',
    'https://bts.paulmuller.dev/',
  )

  await page.keyboard.press('Escape')
  await expect(drawer).not.toBeVisible()
  await expect(menuButton).toHaveAttribute('aria-expanded', 'false')
  await expect(menuButton).toBeFocused()

  await page.keyboard.press('Enter')
  const parcoursLink = drawer.getByRole('link', { name: 'Parcours', exact: true })
  await parcoursLink.focus()
  await page.keyboard.press('Enter')
  await expect(drawer).not.toBeVisible()
  await expect(page).toHaveURL(/#parcours$/)
  await expect(page.getByRole('region', { name: 'Parcours', exact: true })).toBeFocused()
  expectNoBrowserErrors()
})
