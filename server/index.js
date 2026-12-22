import express from 'express'
import cors from 'cors'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { mountains } from '../src/data/mountains.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rootDir = path.resolve(__dirname, '..')
const dataFile = path.join(__dirname, 'messages.json')

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json())

const seedMessages = [
  {
    id: 1,
    name: '山野心语',
    city: '太原',
    content: '第一次把五岳的资料放在一起看，才发现每一座山都有自己的性格。希望以后能一座一座走完。',
    rating: 5,
    createdAt: '2026-12-18T09:30:00.000Z',
  },
  {
    id: 2,
    name: '华阴访客',
    city: '渭南',
    content: '夜爬华山看日出，东峰的朝霞是真的值回票价。提醒大家带好头灯和防风外套。',
    rating: 5,
    createdAt: '2026-12-19T14:20:00.000Z',
  },
  {
    id: 3,
    name: '嵩山客',
    city: '郑州',
    content: '少林寺、嵩阳书院和观星台可以安排在同一条文化线里，一天下来内容很饱满。',
    rating: 4,
    createdAt: '2026-12-20T11:05:00.000Z',
  },
]

function readMessages() {
  try {
    if (fs.existsSync(dataFile)) {
      return JSON.parse(fs.readFileSync(dataFile, 'utf8'))
    }
  } catch (error) {
    console.warn('读取留言数据失败，使用默认数据：', error.message)
  }
  return seedMessages
}

function writeMessages(list) {
  fs.writeFileSync(dataFile, JSON.stringify(list, null, 2), 'utf8')
}

let messages = readMessages()

app.get('/api/health', (req, res) => {
  res.json({ ok: true, service: 'wuyue-vue3-api' })
})

app.get('/api/mountains', (req, res) => {
  const { keyword = '', province = '', sort = 'default', page = 1, pageSize = 10 } = req.query
  const kw = String(keyword).trim().toLowerCase()
  const prov = String(province).trim()

  let list = mountains.filter((item) => {
    const matchKeyword =
      !kw ||
      [item.name, item.title, item.province, item.city, item.tagline, item.summary, item.culture]
        .join(' ')
        .toLowerCase()
        .includes(kw)
    const matchProvince = !prov || item.province === prov
    return matchKeyword && matchProvince
  })

  if (sort === 'elevation') list = [...list].sort((a, b) => b.elevation - a.elevation)
  if (sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating)

  const currentPage = Math.max(1, Number(page) || 1)
  const size = Math.max(1, Math.min(20, Number(pageSize) || 10))
  const total = list.length
  const start = (currentPage - 1) * size
  const paged = list.slice(start, start + size)

  setTimeout(() => {
    res.json({ list: paged, total, page: currentPage, pageSize: size })
  }, 120)
})

app.get('/api/mountains/:id', (req, res) => {
  const item = mountains.find((mountain) => mountain.id === req.params.id)
  if (!item) return res.status(404).json({ message: '未找到这座山。' })
  setTimeout(() => res.json(item), 100)
})

app.get('/api/messages', (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1)
  const pageSize = Math.max(1, Math.min(20, Number(req.query.pageSize) || 5))
  const sorted = [...messages].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  const total = sorted.length
  const start = (page - 1) * pageSize
  res.json({ list: sorted.slice(start, start + pageSize), total, page, pageSize })
})

app.post('/api/messages', (req, res) => {
  const { name, city = '', content, rating = 5 } = req.body || {}
  const cleanName = String(name || '').trim()
  const cleanContent = String(content || '').trim()
  const cleanCity = String(city || '').trim()

  if (cleanName.length < 2) return res.status(400).json({ message: '昵称至少需要 2 个字。' })
  if (cleanContent.length < 6) return res.status(400).json({ message: '留言内容至少需要 6 个字。' })
  if (cleanContent.length > 200) return res.status(400).json({ message: '留言内容不能超过 200 字。' })

  const created = {
    id: Date.now(),
    name: cleanName,
    city: cleanCity,
    content: cleanContent,
    rating: Math.min(5, Math.max(1, Number(rating) || 5)),
    createdAt: new Date().toISOString(),
  }
  messages = [created, ...messages]
  writeMessages(messages)
  res.status(201).json(created)
})

app.delete('/api/messages/:id', (req, res) => {
  const targetId = Number(req.params.id)
  const exists = messages.some((item) => item.id === targetId)
  if (!exists) return res.status(404).json({ message: '留言不存在或已删除。' })
  messages = messages.filter((item) => item.id !== targetId)
  writeMessages(messages)
  res.status(204).end()
})

const distDir = path.join(rootDir, 'dist')
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir))
  app.get(/.*/, (req, res, next) => {
    if (req.path.startsWith('/api')) return next()
    res.sendFile(path.join(distDir, 'index.html'))
  })
}

app.listen(PORT, () => {
  console.log(`Wuyue API running at http://localhost:${PORT}`)
})