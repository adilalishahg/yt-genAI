const jwt = require("jsonwebtoken")
const User = require("../models/User")
const { isTokenBlacklisted, getUserSession } = require("../utils/redisUtils")

/**
 * @function protect
 * @description Protect routes - verify JWT token
 * @access Private
 */
const protect = async (req, res, next) => {
  let token

  try {
    // Check for token in Authorization header or cookie
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1]
    } else if (req.cookies.token) {
      token = req.cookies.token
    }

    if (!token) {
      return res.status(401).json({ message: "Not authorized, no token" })
    }

    // Check if token is blacklisted (Redis or MongoDB)
    const blacklisted = await isTokenBlacklisted(token)
    if (blacklisted) {
      return res.status(401).json({ message: "Token has been revoked" })
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    // Try to get user from Redis cache first
    let user = await getUserSession(decoded.id)

    if (!user) {
      // If not in cache, get from database
      user = await User.findById(decoded.id).select("-password")
      if (!user) {
        return res
          .status(401)
          .json({ message: "Not authorized, user not found" })
      }
    }

    req.user = user
    next()
  } catch (error) {
    console.error(error)
    res.status(401).json({ message: "Not authorized, token failed" })
  }
}

/**
 * @function admin
 * @description Admin role authorization
 * @access Private/Admin
 */
const admin = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next()
  } else {
    res.status(403).json({ message: "Not authorized as admin" })
  }
}

module.exports = { protect, admin }
