const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

export class ApiError extends Error {
  constructor(status, code, message, details) {
    super(message)
    this.status = status
    this.code = code
    this.details = details || []
  }
}

async function request(path, { method = 'GET', body, token } = {}) {
  const headers = {}
  if (body !== undefined) headers['Content-Type'] = 'application/json'
  if (token) headers.Authorization = `Bearer ${token}`

  let response
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined
    })
  } catch {
    throw new ApiError(0, 'NETWORK_ERROR', "No s'ha pogut connectar amb el servidor")
  }

  if (response.status === 204) return null

  const data = await response.json().catch(() => null)

  if (!response.ok) {
    const error = data && data.error ? data.error : {}
    throw new ApiError(
      response.status,
      error.code || 'UNKNOWN_ERROR',
      error.message || 'Error inesperat del servidor',
      error.details
    )
  }

  return data
}

export const registerUser = (data) =>
  request('/auth/register', { method: 'POST', body: data })

export const loginUser = (data) =>
  request('/auth/login', { method: 'POST', body: data })

export const logoutUser = (refreshToken) =>
  request('/auth/logout', { method: 'POST', body: { refreshToken } })
