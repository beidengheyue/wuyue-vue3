import { chromium } from 'playwright-core'
import path from 'node:path'

const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
const root = path.resolve('.')

const routes = [
  { name: 'home', url: 'http://localhost:5173/' },
  { name: 'mountains', url: 'http://localhost:5173/mountains' },
  { name: 'detail', url: 'http://localhost:5173/mountains/huashan' },
  { name: 'culture', url: 'http://localhost:5173/culture' },
  { name: 'message', url: 'http://localhost:5173/message' },
]

const browser = await chromium.launch({ executablePath: edgePath, headless: true })
const context = await browser.newContext({ viewport: { width: 1440, height: 1100 } })
const page = await context.newPage()

page.on('console', (msg) => {
  if (msg.type() === 'error' || msg.type() === 'warning') {
    console.log(`[console.${msg.type()}]`, msg.text())
  }
})
page.on('pageerror', (err) => console.log('[pageerror]', err.message))

for (const item of routes) {
  console.log(`\n=== ${item.name} ===`)
  try {
    await page.goto(item.url, { waitUntil: 'networkidle', timeout: 15000 })
    await page.waitForTimeout(800)
    console.log('title:', await page.title())
    console.log('h1:', await page.locator('h1').first().textContent())
    console.log('body text length:', (await page.locator('body').innerText()).length)
    await page.screenshot({ path: path.join(root, `shot-${item.name}.png`), fullPage: false })
  } catch (error) {
    console.log('ERROR:', error.message)
  }
}

await browser.close()