/**
 * @function validateRegister
 * @description Validate registration input fields
 */
const validateRegister = (req, res, next) => {
  const { name, email, password } = req.body

  if (!name || !email || !password) {
    return res.status(400).json({
      message: "Please provide all required fields: name, email, password",
    })
  }

  if (name.trim() === "") {
    return res.status(400).json({ message: "Name cannot be empty" })
  }

  if (email.trim() === "") {
    return res.status(400).json({ message: "Email cannot be empty" })
  }

  if (password.trim() === "") {
    return res.status(400).json({ message: "Password cannot be empty" })
  }

  // Email format validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return res.status(400).json({ message: "Please provide a valid email" })
  }

  // Password length validation
  if (password.length < 6) {
    return res
      .status(400)
      .json({ message: "Password must be at least 6 characters" })
  }

  next()
}

/**
 * @function validateLogin
 * @description Validate login input fields
 */
const validateLogin = (req, res, next) => {
  const { email, password } = req.body

  if (!email || !password) {
    return res.status(400).json({
      message: "Please provide email and password",
    })
  }

  if (email.trim() === "") {
    return res.status(400).json({ message: "Email cannot be empty" })
  }

  if (password.trim() === "") {
    return res.status(400).json({ message: "Password cannot be empty" })
  }

  next()
}

/**
 * @function validateUpdateUser
 * @description Validate user update input fields
 */
const validateUpdateUser = (req, res, next) => {
  const { name, email, password } = req.body

  // At least one field should be provided
  if (!name && !email && !password) {
    return res.status(400).json({
      message: "Please provide at least one field to update",
    })
  }

  // Validate name if provided
  if (name !== undefined && name.trim() === "") {
    return res.status(400).json({ message: "Name cannot be empty" })
  }

  // Validate email if provided
  if (email !== undefined) {
    if (email.trim() === "") {
      return res.status(400).json({ message: "Email cannot be empty" })
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: "Please provide a valid email" })
    }
  }

  // Validate password if provided
  if (password !== undefined) {
    if (password.trim() === "") {
      return res.status(400).json({ message: "Password cannot be empty" })
    }
    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: "Password must be at least 6 characters" })
    }
  }

  next()
}

module.exports = {
  validateRegister,
  validateLogin,
  validateUpdateUser,
}
