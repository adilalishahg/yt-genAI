require("dotenv").config()
const app = require("./src/app")
const connectDB = require("./src/config/db")
const { connectRedis } = require("./src/config/redis")

/**
 * Server Configuration
 */
const PORT = process.env.PORT || 5000

/**
 * Initialize Database Connection
 */
connectDB()

/**
 * Initialize Redis Connection
 */
connectRedis()

/**
 * Start Express Server
 */
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`)
  console.log(`📝 Environment: ${process.env.NODE_ENV}`)
})
