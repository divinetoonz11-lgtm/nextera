const mongoose = require("mongoose");

const rewardSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    rewardType: {
      type: String,
      enum: [
        "macbook",
        "dubai_trip",
        "luxury_bike",
        "car_fund",
        "mercedes",
        "villa_fund",
      ],
      required: true,
      index: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    requiredBusinessVolume: {
      type: Number,
      required: true,
      min: 0,
      index: true,
    },

    achievedVolume: {
      type: Number,
      default: 0,
      min: 0,
    },

    rewardValue: {
      type: Number,
      default: 0,
      min: 0,
    },

    currency: {
      type: String,
      enum: ["USD", "USDT"],
      default: "USDT",
    },

    status: {
      type: String,
      enum: [
        "pending",
        "qualified",
        "approved",
        "delivered",
        "rejected",
      ],
      default: "pending",
      index: true,
    },

    achievedAt: {
      type: Date,
      default: null,
    },

    deliveredAt: {
      type: Date,
      default: null,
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

rewardSchema.index({
  userId: 1,
  status: 1,
});

rewardSchema.index({
  rewardType: 1,
  requiredBusinessVolume: 1,
});

module.exports = mongoose.model("Reward", rewardSchema);