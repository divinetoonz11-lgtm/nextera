const mongoose = require("mongoose");

const incomeCronLogSchema = new mongoose.Schema(
  {
    cronType: {
      type: String,
      enum: [
        "daily_roi",
        "direct_income",
        "level_income",
        "rank_salary",
        "reward_distribution",
      ],
      required: true,
      index: true,
    },

    totalUsersProcessed: {
      type: Number,
      default: 0,
      min: 0,
    },

    totalIncomeDistributed: {
      type: Number,
      default: 0,
      min: 0,
    },

    totalSuccess: {
      type: Number,
      default: 0,
      min: 0,
    },

    totalFailed: {
      type: Number,
      default: 0,
      min: 0,
    },

    executionDate: {
      type: Date,
      default: Date.now,
      index: true,
    },

    executionTimeMs: {
      type: Number,
      default: 0,
      min: 0,
    },

    status: {
      type: String,
      enum: [
        "running",
        "completed",
        "failed",
      ],
      default: "running",
      index: true,
    },

    errorLogs: [
      {
        userId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
          default: null,
        },

        message: {
          type: String,
          default: "",
          trim: true,
        },
      },
    ],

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

incomeCronLogSchema.index({
  cronType: 1,
  executionDate: -1,
});

module.exports = mongoose.model(
  "IncomeCronLog",
  incomeCronLogSchema
);