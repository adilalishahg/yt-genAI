const API_URL = 'http://localhost:5000/api/auth'

export interface LoginData {
  email: string
  password: string
}

export interface RegisterData {
  name: string
  email: string
  password: string
}

export const authService = {
  async login(data: LoginData) {
    try {
      const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        credentials: 'include',
      })
      
      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.message || 'Login failed')
      }
      
      return response.json()
    } catch (error: any) {
      throw new Error(error.message || 'Network error')
    }
  },

  async register(data: RegisterData) {
    try {
      const response = await fetch(`${API_URL}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        credentials: 'include',
      })
      
      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.message || 'Registration failed')
      }
      
      return response.json()
    } catch (error: any) {
      throw new Error(error.message || 'Network error')
    }
  },

  async logout() {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`${API_URL}/logout`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        credentials: 'include',
      })
      
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      
      return response.json()
    } catch (error: any) {
      throw new Error(error.message || 'Logout failed')
    }
  },

  async getMe() {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`${API_URL}/me`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        credentials: 'include',
      })
      
      if (!response.ok) {
        throw new Error('Not authenticated')
      }
      
      return response.json()
    } catch (error: any) {
      throw new Error(error.message || 'Failed to get user')
    }
  },
}
