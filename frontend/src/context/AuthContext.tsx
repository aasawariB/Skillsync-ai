import { createContext, useState, useEffect, ReactNode } from 'react'
import { authService } from '@/services/authService'
import type { User, LoginPayload, RegisterPayload } from '@/types/auth'

interface AuthContextType {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
  login: (payload: LoginPayload) => Promise<void>
  register: (payload: RegisterPayload) => Promise<void>
  logout: () => void
}

export const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) { setIsLoading(false); return }
    authService.getMe()
      .then(setUser)
      .catch(() => localStorage.removeItem('token'))
      .finally(() => setIsLoading(false))
  }, [])

  const login = async (payload: LoginPayload) => {
    const { access_token } = await authService.login(payload)
    localStorage.setItem('token', access_token)
    const me = await authService.getMe()
    setUser(me)
  }

  const register = async (payload: RegisterPayload) => {
    await authService.register(payload)
    await login({ email: payload.email, password: payload.password })
  }

  const logout = () => {
    localStorage.removeItem('token')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, isAuthenticated: !!user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
