import { defineStore } from 'pinia'
import { fetchMountain, fetchMountains } from '../api/mountains'

export const useMountainStore = defineStore('mountain', {
  state: () => ({
    list: [],
    total: 0,
    loading: false,
    error: '',
    current: null,
    detailLoading: false,
    detailError: '',
  }),
  actions: {
    async loadMountains(params = {}) {
      this.loading = true
      this.error = ''
      try {
        const data = await fetchMountains(params)
        this.list = data.list
        this.total = data.total
      } catch (error) {
        this.error = error.message
        this.list = []
        this.total = 0
      } finally {
        this.loading = false
      }
    },
    async loadMountainDetail(id) {
      this.detailLoading = true
      this.detailError = ''
      this.current = null
      try {
        this.current = await fetchMountain(id)
      } catch (error) {
        this.detailError = error.message
      } finally {
        this.detailLoading = false
      }
    },
  },
})