const mongoose = require("mongoose");

const incomeSettingSchema = new mongoose.Schema(
  {
    settingName: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      default: "default_income_settings",
    },

    directReferralPercent: {
      type: Number,
      default: 5,
      min: 0,
    },

    levelIncome: {
      level1: { type: Number, default: 2 },
      level2: { type: Number, default: 1 },
      level3: { type: Number, default: 0.5 },
      level4: { type: Number, default: 0.4 },
      level5: { type: Number, default: 0.3 },
      level6: { type: Number, default: 0.2 },
      level7: { type: Number, default: 0.2 },
      level8: { type: Number, default: 0.15 },
      level9: { type: Number, default: 0.15 },
      level10: { type: Number, default: 0.1 },
    },

    roiSettings: {
      starter: { type: Number, default: 0.16 },
      growth: { type: Number, default: 0.20 },
      professional: { type: Number, default: 0.27 },
      institutional: { type: Number, default: 0.33 },
      elite: { type: Number, default: 0.40 },
    },

    maxReturnMultiplier: {
      starter: { type: Number, default: 2 },
      growth: { type: Number, default: 2.2 },
      professional: { type: Number, default: 2.5 },
      institutional: { type: Number, default: 3 },
      elite: { type: Number, default: 3 },
    },

    withdrawalSettings: {
      minimumWithdrawal: { type: Number, default: 10 },
      withdrawalFeePercent: { type: Number, default: 0 },
      withdrawalEnabled: { type: Boolean, default: true },
    },

    incomeStatus: {
      directIncomeEnabled: { type: Boolean, default: true },
      levelIncomeEnabled: { type: Boolean, default: true },
      roiIncomeEnabled: { type: Boolean, default: true },
      leadershipIncomeEnabled: { type: Boolean, default: true },
      achievementIncomeEnabled: { type: Boolean, default: true },
    },

    effectiveFrom: {
      type: Date,
      default: Date.now,
      index: true,
    },

    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

incomeSettingSchema.index({
  isActive: 1,
  effectiveFrom: -1,
});

module.exports = mongoose.model("IncomeSetting", incomeSettingSchema);