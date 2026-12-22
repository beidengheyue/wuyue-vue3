import http from './http'

export function fetchMountains(params = {}) {
  return http.get('/mountains', { params })
}

export function fetchMountain(id) {
  return http.get(`/mountains/${id}`)
}