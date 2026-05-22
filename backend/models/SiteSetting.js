const mongoose = require("mongoose");

const siteSettingSchema = new mongoose.Schema(
  {
    siteName: {
      type: String,
      default: "Nextera",
      trim: true,
    },

    siteLogo: {
      type: String,
      default: "",
      trim: true,
    },

    favicon: {
      type: String,
      default: "",
      trim: true,
    },

    supportEmail: {
      type: String,
      default: "",
      trim: true,
      lowercase: true,
    },

    supportTelegram: {
      type: String,
      default: "",
      trim: true,
    },

    supportWhatsapp: {
      type: String,
      default: "",
      trim: true,
    },

    maintenanceMode: {
      type: Boolean,
      default: false,
      index: true,
    },

    registrationEnabled: {
      type: Boolean,
      default: true,
    },

    walletLoginEnabled: {
      type: Boolean,
      default: true,
    },

    withdrawalEnabled: {
      type: Boolean,
      default: true,
    },

    depositEnabled: {
      type: Boolean,
      default: true,
    },

    kycRequired: {
      type: Boolean,
      default: false,
    },

    defaultNetwork: {
      type: String,
      enum: [
        "bsc",
        "ethereum",
        "polygon",
      ],
      default: "bsc",
    },

    defaultCurrency: {
      type: String,
      enum: [
        "USDT",
        "BNB",
        "ETH",
      ],
      default: "USDT",
    },

    minimumWithdrawal: {
      type: Number,
      default: 10,
      min: 0,
    },

    withdrawalFeePercent: {
      type: Number,
      default: 0,
      min: 0,
    },

    announcementText: {
      type: String,
      default: "",
      trim: true,
    },

    createdBy: {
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

siteSettingSchema.index({
  maintenanceMode: 1,
});

module.exports = mongoose.model(
  "SiteSetting",
  siteSettingSchema
);