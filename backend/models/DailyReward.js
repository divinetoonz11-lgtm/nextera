const mongoose = require("mongoose");

const dailyRewardSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    packageId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Package",
      required: true,
      index: true,
    },

    packageName: {
      type: String,
      required: true,
      trim: true,
    },

    packageAmount: {
      type: Number,
      required: true,
      min: 0,
    },

    rewardPercent: {
      type: Number,
      required: true,
      min: 0,
    },

    rewardAmount: {
      type: Number,
      required: true,
      min: 0,
    },

    totalRewardGiven: {
      type: Number,
      default: 0,
      min: 0,
    },

    maxRewardLimit: {
      type: Number,
      required: true,
      min: 0,
    },

    rewardDate: {
      type: Date,
      required: true,
      index: true,
    },

    status: {
      type: String,
      enum: ["pending", "credited", "stopped"],
      default: "credited",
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

dailyRewardSchema.index({
  userId: 1,
  rewardDate: -1,
});

dailyRewardSchema.index({
  status: 1,
  rewardDate: 1,
});

module.exports = mongoose.model(
  "DailyReward",
  dailyRewardSchema
);