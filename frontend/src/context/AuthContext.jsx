import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { api, setAuthHeader } from '../api/client'

const AuthContext = createContext(null)

const storageKey = 'auth_tokens'

export function AuthProvider({ children }) {
  const [tokens, setTokens] = useState(() => {
    const stored = localStorage.getItem(storageKey)
    return stored ? JSON.parse(stored) : null
  })
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (tokens?.access) {
      setAuthHeader(tokens.access)
      localStorage.setItem(storageKey, JSON.stringify(tokens))
      fetchProfile()
    } else {
      localStorage.removeItem(storageKey)
      setAuthHeader(null)
      setUser(null)
      setLoading(false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tokens?.access])

  const fetchProfile = async () => {
    try {
      const { data } = await api.get('/profile/')
      setUser(data)
    } catch {
      logout()
    } finally {
      setLoading(false)
    }
  }

  const login = async (email, password) => {
    const { data } = await api.post('/login/', { email, password })
    setTokens(data)
    return data
  }

  const register = async (payload) => {
    const { data } = await api.post('/register/', payload)
    return data
  }

  const logout = async () => {
    try {
      if (tokens?.refresh) {
        await api.post('/logout/', { refresh: tokens.refresh })
      }
    } catch {
      // ignore logout errors
    }
    setTokens(null)
    setUser(null)
  }

  const hasRole = (roles) => {
    if (!roles || roles.length === 0) return true
    return user && roles.includes(user.role)
  }

  const value = useMemo(
    () => ({ user, tokens, loading, login, register, logout, hasRole }),
    [user, tokens, loading],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
