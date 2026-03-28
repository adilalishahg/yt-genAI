const User = require("../models/User")
const jwt = require("jsonwebtoken")
const { sendTokenResponse } = require("../utils/tokenUtils")
const {
  addTokenToBlacklist,
  cacheUserSession,
  clearUserSession,
} = require("../utils/redisUtils")

/**
 * @function registerUser
 * @description Register a new user
 * @route POST /api/auth/register
 * @access Public
 */
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body

    // Check if email or name already exists
    const existingUser = await User.findOne({ $or: [{ email }, { name }] })
    if (existingUser) {
      if (existingUser.email === email) {
        return res.status(400).json({ message: "Email already exists" })
      }
      if (existingUser.name === name) {
        return res.status(400).json({ message: "Username already taken" })
      }
    }

    const user = await User.create({ name, email, password })

    sendTokenResponse(user, 201, res)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

/**
 * @function loginUser
 * @description Login user with email and password
 * @route POST /api/auth/login
 * @access Public
 */
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body

    const user = await User.findOne({ email }).select("+password")

    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" })
    }

    // Verify password using matchPassword method
    const isMatch = await user.matchPassword(password)

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" })
    }

    // Cache user session in Redis
    await cacheUserSession(user._id.toString(), {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    })

    sendTokenResponse(user, 200, res)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

/**
 * @function logoutUser
 * @description Logout user and blacklist token
 * @route POST /api/auth/logout
 * @access Private
 */
const logoutUser = async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1] || req.cookies.token

    if (!token) {
      return res.status(401).json({ message: "No token provided" })
    }

    const decoded = jwt.decode(token)
    const expiresIn = decoded.exp - Math.floor(Date.now() / 1000)

    // Add token to blacklist (Redis or MongoDB)
    await addTokenToBlacklist(token, expiresIn)

    // Clear user session from Redis
    await clearUserSession(req.user._id.toString())

    // Clear cookie
    res.cookie("token", "none", {
      expires: new Date(Date.now() + 10 * 1000),
      httpOnly: true,
    })

    res.json({
      success: true,
      message: "Logged out successfully",
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

/**
 * @function getMe
 * @description Get current logged in user profile
 * @route GET /api/auth/me
 * @access Private
 */
const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
    res.json({
      success: true,
      user,
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

module.exports = {
  registerUser,
  loginUser,
  logoutUser,
  getMe,
}
