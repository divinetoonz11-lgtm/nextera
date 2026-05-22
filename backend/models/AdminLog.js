const mongoose = require("mongoose");

const adminLogSchema = new mongoose.Schema(
  {
    adminId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    action: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },

    module: {
      type: String,
      enum: [
        "user",
        "withdrawal",
        "deposit",
        "income",
        "rank",
        "reward",
        "kyc",
        "support",
        "settings",
        "system",
      ],
      required: true,
      index: true,
    },

    targetUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
      index: true,
    },

    targetWalletAddress: {
      type: String,
      default: "",
      lowercase: true,
      trim: true,
      index: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    oldData: {
      type: Object,
      default: {},
    },

    newData: {
      type: Object,
      default: {},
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

    status: {
      type: String,
      enum: ["success", "failed"],
      default: "success",
      index: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

adminLogSchema.index({
  adminId: 1,
  createdAt: -1,
});

adminLogSchema.index({
  module: 1,
  action: 1,
});

module.exports = mongoose.model(
  "AdminLog",
  adminLogSchema
);