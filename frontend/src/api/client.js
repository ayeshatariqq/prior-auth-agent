import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000',
})

export const runAgent   = (data) => api.post('/api/agent/run', data)
export const fetchRequests = (status) =>
  api.get('/api/requests/', { params: status ? { status } : {} })
export const fetchRequest  = (id) => api.get(`/api/requests/${id}`)
export const updateStatus  = (id, status) =>
  api.patch(`/api/requests/${id}/status`, null, { params: { status } })
