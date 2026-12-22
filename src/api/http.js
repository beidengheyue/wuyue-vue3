import axios from 'axios'
import { setupMock } from './mock'

const http = axios.create({
  baseURL: '/api',
  timeout: 8000,
  headers: { 'Content-Type': 'application/json' },
})

http.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message =
      error.response?.data?.message ||
      (error.code === 'ECONNABORTED' ? '请求超时，请稍后再试。' : '服务暂时不可用，请稍后再试。')
    return Promise.reject(new Error(message))
  },
)

if (import.meta.env.VITE_USE_MOCK === 'true') {
  setupMock(http)
}

export default http