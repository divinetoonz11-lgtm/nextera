const mongoose = require("mongoose");

const walletTransactionSchema = new mongoose.Schema(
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

    transactionType: {
      type: String,
      enum: [
        "deposit",
        "withdrawal",
        "income_credit",
        "income_debit",
        "package_purchase",
      ],
      required: true,
      index: true,
    },

    incomeSource: {
      type: String,
      enum: [
        "none",
        "directIncome",
        "levelIncome",
        "roiIncome",
        "leadershipIncome",
        "achievementIncome",
      ],
      default: "none",
      index: true,
    },

    amount: {
      type: Number,
      required: true,
      min: 0,
    },

    balanceBefore: {
      type: Number,
      default: 0,
      min: 0,
    },

    balanceAfter: {
      type: Number,
      default: 0,
      min: 0,
    },

    txHash: {
      type: String,
      default: "",
      trim: true,
      index: true,
    },

    network: {
      type: String,
      enum: ["bsc", "ethereum", "polygon", "other"],
      default: "bsc",
    },

    status: {
      type: String,
      enum: [
        "pending",
        "success",
        "failed",
        "cancelled",
      ],
      default: "success",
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

walletTransactionSchema.index({
  userId: 1,
  createdAt: -1,
});

walletTransactionSchema.index({
  transactionType: 1,
  status: 1,
});

module.exports = mongoose.model(
  "WalletTransaction",
  walletTransactionSchema
);