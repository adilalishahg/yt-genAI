const bcrypt = require("bcryptjs")

/**
 * @function hashPassword
 * @description Hash password using bcrypt
 * @param {string} password - Plain text password
 * @returns {Promise<string>} Hashed password
 */
const hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(10)
  return await bcrypt.hash(password, salt)
}

/**
 * @function comparePassword
 * @description Compare plain password with hashed password
 * @param {string} enteredPassword - Plain text password
 * @param {string} hashedPassword - Hashed password from database
 * @returns {Promise<boolean>} True if passwords match
 */
const comparePassword = async (enteredPassword, hashedPassword) => {
  return await bcrypt.compare(enteredPassword, hashedPassword)
}

module.exports = {
  hashPassword,
  comparePassword,
}
