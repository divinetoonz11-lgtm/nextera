const mongoose = require("mongoose");

const incomeDistributionSchema = new mongoose.Schema(
  {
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

    incomeCategory: {
      type: String,
      enum: [
        "direct_income",
        "level_income",
        "roi_income",
        "leadership_income",
        "achievement_income",
      ],
      required: true,
      index: true,
    },

    level: {
      type: Number,
      default: 0,
      min: 0,
      max: 10,
      index: true,
    },

    packageAmount: {
      type: Number,
      default: 0,
      min: 0,
    },

    incomePercent: {
      type: Number,
      default: 0,
      min: 0,
    },

    incomeAmount: {
      type: Number,
      required: true,
      min: 0,
    },

    incomeDate: {
      type: Date,
      default: Date.now,
      index: true,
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

    remarks: {
      type: String,
      default: "",
      trim: true,
    },

    referenceTransactionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Transaction",
      default: null,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

incomeDistributionSchema.index({
  receiverUserId: 1,
  incomeCategory: 1,
  createdAt: -1,
});

incomeDistributionSchema.index({
  sourceUserId: 1,
  level: 1,
});

module.exports = mongoose.model(
  "IncomeDistribution",
  incomeDistributionSchema
);