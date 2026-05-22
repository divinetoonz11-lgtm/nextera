const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema(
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

    type: {
      type: String,
      enum: [
        "package_activation",
        "direct_income",
        "level_income",
        "roi_income",
        "leadership_income",
        "achievement_income",
        "withdrawal_request",
        "withdrawal_approved",
        "withdrawal_rejected",
        "withdrawal_paid",
      ],
      required: true,
      index: true,
    },

    amount: {
      type: Number,
      required: true,
      min: 0,
    },

    incomeType: {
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

    status: {
      type: String,
      enum: ["pending", "success", "failed", "cancelled"],
      default: "success",
      index: true,
    },

    txHash: {
      type: String,
      default: null,
      trim: true,
      index: true,
    },

    referenceId: {
      type: String,
      default: null,
      trim: true,
      index: true,
    },

    description: {
      type: String,
      default: "",
      trim: true,
    },

    balanceAfter: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

transactionSchema.index({ userId: 1, createdAt: -1 });
transactionSchema.index({ type: 1, status: 1 });
transactionSchema.index({ incomeType: 1, createdAt: -1 });

module.exports = mongoose.model("Transaction", transactionSchema);