const jwt = require("jsonwebtoken")
const RequestLog = require("../models/RequestLog")

/**
 * @function advancedLogger
 * @description Advanced request logger that saves to database
 */
const advancedLogger = (req, res, next) => {
  const startTime = Date.now()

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
  let userId = null
  let userEmail = "Guest"

  try {
    const token =
      req.headers.authorization?.split(" ")[1] || req.cookies?.token
    if (token) {
      const decoded = jwt.decode(token)
      if (decoded) {
        userId = decoded.id
        userEmail = decoded.email || "Guest"
      }
    }
  } catch (error) {
    // Token decode failed, continue as guest
  }

  // Override res.json to capture response
  const originalJson = res.json.bind(res)
  res.json = function (data) {
    const responseTime = Date.now() - startTime

    // Save log to database (async, don't wait)
    saveRequestLog({
      userId,
      userEmail,
      method: req.method,
      url: req.originalUrl,
      ip,
      device,
      userAgent,
      statusCode: res.statusCode,
      responseTime,
    })

    // Console log
    console.log(
      `📊 ${req.method} ${req.originalUrl} | User: ${userEmail} | IP: ${ip} | ${device.type} (${device.os}) | ${responseTime}ms | Status: ${res.statusCode}`
    )

    return originalJson(data)
  }

  next()
}

/**
 * @function getDeviceInfo
 * @description Extract device information from user agent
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

/**
 * @function saveRequestLog
 * @description Save request log to database
 */
const saveRequestLog = async (logData) => {
  try {
    await RequestLog.create(logData)
  } catch (error) {
    console.error("Error saving request log:", error.message)
  }
}

module.exports = advancedLogger
