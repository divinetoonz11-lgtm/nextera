const mongoose = require("mongoose");

const royaltyPoolSchema = new mongoose.Schema(
  {
    royaltyName: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },

    royaltyType: {
      type: String,
      enum: [
        "global_pool",
        "leadership_pool",
        "matching_pool",
        "monthly_pool",
      ],
      required: true,
      index: true,
    },

    totalPoolAmount: {
      type: Number,
      default: 0,
      min: 0,
    },

    distributedAmount: {
      type: Number,
      default: 0,
      min: 0,
    },

    remainingAmount: {
      type: Number,
      default: 0,
      min: 0,
    },

    eligibleUsers: [
      {
        userId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },

        walletAddress: {
          type: String,
          lowercase: true,
          trim: true,
        },

        rank: {
          type: String,
          default: "",
          trim: true,
        },

        shareAmount: {
          type: Number,
          default: 0,
          min: 0,
        },

        status: {
          type: String,
          enum: [
            "pending",
            "distributed",
            "cancelled",
          ],
          default: "pending",
        },
      },
    ],

    distributionDate: {
      type: Date,
      default: Date.now,
      index: true,
    },

    status: {
      type: String,
      enum: [
        "active",
        "distributed",
        "closed",
      ],
      default: "active",
      index: true,
    },

    remarks: {
      type: String,
      default: "",
      trim: true,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

royaltyPoolSchema.index({
  royaltyType: 1,
  distributionDate: -1,
});

module.exports = mongoose.model(
  "RoyaltyPool",
  royaltyPoolSchema
);