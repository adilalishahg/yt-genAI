import { describe, it, expect } from 'vitest'
import { calculatePasswordStrength } from '../passwordStrength'

describe('calculatePasswordStrength', () => {
  it('should return empty for empty password', () => {
    const result = calculatePasswordStrength('')
    expect(result.label).toBe('')
    expect(result.percentage).toBe(0)
    expect(result.score).toBe(0)
  })

  it('should return very weak for short password', () => {
    const result = calculatePasswordStrength('abc')
    expect(result.label).toBe('Very Weak')
    expect(result.percentage).toBe(20)
    expect(result.score).toBe(0)
  })

  it('should return fair for medium password', () => {
    const result = calculatePasswordStrength('Abcd1234')
    expect(result.label).toBe('Fair')
    expect(result.percentage).toBe(60)
    expect(result.score).toBe(2)
  })

  it('should return strong for complex password', () => {
    const result = calculatePasswordStrength('Abcd1234!@#$')
    expect(result.label).toBe('Strong')
    expect(result.percentage).toBe(100)
    expect(result.score).toBe(4)
  })

  it('should return good for password with uppercase, lowercase, and numbers', () => {
    const result = calculatePasswordStrength('Abcdefgh123')
    expect(result.label).toBe('Good')
    expect(result.percentage).toBe(80)
  })

  it('should handle very weak password with only lowercase', () => {
    const result = calculatePasswordStrength('abcdefgh')
    expect(result.label).toBe('Very Weak')
    expect(result.percentage).toBe(20)
  })
})
