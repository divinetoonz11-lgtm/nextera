const mongoose = require("mongoose");

const matchingBonusSchema = new mongoose.Schema(
  {
    receiverUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    receiverWalletAddress: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      index: true,
    },

    sourceUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    sourceWalletAddress: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      index: true,
    },

    sourceIncomeType: {
      type: String,
      enum: [
        "direct_income",
        "level_income",
        "roi_income",
      ],
      required: true,
      index: true,
    },

    matchingLevel: {
      type: Number,
      required: true,
      min: 1,
      max: 10,
      index: true,
    },

    matchingPercent: {
      type: Number,
      required: true,
      min: 0,
    },

    sourceIncomeAmount: {
      type: Number,
      required: true,
      min: 0,
    },

    bonusAmount: {
      type: Number,
      required: true,
      min: 0,
    },

    status: {
      type: String,
      enum: [
        "pending",
        "credited",
        "cancelled",
      ],
      default: "credited",
      index: true,
    },

    distributedAt: {
      type: Date,
      default: Date.now,
      index: true,
    },

    remarks: {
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

matchingBonusSchema.index({
  receiverUserId: 1,
  distributedAt: -1,
});

matchingBonusSchema.index({
  sourceUserId: 1,
  matchingLevel: 1,
});

module.exports = mongoose.model(
  "MatchingBonus",
  matchingBonusSchema
);