import { defineStore } from 'pinia'
import axios from 'axios'

const API_BASE = '/api'

export const usePasteStore = defineStore('paste', {
  state: () => ({
    currentPaste: null,
    recentPastes: [],
    stats: { total_pastes: 0, total_views: 0 },
    loading: false,
    error: null
  }),
  
  actions: {
    async createPaste(data) {
      this.loading = true
      try {
        const res = await axios.post(`${API_BASE}/pastes`, data)
        return res.data
      } catch (e) {
        this.error = e.message
        throw e
      } finally {
        this.loading = false
      }
    },
    
    async getPaste(id) {
      this.loading = true
      try {
        const res = await axios.get(`${API_BASE}/pastes/${id}`)
        this.currentPaste = res.data
        return res.data
      } catch (e) {
        this.error = e.message
        throw e
      } finally {
        this.loading = false
      }
    },
    
    async loadRecentPastes() {
      try {
        const res = await axios.get(`${API_BASE}/pastes`)
        this.recentPastes = res.data
      } catch (e) {
        this.error = e.message
      }
    },
    
    async loadStats() {
      try {
        const res = await axios.get(`${API_BASE}/stats`)
        this.stats = res.data
      } catch (e) {
        this.error = e.message
      }
    }
  }
})
