import { useState } from 'react'
import { AuthContext } from './AuthContext.js'
import { loginUser, logoutUser } from '../services/api.js'

const STORAGE_KEY = 'botiga_vr_session'

const readSession = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY))
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(readSession)

  const login = async (email, password) => {
    const response = await loginUser({ email, password })
    const { accessToken, refreshToken, user } = response.data
    const newSession = { accessToken, refreshToken, user }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newSession))
    setSession(newSession)
    return user
  }

  const logout = async () => {
    const current = session
    localStorage.removeItem(STORAGE_KEY)
    setSession(null)
    if (current) {
      await logoutUser(current.refreshToken).catch(() => null)
    }
  }

  const value = {
    user: session ? session.user : null,
    accessToken: session ? session.accessToken : null,
    isAuthenticated: Boolean(session),
    login,
    logout
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
