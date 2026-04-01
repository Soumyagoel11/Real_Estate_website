import api from './api'

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'

function mapUser(u) {
  return {
    _id: String(u.id),
    id: u.id,
    name: u.name,
    email: u.email,
    role: u.role,
  }
}

async function loginWithPassword(email, password) {
  const params = new URLSearchParams()
  params.append('username', email)
  params.append('password', password)
  const response = await api.post('/login', params, {
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
  })
  const accessToken = response.data.access_token
  if (!accessToken) throw new Error('No access token returned')
  localStorage.setItem('token', accessToken)
  const meResponse = await api.get('/me')
  return { token: accessToken, user: mapUser(meResponse.data) }
}

export const authService = {
  async login(email, password) {
    if (USE_MOCK) {
      if (email && password) {
        return {
          token: 'mock-jwt-token',
          user: { _id: '1', name: 'Demo User', email, role: 'buyer' },
        }
      }
      throw new Error('Invalid credentials')
    }
    return loginWithPassword(email, password)
  },

  async register(userData) {
    if (USE_MOCK) {
      return {
        token: 'mock-jwt-token',
        user: { _id: Date.now().toString(), ...userData, role: 'buyer' },
      }
    }
    const { phone: _phone, confirmPassword: _cp, ...rest } = userData
    await api.post('/register', {
      name: rest.name,
      email: rest.email,
      password: rest.password,
      role: rest.role || 'buyer',
    })
    return loginWithPassword(rest.email, rest.password)
  },

  async getCurrentUser() {
    if (USE_MOCK) {
      const token = localStorage.getItem('token')
      if (token) {
        return {
          user: { _id: '1', name: 'Demo User', email: 'demo@example.com', role: 'buyer' },
        }
      }
      throw new Error('Not authenticated')
    }
    const response = await api.get('/me')
    return { user: mapUser(response.data) }
  },

  async updateProfile(userData) {
    if (USE_MOCK) return { user: userData }
    const response = await api.put('/auth/profile', userData)
    return response.data
  },

  async changePassword(currentPassword, newPassword) {
    if (USE_MOCK) return { success: true }
    const response = await api.put('/auth/password', { currentPassword, newPassword })
    return response.data
  },
}
