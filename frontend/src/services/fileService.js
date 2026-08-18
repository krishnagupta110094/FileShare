import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_URL || '/api'

const api = axios.create({
  baseURL: API_BASE,
})

/**
 * Upload a ZIP file with sender email and recipient emails
 * @param {FormData} formData
 * @param {Function} onProgress - progress callback (0-100)
 */
export const uploadFileAPI = (formData, onProgress) => {
  return api.post('/files/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress: (progressEvent) => {
      if (onProgress && progressEvent.total) {
        const pct = Math.round((progressEvent.loaded * 100) / progressEvent.total)
        onProgress(pct)
      }
    },
  })
}

/**
 * Fetch file metadata by share token
 * @param {string} token
 */
export const fetchFileAPI = (token) => {
  return api.get(`/files/${token}`)
}

/**
 * Delete file by share token
 * @param {string} token
 */
export const deleteFileAPI = (token) => {
  return api.delete(`/files/${token}`)
}
