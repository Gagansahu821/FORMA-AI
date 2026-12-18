import { apiRequest } from './api'

interface AuthResponse {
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
  }) as AuthResponse

  localStorage.setItem('forma_token', data.token)

  return data
}

export async function registerUser(
  name: string,
  email: string,
  password: string,
) {
  const data = await apiRequest('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name, email, password }),
  }) as AuthResponse

  localStorage.setItem('forma_token', data.token)

  return data
}