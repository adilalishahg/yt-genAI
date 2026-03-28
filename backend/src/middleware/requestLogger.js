const jwt = require("jsonwebtoken")

/**
 * @function requestLogger
 * @description Log request details including user info, IP, and location
 */
const requestLogger = (req, res, next) => {
  // Get IP address
  const ip =
    req.headers["x-forwarded-for"]?.split(",")[0] ||
    req.connection.remoteAddress ||
    req.socket.remoteAddress ||
    req.ip

  // Get user agent
  const userAgent = req.headers["user-agent"] || "Unknown"

  // Get device info
  const device = getDeviceInfo(userAgent)

  // Try to get user from token
  let userId = "Guest"
  let userEmail = "N/A"

  try {
    const token =
      req.headers.authorization?.split(" ")[1] || req.cookies?.token
    if (token) {
      const decoded = jwt.decode(token)
      if (decoded) {
        userId = decoded.id
        userEmail = decoded.email || "N/A"
      }
    }
  } catch (error) {
    // Token decode failed, continue as guest
  }

  // Log request details
  const logData = {
    timestamp: new Date().toISOString(),
    method: req.method,
    url: req.originalUrl,
    ip: ip,
    userId: userId,
    userEmail: userEmail,
    device: device,
    userAgent: userAgent,
  }

  console.log("📝 Request Log:", JSON.stringify(logData, null, 2))

  // Store in request object for later use
  req.requestInfo = logData

  next()
}

/**
 * @function getDeviceInfo
 * @description Extract device information from user agent
 * @param {string} userAgent - User agent string
 * @returns {Object} Device info
 */
const getDeviceInfo = (userAgent) => {
  const ua = userAgent.toLowerCase()

  let deviceType = "Desktop"
  let os = "Unknown"
  let browser = "Unknown"

  // Detect device type
  if (/mobile|android|iphone|ipad|ipod/.test(ua)) {
    deviceType = "Mobile"
  } else if (/tablet|ipad/.test(ua)) {
    deviceType = "Tablet"
  }

  // Detect OS
  if (/windows/.test(ua)) os = "Windows"
  else if (/mac/.test(ua)) os = "MacOS"
  else if (/linux/.test(ua)) os = "Linux"
  else if (/android/.test(ua)) os = "Android"
  else if (/iphone|ipad|ipod/.test(ua)) os = "iOS"

  // Detect browser
  if (/chrome/.test(ua) && !/edge/.test(ua)) browser = "Chrome"
  else if (/firefox/.test(ua)) browser = "Firefox"
  else if (/safari/.test(ua) && !/chrome/.test(ua)) browser = "Safari"
  else if (/edge/.test(ua)) browser = "Edge"
  else if (/opera|opr/.test(ua)) browser = "Opera"

  return {
    type: deviceType,
    os: os,
    browser: browser,
  }
}

module.exports = requestLogger
