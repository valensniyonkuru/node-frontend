import axios from 'axios'

const client = axios.create({ baseURL: '/api/items' })

export const getAll = () => client.get('/').then((r) => r.data)
export const getById = (id) => client.get(`/${id}`).then((r) => r.data)
export const create = (data) => client.post('/', data).then((r) => r.data)
export const update = (id, data) => client.put(`/${id}`, data).then((r) => r.data)
export const remove = (id) => client.delete(`/${id}`).then((r) => r.data)
