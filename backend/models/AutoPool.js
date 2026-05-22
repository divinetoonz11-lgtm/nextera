const mongoose = require("mongoose");

const autoPoolSchema = new mongoose.Schema(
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

    poolLevel: {
      type: Number,
      required: true,
      min: 1,
      index: true,
    },

    poolName: {
      type: String,
      required: true,
      trim: true,
    },

    entryAmount: {
      type: Number,
      required: true,
      min: 0,
    },

    poolIncome: {
      type: Number,
      default: 0,
      min: 0,
    },

    totalReceived: {
      type: Number,
      default: 0,
      min: 0,
    },

    maxPayoutLimit: {
      type: Number,
      default: 0,
      min: 0,
    },

    reinvestEnabled: {
      type: Boolean,
      default: false,
    },

    position: {
      type: Number,
      default: 0,
      min: 0,
      index: true,
    },

    status: {
      type: String,
      enum: [
        "active",
        "completed",
        "stopped",
      ],
      default: "active",
      index: true,
    },

    joinedAt: {
      type: Date,
      default: Date.now,
      index: true,
    },

    completedAt: {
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

autoPoolSchema.index({
  poolLevel: 1,
  status: 1,
});

autoPoolSchema.index({
  userId: 1,
  joinedAt: -1,
});

module.exports = mongoose.model(
  "AutoPool",
  autoPoolSchema
);