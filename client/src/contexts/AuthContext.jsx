import { createContext, useEffect, useState } from 'react'
import api from '../services/api'

export const AuthContext = createContext({})

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('sriramTechToken') || '')
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (token) {
      localStorage.setItem('sriramTechToken', token)
    } else {
      localStorage.removeItem('sriramTechToken')
    }
  }, [token])

  const login = async (email, password) => {
    setLoading(true)
    const response = await api.post('/auth/login', { email, password })
    setToken(response.data.token)
    setUser(response.data.user)
    setLoading(false)
    return response.data
  }

  const logout = () => {
    setToken('')
    setUser(null)
  }

  const authHeaders = () => ({ Authorization: `Bearer ${token}` })

  return (
    <AuthContext.Provider value={{ token, user, loading, login, logout, authHeaders }}>
      {children}
    </AuthContext.Provider>
  )
}
