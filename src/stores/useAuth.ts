import { create } from 'zustand'
import Backendless from '../lib/backendless'

interface User {
  objectId: string
  email: string
}

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  authChecked: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
  checkAuth: () => Promise<void>
}

export const useAuth = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  authChecked: false,

  login: async (email, password) => {
    set({ isLoading: true })
    try {
      const user = await Backendless.UserService.login(email, password, true)
      set({ user: user as User, isAuthenticated: true, isLoading: false })
    } catch (err) {
      set({ isLoading: false })
      throw err
    }
  },

  logout: async () => {
    await Backendless.UserService.logout().catch(() => null)
    set({ user: null, isAuthenticated: false })
  },

  checkAuth: async () => {
    try {
      const user = await Backendless.UserService.getCurrentUser<User>()
      if (user) set({ user, isAuthenticated: true })
    } catch {
      set({ user: null, isAuthenticated: false })
    } finally {
      set({ authChecked: true })
    }
  },
}))
