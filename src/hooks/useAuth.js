```typescript
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { authService } from '../services/api'
import useAuthStore from '../store/authStore'

interface AuthError {
  type: 'login' | 'register' | 'logout';
  message: string;
}

interface AuthHookResult {
  loading: boolean;
  error: AuthError | null;
  handleLogin: (credentials: any) => Promise<void>;
  handleRegister: (userData: any) => Promise<void>;
  handleLogout: () => void;
}

export function useAuth(): AuthHookResult {
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<AuthError | null>(null)
  const navigate = useNavigate()
  const { login, logout } = useAuthStore()

  const handleLogin = async (credentials: any): Promise<void> => {
    setLoading(true)
    setError(null)
    try { 
      const { data } = await authService.login(credentials)
      login(data.access_token, data.user)
      navigate('/dashboard')
    } catch (err: any) {
      const errorMessage = err.response?.data?.detail || 'Invalid credentials'
      setError({
        type: 'login',
        message: errorMessage
      })
    } finally {
      setLoading(false)
    }
  }

  const handleRegister = async (userData: any): Promise<void> => {
    setLoading(true)
    setError(null)
    try {
      await authService.register(userData)
      navigate('/login')
    } catch (err: any) {
      const errorMessage = err.response?.data?.detail || 'User registration failed'
      setError({
        type: 'register',
        message: errorMessage
      })
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = (): void => {
    try {
      logout()
      navigate('/login')
    } catch (err: any) {
      setError({
        type: 'logout',
        message: 'Logout failed'
      })
    }
  }

  return { loading, error, handleLogin, handleRegister, handleLogout }
}
```