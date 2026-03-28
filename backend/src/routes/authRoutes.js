const express = require("express")
const {
  registerUser,
  loginUser,
  logoutUser,
  getMe,
} = require("../controllers/authController")
const { protect } = require("../middleware/authMiddleware")
const {
  validateRegister,
  validateLogin,
} = require("../middleware/validateMiddleware")

const router = express.Router()

/**
 * @route   POST /api/auth/register
 * @desc    Register a new user
 * @access  Public
 */
router.post("/register", validateRegister, registerUser)

/**
 * @route   POST /api/auth/login
 * @desc    Login user & get JWT token
 * @access  Public
 */
router.post("/login", validateLogin, loginUser)

/**
 * @route   POST /api/auth/logout
 * @desc    Logout user & blacklist token
 * @access  Private
 */
router.post("/logout", protect, logoutUser)

/**
 * @route   GET /api/auth/me
 * @desc    Get current logged in user
 * @access  Private
 */
router.get("/me", protect, getMe)

module.exports = router
