import { chromium } from 'playwright-core'

const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
const browser = await chromium.launch({ executablePath: edgePath, headless: true })
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
const errors = []
page.on('console', (msg) => {
  if (msg.type() === 'error') errors.push(msg.text())
})
page.on('pageerror', (err) => errors.push(err.message))

await page.goto('http://localhost:4173/', { waitUntil: 'networkidle' })
await page.waitForTimeout(700)
console.log('home:', await page.locator('h1').innerText(), '| cards:', await page.locator('.mountain-card').count())

await page.goto('http://localhost:4173/mountains', { waitUntil: 'networkidle' })
await page.waitForTimeout(700)
console.log('mountains:', await page.locator('h1').innerText(), '| cards:', await page.locator('.mountain-card').count())

await page.goto('http://localhost:4173/message', { waitUntil: 'networkidle' })
await page.waitForTimeout(700)
console.log('message:', await page.locator('h1').innerText(), '| items:', await page.locator('.message-item').count())

console.log('errors:', errors.length ? errors : 'none')
await browser.close()