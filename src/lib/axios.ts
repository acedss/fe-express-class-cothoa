// src/lib/axios.ts
import axios from 'axios'

// Create a reusable axios instance
const api = axios.create({
    baseURL: 'http://localhost:4000',
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json',
    },
})

// Optional: Add interceptors (for auth or logs)
api.interceptors.response.use(
    response => response,
    error => {
        console.error('API Error:', error.response?.data || error.message)
        return Promise.reject(error)
    }
)

export default api
