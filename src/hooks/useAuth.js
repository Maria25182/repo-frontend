import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { authService } from '../services/api'
import useAuthStore from '../store/authStore'
export function useAuth() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const navigate = useNavigate()
  const { login, logout } = useAuthStore()
  const handleLogin = async (credentials) => {
    setLoading(true); setError(null)
    try { const { data } = await authService.login(credentials); login(data.access_token, data.user); navigate('/dashboard') }
    catch (err) { setError(err.response?.data?.detail || 'Credenciales inválidas') }
    finally { setLoading(false) }
  }
  const handleRegister = async (userData) => {
    setLoading(true); setError(null)
    try { await authService.register(userData); navigate('/login') }
    catch (err) { setError(err.response?.data?.detail || 'Error al registrar usuario') }
    finally { setLoading(false) }
  }
  const handleLogout = () => { logout(); navigate('/login') }
  return { loading, error, handleLogin, handleRegister, handleLogout }
}
