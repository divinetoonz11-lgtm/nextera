const mongoose = require("mongoose");

const packageSchema = new mongoose.Schema(
  {
    packageKey: {
      type: String,
      enum: ["starter", "growth", "professional", "institutional", "elite"],
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    entryAmount: {
      type: Number,
      required: true,
      min: 0,
    },

    dailyRewardPercent: {
      type: Number,
      required: true,
      min: 0,
    },

    monthlyApproxPercent: {
      type: Number,
      required: true,
      min: 0,
    },

    maxReturnMultiplier: {
      type: Number,
      required: true,
      min: 0,
    },

    directReferralPercent: {
      type: Number,
      default: 5,
      min: 0,
    },

    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },

    sortOrder: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

packageSchema.index({ isActive: 1, sortOrder: 1 });

module.exports = mongoose.model("Package", packageSchema);