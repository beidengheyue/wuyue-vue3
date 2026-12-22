import { defineStore } from 'pinia'
import { createMessage, fetchMessages, removeMessage } from '../api/messages'

export const useMessageStore = defineStore('message', {
  state: () => ({
    list: [],
    total: 0,
    loading: false,
    submitting: false,
    error: '',
  }),
  actions: {
    async loadMessages({ page = 1, pageSize = 5 } = {}) {
      this.loading = true
      this.error = ''
      try {
        const data = await fetchMessages({ page, pageSize })
        this.list = data.list
        this.total = data.total
      } catch (error) {
        this.error = error.message
      } finally {
        this.loading = false
      }
    },
    async addMessage(payload) {
      this.submitting = true
      try {
        return await createMessage(payload)
      } finally {
        this.submitting = false
      }
    },
    async deleteMessage(id) {
      await removeMessage(id)
    },
  },
})