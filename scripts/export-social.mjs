import { readFile } from 'node:fs/promises'
import { fileURLToPath, URL } from 'node:url'
import { chromium } from 'playwright'

const viewport = { width: 1200, height: 630 }
const favicon = await readFile(new URL('../static/favicon.svg', import.meta.url), 'utf8')
const blue = favicon.match(/<rect\b[^>]*fill="(#[0-9a-f]{6})"/i)?.[1]
if (!blue) throw new Error('Le fond bleu du logo est introuvable.')

const browser = await chromium.launch()
try {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 1, colorScheme: 'light' })
  await page.setContent(`<!doctype html>
    <html lang="fr">
    <meta charset="utf-8">
    <style>
      * { box-sizing: border-box }
      body {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 360px;
        min-height: 100vh;
        margin: 0;
        background: #f7f8fa;
        color: #172333;
        font-family: 'Segoe UI', system-ui, sans-serif;
      }
      main {
        display: flex;
        flex-direction: column;
        justify-content: center;
        padding: 64px 80px;
      }
      h1, p { margin: 0 }
      h1 {
        font-size: 92px;
        line-height: 1.05;
        font-weight: 600;
        letter-spacing: -0.045em;
      }
      .formation {
        margin-top: 20px;
        color: ${blue};
        font-size: 44px;
        font-weight: 600;
      }
      .domaine-activite {
        margin-top: 8px;
        color: #3f4e62;
        font-size: 36px;
      }
      .domaine {
        margin-top: 48px;
        padding-top: 24px;
        border-top: 1px solid #d3dae4;
        color: #3f4e62;
        font-size: 36px;
      }
      .logo {
        display: grid;
        place-items: center;
        background: ${blue};
      }
      svg { width: 256px; height: 256px }
    </style>
    <main>
      <h1>Paul Muller</h1>
      <p class="formation">BTS SIO | option SLAM</p>
      <p class="domaine-activite">Développement web et logiciel</p>
      <p class="domaine">paulmuller.dev</p>
    </main>
    <div class="logo">${favicon}</div>
    </html>`)
  await page.evaluate('document.fonts.ready')
  await page.screenshot({
    path: fileURLToPath(new URL('../static/portfolio-social.png', import.meta.url)),
    type: 'png',
  })

  await page.setViewportSize({ width: 192, height: 192 })
  await page.setContent(`<!doctype html>
    <style>body { margin: 0 } svg { display: block; width: 100%; height: auto }</style>
    ${favicon}`)
  await page.screenshot({
    path: fileURLToPath(new URL('../static/discord-mark.png', import.meta.url)),
    type: 'png',
    omitBackground: true,
  })
} finally {
  await browser.close()
}
