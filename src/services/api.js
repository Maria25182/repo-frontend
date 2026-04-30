import axios from 'axios'
const api = axios.create({ baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000', headers: { 'Content-Type': 'application/json' } })
api.interceptors.request.use((config) => { const token = localStorage.getItem('token'); if (token) config.headers.Authorization = `Bearer ${token}`; return config })
api.interceptors.response.use((res) => res, (err) => { if (err.response?.status === 401) { localStorage.removeItem('token'); window.location.href = '/login' } return Promise.reject(err) })
export const authService = { login: (c) => api.post('/auth/login', c), register: (d) => api.post('/auth/register', d), me: () => api.get('/auth/me') }
export const userService = { getAll: (p) => api.get('/users', { params: p }), getById: (id) => api.get(`/users/${id}`), update: (id, d) => api.put(`/users/${id}`, d), delete: (id) => api.delete(`/users/${id}`) }
export default api
