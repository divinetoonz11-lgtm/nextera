const mongoose = require("mongoose");

const walletSessionSchema = new mongoose.Schema(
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

    walletType: {
      type: String,
      enum: [
        "metamask",
        "trustwallet",
        "safepal",
        "walletconnect",
        "other",
      ],
      default: "other",
      index: true,
    },

    sessionToken: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      index: true,
    },

    loginStatus: {
      type: String,
      enum: [
        "active",
        "expired",
        "logout",
      ],
      default: "active",
      index: true,
    },

    loginIp: {
      type: String,
      default: "",
      trim: true,
    },

    userAgent: {
      type: String,
      default: "",
      trim: true,
    },

    device: {
      type: String,
      default: "",
      trim: true,
    },

    country: {
      type: String,
      default: "",
      trim: true,
    },

    expiresAt: {
      type: Date,
      required: true,
      index: true,
    },

    lastActiveAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

walletSessionSchema.index({
  walletAddress: 1,
  loginStatus: 1,
});

module.exports = mongoose.model(
  "WalletSession",
  walletSessionSchema
);