const mongoose = require("mongoose");

const depositSchema = new mongoose.Schema(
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

    packageId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Package",
      required: true,
      index: true,
    },

    packageName: {
      type: String,
      required: true,
      trim: true,
    },

    amount: {
      type: Number,
      required: true,
      min: 0,
    },

    currency: {
      type: String,
      enum: ["USDT", "BNB", "ETH"],
      default: "USDT",
    },

    network: {
      type: String,
      enum: ["bsc", "ethereum", "polygon"],
      default: "bsc",
    },

    txHash: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      index: true,
    },

    paymentWallet: {
      type: String,
      required: true,
      trim: true,
    },

    screenshot: {
      type: String,
      default: "",
      trim: true,
    },

    status: {
      type: String,
      enum: [
        "pending",
        "approved",
        "rejected",
      ],
      default: "pending",
      index: true,
    },

    adminRemark: {
      type: String,
      default: "",
      trim: true,
    },

    approvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    approvedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

depositSchema.index({
  userId: 1,
  status: 1,
});

depositSchema.index({
  txHash: 1,
  createdAt: -1,
});

module.exports = mongoose.model(
  "Deposit",
  depositSchema
);