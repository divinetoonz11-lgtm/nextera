const mongoose = require("mongoose");

const walletConnectRequestSchema = new mongoose.Schema(
  {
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
      required: true,
      index: true,
    },

    network: {
      type: String,
      enum: [
        "bsc",
        "ethereum",
        "polygon",
      ],
      default: "bsc",
      index: true,
    },

    nonce: {
      type: String,
      required: true,
      trim: true,
      unique: true,
      index: true,
    },

    signature: {
      type: String,
      default: "",
      trim: true,
    },

    loginStatus: {
      type: String,
      enum: [
        "pending",
        "verified",
        "failed",
        "expired",
      ],
      default: "pending",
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

    expiresAt: {
      type: Date,
      required: true,
      index: true,
    },

    verifiedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

walletConnectRequestSchema.index({
  walletAddress: 1,
  loginStatus: 1,
});

walletConnectRequestSchema.index({
  nonce: 1,
  expiresAt: 1,
});

module.exports = mongoose.model(
  "WalletConnectRequest",
  walletConnectRequestSchema
);