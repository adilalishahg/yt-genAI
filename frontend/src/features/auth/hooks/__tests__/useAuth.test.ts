import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import { useAuth } from '../useAuth'
import * as authServiceModule from '../../services/authService'

// Mock react-router-dom
vi.mock('react-router-dom', () => ({
  useNavigate: () => vi.fn(),
}))

// Mock authService
vi.mock('../../services/authService', () => ({
  authService: {
    login: vi.fn(),
    register: vi.fn(),
  },
}))

describe('useAuth', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    if (typeof window !== 'undefined') {
      window.localStorage.clear()
    }
  })

  it('should initialize with empty error and not loading', () => {
    const { result } = renderHook(() => useAuth())
    
    expect(result.current.error).toBe('')
    expect(result.current.isLoading).toBe(false)
  })

  it('should handle successful login', async () => {
    const mockResponse = {
      success: true,
      token: 'test-token',
      user: { id: '1', email: 'test@test.com' },
    }
    
    vi.spyOn(authServiceModule.authService, 'login').mockResolvedValue(mockResponse)
    
    const { result } = renderHook(() => useAuth())
    
    const loginResult = await result.current.login({
      email: 'test@test.com',
      password: 'password123',
    })
    
    await waitFor(() => {
      expect(loginResult.success).toBe(true)
      expect(result.current.error).toBe('')
    })
  })

  it('should handle login failure', async () => {
    const mockResponse = {
      success: false,
      message: 'Invalid credentials',
    }
    
    vi.spyOn(authServiceModule.authService, 'login').mockResolvedValue(mockResponse)
    
    const { result } = renderHook(() => useAuth())
    
    const loginResult = await result.current.login({
      email: 'test@test.com',
      password: 'wrong',
    })
    
    await waitFor(() => {
      expect(loginResult.success).toBe(false)
      expect(result.current.error).toBe('Invalid credentials')
    })
  })

  it('should clear error', () => {
    const { result } = renderHook(() => useAuth())
    
    result.current.clearError()
    
    expect(result.current.error).toBe('')
  })
})
