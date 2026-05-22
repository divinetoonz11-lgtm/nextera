const mongoose = require("mongoose");

const userActivitySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    walletAddress: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      index: true,
    },

    activityType: {
      type: String,
      enum: [
        "wallet_login",
        "package_purchase",
        "direct_income",
        "level_income",
        "roi_income",
        "withdrawal_request",
        "withdrawal_approved",
        "rank_achieved",
        "reward_achieved",
        "kyc_submitted",
        "kyc_approved",
        "profile_update",
      ],
      required: true,
      index: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
      trim: true,
    },

    amount: {
      type: Number,
      default: 0,
      min: 0,
    },

    status: {
      type: String,
      enum: [
        "success",
        "pending",
        "failed",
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

    metadata: {
      type: Object,
      default: {},
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

userActivitySchema.index({
  userId: 1,
  createdAt: -1,
});

userActivitySchema.index({
  activityType: 1,
  status: 1,
});

module.exports = mongoose.model(
  "UserActivity",
  userActivitySchema
);