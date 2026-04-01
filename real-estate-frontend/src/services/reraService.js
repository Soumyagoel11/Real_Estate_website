import api from './api'

export const reraService = {
  async verifyRera(reraNumber) {
    const response = await api.post('/rera/verify', { reraNumber })
    return response.data
  },

  async getReraDetails(reraNumber) {
    const response = await api.get(`/rera/${reraNumber}`)
    return response.data
  },

  async getReraByState(state) {
    const response = await api.get('/rera/state', { params: { state } })
    return response.data
  }
}
