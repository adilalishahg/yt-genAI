const mongoose = require("mongoose")

const requestLogSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      default: null,
    },
    userEmail: {
      type: String,
      default: "Guest",
    },
    method: {
      type: String,
      required: true,
    },
    url: {
      type: String,
      required: true,
    },
    ip: {
      type: String,
      required: true,
    },
    device: {
      type: {
        type: String,
        default: "Desktop",
      },
      os: {
        type: String,
        default: "Unknown",
      },
      browser: {
        type: String,
        default: "Unknown",
      },
    },
    userAgent: {
      type: String,
      default: "Unknown",
    },
    statusCode: {
      type: Number,
      default: 200,
    },
    responseTime: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
)

// Index for faster queries
requestLogSchema.index({ userId: 1, createdAt: -1 })
requestLogSchema.index({ ip: 1, createdAt: -1 })

module.exports = mongoose.model("RequestLog", requestLogSchema)
