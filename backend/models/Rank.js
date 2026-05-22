const mongoose = require("mongoose");

const rankSchema = new mongoose.Schema(
  {
    rankKey: {
      type: String,
      enum: [
        "manager",
        "director",
        "crown_director",
        "global_ambassador",
        "presidential_crown",
      ],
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

    requiredVolume: {
      type: Number,
      required: true,
      min: 0,
      index: true,
    },

    monthlyLeadershipReward: {
      type: Number,
      required: true,
      min: 0,
    },

    rewardCurrency: {
      type: String,
      enum: ["USD", "USDT"],
      default: "USDT",
    },

    benefits: {
      type: [String],
      default: [],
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

rankSchema.index({ isActive: 1, requiredVolume: 1 });

module.exports = mongoose.model("Rank", rankSchema);