import { apiRequest } from './api'

interface LoginResponse {
  success: boolean
  message: string
  token: string
  user: {
    id: string
    name: string
    email: string
  }
}

export async function loginUser(email: string, password: string) {
  const data = await apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  }) as LoginResponse

  localStorage.setItem('forma_token', data.token)

  return data
}