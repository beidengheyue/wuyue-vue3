import { chromium } from 'playwright-core'
import path from 'node:path'

const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
const root = path.resolve('.')

const browser = await chromium.launch({ executablePath: edgePath, headless: true })
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } })
const page = await context.newPage()

const errors = []
page.on('console', (msg) => {
  if (msg.type() === 'error') errors.push(`console: ${msg.text()}`)
})
page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`))

// 1. Home lower sections
await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' })
await page.waitForTimeout(600)
await page.evaluate(() => window.scrollTo(0, 1000))
await page.waitForTimeout(400)
await page.screenshot({ path: path.join(root, 'shot-home-section1.png') })
await page.evaluate(() => window.scrollTo(0, 1900))
await page.waitForTimeout(400)
await page.screenshot({ path: path.join(root, 'shot-home-section2.png') })

// 2. Mountains search + pagination
await page.goto('http://localhost:5173/mountains', { waitUntil: 'networkidle' })
await page.waitForTimeout(600)
console.log('mountains initial cards:', await page.locator('.mountain-card').count())
await page.getByPlaceholder('搜索山名、城市、景点或文化关键词').fill('华山')
await page.waitForTimeout(700)
console.log('mountains search cards:', await page.locator('.mountain-card').count())
console.log('search result text:', (await page.locator('.result-meta').innerText()).replace(/\n/g, ' | '))
await page.getByRole('button', { name: '重置' }).click()
await page.waitForTimeout(700)
console.log('mountains reset cards:', await page.locator('.mountain-card').count())
await page.locator('.el-pagination .number', { hasText: '2' }).click()
await page.waitForTimeout(700)
console.log('mountains page 2 cards:', await page.locator('.mountain-card').count())

// 3. Detail page
await page.goto('http://localhost:5173/mountains/huashan', { waitUntil: 'networkidle' })
await page.waitForTimeout(600)
console.log('detail h1:', await page.locator('h1').innerText())
console.log('detail info items:', await page.locator('.info-list li').count())

// 4. Message form create + delete
await page.goto('http://localhost:5173/message', { waitUntil: 'networkidle' })
await page.waitForTimeout(600)
const beforeCount = await page.locator('.message-item').count()
console.log('message initial items:', beforeCount)
const marker = '自动化测试留言：华山夜爬建议带头灯。'
await page.getByPlaceholder('怎么称呼你').fill('测试山友')
await page.getByPlaceholder('选填，例如：太原').fill('太原')
await page.getByPlaceholder('写下你的登山体验、路线建议，或最想对下一座山说的话……').fill(marker)
await page.getByRole('button', { name: '发布留言' }).click()
await page.waitForTimeout(1000)
console.log('message after submit items:', await page.locator('.message-item').count())
console.log('new message visible:', await page.getByText(marker).isVisible())
const newItem = page.locator('.message-item', { hasText: marker })
await newItem.locator('.delete-btn').click()
await page.waitForTimeout(300)
await page.locator('.el-message-box__btns .el-button--primary').click()
await page.waitForTimeout(1000)
console.log('message after delete items:', await page.locator('.message-item').count())
console.log('new message still visible:', await page.getByText(marker).isVisible().catch(() => false))

// 5. Mobile menu
const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true })
const mpage = await mobile.newPage()
await mpage.goto('http://localhost:5173/', { waitUntil: 'networkidle' })
await mpage.waitForTimeout(700)
await mpage.screenshot({ path: path.join(root, 'shot-mobile-home.png') })
await mpage.locator('.mobile-toggle').click()
await mpage.waitForTimeout(300)
await mpage.screenshot({ path: path.join(root, 'shot-mobile-menu.png') })
console.log('mobile menu links:', await mpage.locator('.mobile-link').count())
await mobile.close()

console.log('console errors:', errors.length ? errors : 'none')
await browser.close()