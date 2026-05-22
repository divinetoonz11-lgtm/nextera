const mongoose = require("mongoose");

const withdrawalSettingSchema = new mongoose.Schema(
  {
    currency: {
      type: String,
      enum: [
        "USDT",
        "BNB",
        "ETH",
        "TRX",
      ],
      default: "USDT",
      index: true,
    },

    network: {
      type: String,
      enum: [
        "bsc",
        "ethereum",
        "polygon",
        "tron",
      ],
      default: "bsc",
      index: true,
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

    withdrawalFeePercent: {
      type: Number,
      default: 0,
      min: 0,
    },

    withdrawalFeeFixed: {
      type: Number,
      default: 0,
      min: 0,
    },

    processingTimeHours: {
      type: Number,
      default: 24,
      min: 0,
    },

    withdrawalStatus: {
      type: String,
      enum: [
        "enabled",
        "disabled",
        "maintenance",
      ],
      default: "enabled",
      index: true,
    },

    allowedIncomeTypes: {
      type: [String],
      default: [
        "directIncome",
        "levelIncome",
        "roiIncome",
        "leadershipIncome",
        "achievementIncome",
      ],
    },

    dailyWithdrawalLimit: {
      type: Number,
      default: 50000,
      min: 0,
    },

    autoApprovalLimit: {
      type: Number,
      default: 0,
      min: 0,
    },

    kycRequired: {
      type: Boolean,
      default: true,
    },

    remarks: {
      type: String,
      default: "",
      trim: true,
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

withdrawalSettingSchema.index({
  currency: 1,
  network: 1,
});

module.exports = mongoose.model(
  "WithdrawalSetting",
  withdrawalSettingSchema
);