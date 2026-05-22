const mongoose = require("mongoose");

const referralIncomeSchema = new mongoose.Schema(
  {
    receiverUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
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

    level: {
      type: Number,
      required: true,
      min: 1,
      max: 10,
      index: true,
    },

    incomePercent: {
      type: Number,
      required: true,
      min: 0,
    },

    packageAmount: {
      type: Number,
      required: true,
      min: 0,
    },

    incomeAmount: {
      type: Number,
      required: true,
      min: 0,
    },

    incomeType: {
      type: String,
      enum: ["direct", "level"],
      required: true,
      index: true,
    },

    status: {
      type: String,
      enum: ["pending", "paid", "cancelled"],
      default: "paid",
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

referralIncomeSchema.index({
  receiverUserId: 1,
  createdAt: -1,
});

referralIncomeSchema.index({
  sourceUserId: 1,
  level: 1,
});

module.exports = mongoose.model(
  "ReferralIncome",
  referralIncomeSchema
);