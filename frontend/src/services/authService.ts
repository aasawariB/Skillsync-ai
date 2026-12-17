import api from './api'
import type { LoginPayload, RegisterPayload, TokenResponse, User } from '@/types/auth'

export const authService = {
  async register(payload: RegisterPayload): Promise<User> {
    const res = await api.post<User>('/auth/register', payload)
    return res.data
  },
  async login(payload: LoginPayload): Promise<TokenResponse> {
    const res = await api.post<TokenResponse>('/auth/login', payload)
    return res.data
  },
  async getMe(): Promise<User> {
    const res = await api.get<User>('/auth/me')
    return res.data
  },
}
