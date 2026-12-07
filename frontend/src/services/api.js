import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 10000,
})

// The API always answers with JSON. Anything else (an HTML error or "Coming Soon" page while the
// backend is down or misconfigured) is treated as a failed request, so pages show their error
// state instead of crashing on unexpected data.
api.interceptors.response.use((response) => {
  const type = response.headers['content-type'] || ''
  if (!type.includes('application/json') || typeof response.data !== 'object' || response.data === null) {
    return Promise.reject(new Error(`Expected JSON from ${response.config.url}, got ${type || 'no content type'}`))
  }
  return response
})

export const getSettings = () => api.get('/settings/').then((r) => r.data)
export const getNetworks = () => api.get('/networks/').then((r) => r.data)
export const getProducts = (params = {}) => api.get('/products/', { params }).then((r) => r.data)
export const getProduct = (id) => api.get(`/products/${id}/`).then((r) => r.data)
export const getFeedback = (params = {}) => api.get('/feedback/', { params }).then((r) => r.data)
export const getFeedbackSummary = () => api.get('/feedback/summary/').then((r) => r.data)
export const getProofs = () => api.get('/proofs/').then((r) => r.data)
export const submitFeedback = (data) => api.post('/feedback/', data).then((r) => r.data)

const peso = new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' })
export const formatPeso = (value) => peso.format(Number(value))

export default api
