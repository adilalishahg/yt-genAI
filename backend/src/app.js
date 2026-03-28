const express = require("express")
const cors = require("cors")
const cookieParser = require("cookie-parser")
const authRoutes = require("./routes/authRoutes")
const userRoutes = require("./routes/userRoutes")
const advancedLogger = require("./middleware/advancedLogger")

const app = express()

/**
 * Middleware Configuration
 */
// Enable CORS for cross-origin requests
app.use(cors({
  origin: ['http://localhost:5174', 'http://localhost:5173'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}))

// Parse JSON request bodies
app.use(express.json())

// Parse cookies from request headers
app.use(cookieParser())

// Advanced request logger (tracks user, IP, device, etc.)
app.use(advancedLogger)

/**
 * API Routes
 */
// Authentication routes (register, login, logout)
app.use("/api/auth", authRoutes)

// User CRUD routes (admin operations)
app.use("/api/users", userRoutes)

/**
 * @route   GET /
 * @desc    API health check endpoint
 * @access  Public
 */
app.get("/", (req, res) => {
  res.json({ message: "API is running..." })
})

module.exports = app
