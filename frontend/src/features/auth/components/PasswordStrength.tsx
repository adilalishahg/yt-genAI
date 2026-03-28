import { calculatePasswordStrength } from '../../../utils/passwordStrength'

interface PasswordStrengthProps {
  password: string
}

export const PasswordStrength = ({ password }: PasswordStrengthProps) => {
  if (!password) return null

  const strength = calculatePasswordStrength(password)

  return (
    <div className="password-strength">
      <div className="strength-bar">
        <div 
          className="strength-fill"
          style={{ 
            width: `${strength.percentage}%`,
            backgroundColor: strength.color 
          }}
        />
      </div>
      <span 
        className="strength-label"
        style={{ color: strength.color }}
      >
        {strength.label}
      </span>
    </div>
  )
}
