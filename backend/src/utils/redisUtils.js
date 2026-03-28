const { getRedisClient, isRedisConnected } = require("../config/redis")
const BlacklistedToken = require("../models/BlacklistedToken")

/**
 * @function addTokenToBlacklist
 * @description Add token to blacklist (Redis or MongoDB fallback)
 * @param {string} token - JWT token
 * @param {number} expiresIn - Expiry time in seconds
 */
const addTokenToBlacklist = async (token, expiresIn) => {
  try {
    if (isRedisConnected()) {
      // Use Redis
      const redisClient = getRedisClient()
      await redisClient.setEx(`blacklist:${token}`, expiresIn, "true")
    } else {
      // Fallback to MongoDB
      const expiresAt = new Date(Date.now() + expiresIn * 1000)
      await BlacklistedToken.create({ token, expiresAt })
    }
  } catch (error) {
    console.error("Error adding token to blacklist:", error)
    throw error
  }
}

/**
 * @function isTokenBlacklisted
 * @description Check if token is blacklisted (Redis or MongoDB fallback)
 * @param {string} token - JWT token
 * @returns {Promise<boolean>} True if blacklisted
 */
const isTokenBlacklisted = async (token) => {
  try {
    if (isRedisConnected()) {
      // Check Redis
      const redisClient = getRedisClient()
      const result = await redisClient.get(`blacklist:${token}`)
      return result !== null
    } else {
      // Fallback to MongoDB
      const blacklisted = await BlacklistedToken.findOne({ token })
      return blacklisted !== null
    }
  } catch (error) {
    console.error("Error checking token blacklist:", error)
    return false
  }
}

/**
 * @function cacheUserSession
 * @description Cache user session data in Redis
 * @param {string} userId - User ID
 * @param {Object} userData - User data to cache
 * @param {number} expiresIn - Expiry time in seconds
 */
const cacheUserSession = async (userId, userData, expiresIn = 3600) => {
  try {
    if (isRedisConnected()) {
      const redisClient = getRedisClient()
      await redisClient.setEx(
        `session:${userId}`,
        expiresIn,
        JSON.stringify(userData)
      )
    }
  } catch (error) {
    console.error("Error caching user session:", error)
  }
}

/**
 * @function getUserSession
 * @description Get cached user session from Redis
 * @param {string} userId - User ID
 * @returns {Promise<Object|null>} User data or null
 */
const getUserSession = async (userId) => {
  try {
    if (isRedisConnected()) {
      const redisClient = getRedisClient()
      const data = await redisClient.get(`session:${userId}`)
      return data ? JSON.parse(data) : null
    }
    return null
  } catch (error) {
    console.error("Error getting user session:", error)
    return null
  }
}

/**
 * @function clearUserSession
 * @description Clear user session from Redis
 * @param {string} userId - User ID
 */
const clearUserSession = async (userId) => {
  try {
    if (isRedisConnected()) {
      const redisClient = getRedisClient()
      await redisClient.del(`session:${userId}`)
    }
  } catch (error) {
    console.error("Error clearing user session:", error)
  }
}

module.exports = {
  addTokenToBlacklist,
  isTokenBlacklisted,
  cacheUserSession,
  getUserSession,
  clearUserSession,
}
