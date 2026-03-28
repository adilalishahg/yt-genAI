const redis = require("redis")

let redisClient = null

/**
 * @function connectRedis
 * @description Connect to Redis server
 */
const connectRedis = async () => {
  try {
    redisClient = redis.createClient({
      url: process.env.REDIS_URL || "redis://localhost:6379",
      socket: {
        reconnectStrategy: false, // Disable auto-reconnect
      },
    })

    redisClient.on("error", (err) => {
      // Silently handle errors, don't spam console
    })

    redisClient.on("connect", () => {
      console.log("✅ Redis Connected")
    })

    await redisClient.connect()
  } catch (error) {
    console.log("⚠️  Redis not available - using MongoDB fallback")
    redisClient = null
  }
}

/**
 * @function getRedisClient
 * @description Get Redis client instance
 * @returns {Object} Redis client
 */
const getRedisClient = () => {
  return redisClient
}

/**
 * @function isRedisConnected
 * @description Check if Redis is connected
 * @returns {boolean} Connection status
 */
const isRedisConnected = () => {
  return redisClient && redisClient.isOpen
}

module.exports = {
  connectRedis,
  getRedisClient,
  isRedisConnected,
}
