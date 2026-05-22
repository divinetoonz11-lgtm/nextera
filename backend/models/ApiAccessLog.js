const mongoose = require("mongoose");

const apiAccessLogSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
      index: true,
    },

    walletAddress: {
      type: String,
      default: "",
      lowercase: true,
      trim: true,
      index: true,
    },

    apiName: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },

    endpoint: {
      type: String,
      required: true,
      trim: true,
    },

    method: {
      type: String,
      enum: [
        "GET",
        "POST",
        "PUT",
        "PATCH",
        "DELETE",
      ],
      required: true,
      index: true,
    },

    requestPayload: {
      type: Object,
      default: {},
    },

    responsePayload: {
      type: Object,
      default: {},
    },

    responseCode: {
      type: Number,
      default: 200,
      index: true,
    },

    status: {
      type: String,
      enum: [
        "success",
        "failed",
        "blocked",
      ],
      default: "success",
      index: true,
    },

    ipAddress: {
      type: String,
      default: "",
      trim: true,
    },

    userAgent: {
      type: String,
      default: "",
      trim: true,
    },

    executionTimeMs: {
      type: Number,
      default: 0,
      min: 0,
    },

    errorMessage: {
      type: String,
      default: "",
      trim: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

apiAccessLogSchema.index({
  apiName: 1,
  createdAt: -1,
});

apiAccessLogSchema.index({
  userId: 1,
  status: 1,
});

module.exports = mongoose.model(
  "ApiAccessLog",
  apiAccessLogSchema
);