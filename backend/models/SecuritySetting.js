const mongoose = require("mongoose");

const securitySettingSchema = new mongoose.Schema(
  {
    walletLoginEnabled: {
      type: Boolean,
      default: true,
    },

    multipleSessionAllowed: {
      type: Boolean,
      default: false,
    },

    kycRequiredForWithdrawal: {
      type: Boolean,
      default: true,
    },

    minimumWithdrawal: {
      type: Number,
      default: 10,
      min: 0,
    },

    maximumWithdrawal: {
      type: Number,
      default: 100000,
      min: 0,
    },

    withdrawalCooldownHours: {
      type: Number,
      default: 24,
      min: 0,
    },

    maxLoginAttempts: {
      type: Number,
      default: 5,
      min: 1,
    },

    ipBlockEnabled: {
      type: Boolean,
      default: true,
    },

    apiRateLimitEnabled: {
      type: Boolean,
      default: true,
    },

    maintenanceMode: {
      type: Boolean,
      default: false,
      index: true,
    },

    allowedNetworks: {
      type: [String],
      default: ["bsc"],
    },

    allowedWallets: {
      type: [String],
      default: [
        "metamask",
        "trustwallet",
        "safepal",
        "walletconnect",
      ],
    },

    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

module.exports = mongoose.model(
  "SecuritySetting",
  securitySettingSchema
);