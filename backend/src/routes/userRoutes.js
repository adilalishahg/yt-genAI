const express = require("express")
const {
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
} = require("../controllers/userController")
const { protect, admin } = require("../middleware/authMiddleware")
const { validateUpdateUser } = require("../middleware/validateMiddleware")

const router = express.Router()

/**
 * @route   GET /api/users
 * @desc    Get all users
 * @access  Private/Admin
 */
router.get("/", protect, admin, getUsers)

/**
 * @route   GET /api/users/:id
 * @desc    Get user by ID
 * @access  Private
 */
router.get("/:id", protect, getUserById)

/**
 * @route   PUT /api/users/:id
 * @desc    Update user profile
 * @access  Private
 */
router.put("/:id", protect, validateUpdateUser, updateUser)

/**
 * @route   DELETE /api/users/:id
 * @desc    Delete user
 * @access  Private/Admin
 */
router.delete("/:id", protect, admin, deleteUser)

module.exports = router
