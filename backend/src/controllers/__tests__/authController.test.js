const { hashPassword, comparePassword } = require('../../utils/passwordUtils')

describe('Password Utils', () => {
  it('should hash password', async () => {
    const password = 'testpassword123'
    const hashed = await hashPassword(password)
    
    expect(hashed).toBeDefined()
    expect(hashed).not.toBe(password)
    expect(hashed.length).toBeGreaterThan(0)
  })

  it('should compare passwords correctly', async () => {
    const password = 'testpassword123'
    const hashed = await hashPassword(password)
    
    const isMatch = await comparePassword(password, hashed)
    expect(isMatch).toBe(true)
    
    const isNotMatch = await comparePassword('wrongpassword', hashed)
    expect(isNotMatch).toBe(false)
  })

  it('should not match different passwords', async () => {
    const password1 = 'password123'
    const password2 = 'password456'
    
    const hashed1 = await hashPassword(password1)
    const hashed2 = await hashPassword(password2)
    
    expect(hashed1).not.toBe(hashed2)
  })
})
