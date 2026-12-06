import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 10000,
})

export const getSettings = () => api.get('/settings/').then((r) => r.data)
export const getNetworks = () => api.get('/networks/').then((r) => r.data)
export const getProducts = (params = {}) => api.get('/products/', { params }).then((r) => r.data)
export const getProduct = (id) => api.get(`/products/${id}/`).then((r) => r.data)
export const getFeedback = (params = {}) => api.get('/feedback/', { params }).then((r) => r.data)
export const getFeedbackSummary = () => api.get('/feedback/summary/').then((r) => r.data)
export const submitFeedback = (data) => api.post('/feedback/', data).then((r) => r.data)

const peso = new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' })
export const formatPeso = (value) => peso.format(Number(value))

export default api
