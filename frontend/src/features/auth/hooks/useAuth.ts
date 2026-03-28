import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { authService } from '../services/authService'
import type { LoginFormValues, RegisterFormValues } from '../schemas/authSchemas'

export const useAuth = () => {
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()

  const login = async (values: LoginFormValues) => {
    setError('')
    setIsLoading(true)
    
    try {
      const response = await authService.login(values)
      
      if (response.success) {
        localStorage.setItem('token', response.token)
        localStorage.setItem('user', JSON.stringify(response.user))
        navigate('/dashboard')
        return { success: true }
      } else {
        setError(response.message || 'Login failed')
        return { success: false, error: response.message }
      }
    } catch (err: any) {
      const errorMsg = err.message || 'Invalid credentials'
      setError(errorMsg)
      return { success: false, error: errorMsg }
    } finally {
      setIsLoading(false)
    }
  }

  const register = async (values: Omit<RegisterFormValues, 'confirmPassword'>) => {
    setError('')
    setIsLoading(true)
    
    try {
      const response = await authService.register(values)
      
      if (response.success) {
        localStorage.setItem('token', response.token)
        localStorage.setItem('user', JSON.stringify(response.user))
        navigate('/dashboard')
        return { success: true }
      } else {
        setError(response.message || 'Registration failed')
        return { success: false, error: response.message }
      }
    } catch (err: any) {
      const errorMsg = err.message || 'Registration failed'
      setError(errorMsg)
      return { success: false, error: errorMsg }
    } finally {
      setIsLoading(false)
    }
  }

  const clearError = () => setError('')

  return {
    error,
    isLoading,
    login,
    register,
    clearError,
  }
}
