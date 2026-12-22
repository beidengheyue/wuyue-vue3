import MockAdapter from 'axios-mock-adapter'
import { mountains } from '../data/mountains'

const STORAGE_KEY = 'wuyue-messages'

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

function loadMessages() {
  if (typeof window === 'undefined') return seedMessages
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch (error) {
    console.warn('读取本地留言失败：', error)
  }
  return seedMessages
}

function saveMessages(list) {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
}

export function setupMock(http) {
  const mock = new MockAdapter(http, { delayResponse: 260 })
  let messages = loadMessages()

  mock.onGet('/mountains').reply((config) => {
    const { keyword = '', province = '', sort = 'default', page = 1, pageSize = 10 } =
      config.params || {}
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
    const start = (currentPage - 1) * size
    return [
      200,
      { list: list.slice(start, start + size), total: list.length, page: currentPage, pageSize: size },
    ]
  })

  mock.onGet(/\/mountains\/[^/]+$/).reply((config) => {
    const id = config.url.split('/').pop()
    const item = mountains.find((mountain) => mountain.id === id)
    return item ? [200, item] : [404, { message: '未找到这座山。' }]
  })

  mock.onGet('/messages').reply((config) => {
    const page = Math.max(1, Number(config.params?.page) || 1)
    const pageSize = Math.max(1, Math.min(20, Number(config.params?.pageSize) || 5))
    const sorted = [...messages].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    const start = (page - 1) * pageSize
    return [
      200,
      {
        list: sorted.slice(start, start + pageSize),
        total: sorted.length,
        page,
        pageSize,
      },
    ]
  })

  mock.onPost('/messages').reply((config) => {
    let payload
    try {
      payload = JSON.parse(config.data || '{}')
    } catch {
      return [400, { message: '提交内容格式不正确。' }]
    }
    const name = String(payload.name || '').trim()
    const city = String(payload.city || '').trim()
    const content = String(payload.content || '').trim()
    if (name.length < 2) return [400, { message: '昵称至少需要 2 个字。' }]
    if (content.length < 6) return [400, { message: '留言内容至少需要 6 个字。' }]
    if (content.length > 200) return [400, { message: '留言内容不能超过 200 字。' }]

    const created = {
      id: Date.now(),
      name,
      city,
      content,
      rating: Math.min(5, Math.max(1, Number(payload.rating) || 5)),
      createdAt: new Date().toISOString(),
    }
    messages = [created, ...messages]
    saveMessages(messages)
    return [201, created]
  })

  mock.onDelete(/\/messages\/\d+$/).reply((config) => {
    const id = Number(config.url.split('/').pop())
    if (!messages.some((item) => item.id === id)) {
      return [404, { message: '留言不存在或已删除。' }]
    }
    messages = messages.filter((item) => item.id !== id)
    saveMessages(messages)
    return [204]
  })

  return mock
}