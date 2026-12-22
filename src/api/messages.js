import http from './http'

export function fetchMessages(params = {}) {
  return http.get('/messages', { params })
}

export function createMessage(payload) {
  return http.post('/messages', payload)
}

export function removeMessage(id) {
  return http.delete(`/messages/${id}`)
}