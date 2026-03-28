import { usePasswordToggle } from '../hooks/usePasswordToggle'

interface PasswordInputProps {
  name: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  onBlur: (e: React.FocusEvent<HTMLInputElement>) => void
  placeholder: string
  disabled?: boolean
  hasError?: boolean
  errorMessage?: string
  showStrength?: boolean
  strengthIndicator?: React.ReactNode
}

export const PasswordInput = ({
  name,
  value,
  onChange,
  onBlur,
  placeholder,
  disabled = false,
  hasError = false,
  errorMessage,
  showStrength = false,
  strengthIndicator,
}: PasswordInputProps) => {
  const { inputType, showPassword, togglePassword } = usePasswordToggle()

  return (
    <>
      <div className="password-input-wrapper">
        <input
          type={inputType}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          disabled={disabled}
          className={hasError ? 'error' : ''}
        />
        <button
          type="button"
          className="password-toggle"
          onClick={togglePassword}
          aria-label={showPassword ? "Hide password" : "Show password"}
        >
          {showPassword ? '👁️' : '👁️‍🗨️'}
        </button>
      </div>
      {errorMessage && <span className="field-error">{errorMessage}</span>}
      {showStrength && strengthIndicator}
    </>
  )
}
