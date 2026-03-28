const User = require("../models/User")

/**
 * @function getUsers
 * @description Get all users
 * @route GET /api/users
 * @access Private/Admin
 */
const getUsers = async (req, res) => {
  try {
    const users = await User.find({}).select("-password")
    res.json({
      success: true,
      count: users.length,
      users,
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

/**
 * @function getUserById
 * @description Get single user by ID
 * @route GET /api/users/:id
 * @access Private
 */
const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password")
    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }
    res.json({
      success: true,
      user,
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

/**
 * @function updateUser
 * @description Update user information
 * @route PUT /api/users/:id
 * @access Private
 */
const updateUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }

    // Check if email or name is being updated and already exists
    const checkFields = []
    if (req.body.email && req.body.email !== user.email) {
      checkFields.push({ email: req.body.email })
    }
    if (req.body.name && req.body.name !== user.name) {
      checkFields.push({ name: req.body.name })
    }

    if (checkFields.length > 0) {
      const existingUser = await User.findOne({ $or: checkFields })
      if (existingUser) {
        if (existingUser.email === req.body.email) {
          return res.status(400).json({ message: "Email already exists" })
        }
        if (existingUser.name === req.body.name) {
          return res.status(400).json({ message: "Username already taken" })
        }
      }
    }

    user.name = req.body.name || user.name
    user.email = req.body.email || user.email
    if (req.body.password) {
      user.password = req.body.password
    }
    if (req.body.role) {
      user.role = req.body.role
    }

    const updatedUser = await user.save()
    res.json({
      success: true,
      user: {
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role,
      },
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

/**
 * @function deleteUser
 * @description Delete user account
 * @route DELETE /api/users/:id
 * @access Private/Admin
 */
const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }

    await user.deleteOne()
    res.json({
      success: true,
      message: "User removed successfully",
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

module.exports = {
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
}
