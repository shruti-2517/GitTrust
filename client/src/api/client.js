import axios from 'axios'

const api = axios.create({ baseURL: 'http://localhost:3000' })

export const getEvents = () => api.get('/api/events').then(r => r.data)
export const getEvent = (id) => api.get(`/api/events/${id}`).then(r => r.data)
export const getContributors = () => api.get('/api/contributors').then(r => r.data)
export const getStats = () => api.get('/api/stats').then(r => r.data)
