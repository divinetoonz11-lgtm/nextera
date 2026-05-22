const mongoose = require("mongoose");

const withdrawalSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    walletAddress: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      index: true,
    },

    incomeType: {
      type: String,
      enum: [
        "directIncome",
        "levelIncome",
        "roiIncome",
        "leadershipIncome",
        "achievementIncome",
      ],
      required: true,
      index: true,
    },

    amount: {
      type: Number,
      required: true,
      min: 10,
    },

    fee: {
      type: Number,
      default: 0,
      min: 0,
    },

    finalAmount: {
      type: Number,
      required: true,
      min: 0,
    },

    network: {
      type: String,
      enum: ["bsc", "ethereum", "polygon", "other"],
      default: "bsc",
    },

    status: {
      type: String,
      enum: ["pending", "approved", "rejected", "paid"],
      default: "pending",
      index: true,
    },

    txHash: {
      type: String,
      default: null,
      trim: true,
    },

    adminRemark: {
      type: String,
      default: "",
      trim: true,
    },

    requestedAt: {
      type: Date,
      default: Date.now,
    },

    approvedAt: {
      type: Date,
      default: null,
    },

    paidAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

withdrawalSchema.index({ userId: 1, status: 1, createdAt: -1 });
withdrawalSchema.index({ incomeType: 1, status: 1 });
withdrawalSchema.index({ walletAddress: 1, createdAt: -1 });

module.exports = mongoose.model("Withdrawal", withdrawalSchema);