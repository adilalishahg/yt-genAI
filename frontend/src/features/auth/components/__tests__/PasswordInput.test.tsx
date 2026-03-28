import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { PasswordInput } from '../PasswordInput'

describe('PasswordInput', () => {
  const mockProps = {
    name: 'password',
    value: '',
    onChange: vi.fn(),
    onBlur: vi.fn(),
    placeholder: 'Enter password',
  }

  it('should render password input', () => {
    render(<PasswordInput {...mockProps} />)
    
    const input = screen.getByPlaceholderText('Enter password')
    expect(input).toBeDefined()
    expect(input.getAttribute('type')).toBe('password')
  })

  it('should toggle password visibility', () => {
    render(<PasswordInput {...mockProps} />)
    
    const input = screen.getByPlaceholderText('Enter password')
    const toggleButton = screen.getByRole('button')
    
    expect(input.getAttribute('type')).toBe('password')
    
    fireEvent.click(toggleButton)
    
    expect(input.getAttribute('type')).toBe('text')
    
    fireEvent.click(toggleButton)
    
    expect(input.getAttribute('type')).toBe('password')
  })

  it('should display error message', () => {
    render(
      <PasswordInput
        {...mockProps}
        hasError={true}
        errorMessage="Password is required"
      />
    )
    
    const errorElement = screen.getByText('Password is required')
    expect(errorElement).toBeDefined()
  })

  it('should show strength indicator when enabled', () => {
    const strengthIndicator = <div>Strength: Weak</div>
    
    render(
      <PasswordInput
        {...mockProps}
        showStrength={true}
        strengthIndicator={strengthIndicator}
      />
    )
    
    const strengthElement = screen.getByText('Strength: Weak')
    expect(strengthElement).toBeDefined()
  })

  it('should call onChange when input changes', () => {
    render(<PasswordInput {...mockProps} />)
    
    const input = screen.getByPlaceholderText('Enter password')
    fireEvent.change(input, { target: { value: 'newpassword' } })
    
    expect(mockProps.onChange).toHaveBeenCalled()
  })

  it('should call onBlur when input loses focus', () => {
    render(<PasswordInput {...mockProps} />)
    
    const input = screen.getByPlaceholderText('Enter password')
    fireEvent.blur(input)
    
    expect(mockProps.onBlur).toHaveBeenCalled()
  })

  it('should be disabled when disabled prop is true', () => {
    render(<PasswordInput {...mockProps} disabled={true} />)
    
    const input = screen.getByPlaceholderText('Enter password')
    expect(input.hasAttribute('disabled')).toBe(true)
  })
})
