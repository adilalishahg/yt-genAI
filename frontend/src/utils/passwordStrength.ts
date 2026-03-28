export interface PasswordStrength {
  score: number // 0-4
  label: string
  color: string
  percentage: number
}

export const calculatePasswordStrength = (password: string): PasswordStrength => {
  let score = 0
  
  if (!password) {
    return { score: 0, label: '', color: '', percentage: 0 }
  }

  // Length check
  if (password.length >= 6) score++
  if (password.length >= 10) score++

  // Contains lowercase and uppercase
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++

  // Contains numbers
  if (/\d/.test(password)) score++

  // Contains special characters
  if (/[^A-Za-z0-9]/.test(password)) score++

  // Normalize score to 0-4
  const normalizedScore = Math.min(Math.floor(score / 1.25), 4)

  const strengthMap = {
    0: { label: 'Very Weak', color: '#d32f2f', percentage: 20 },
    1: { label: 'Weak', color: '#f57c00', percentage: 40 },
    2: { label: 'Fair', color: '#fbc02d', percentage: 60 },
    3: { label: 'Good', color: '#689f38', percentage: 80 },
    4: { label: 'Strong', color: '#388e3c', percentage: 100 },
  }

  return {
    score: normalizedScore,
    ...strengthMap[normalizedScore as keyof typeof strengthMap],
  }
}
