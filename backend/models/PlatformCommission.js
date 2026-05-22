const mongoose = require("mongoose");

const platformCommissionSchema = new mongoose.Schema(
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

    commissionType: {
      type: String,
      enum: [
        "deposit_fee",
        "withdrawal_fee",
        "package_fee",
        "platform_charge",
      ],
      required: true,
      index: true,
    },

    amount: {
      type: Number,
      required: true,
      min: 0,
    },

    currency: {
      type: String,
      enum: [
        "USDT",
        "BNB",
        "ETH",
      ],
      default: "USDT",
    },

    network: {
      type: String,
      enum: [
        "bsc",
        "ethereum",
        "polygon",
      ],
      default: "bsc",
    },

    txHash: {
      type: String,
      default: "",
      trim: true,
      index: true,
    },

    status: {
      type: String,
      enum: [
        "pending",
        "received",
        "failed",
      ],
      default: "received",
      index: true,
    },

    remarks: {
      type: String,
      default: "",
      trim: true,
    },

    receivedAt: {
      type: Date,
      default: Date.now,
      index: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

platformCommissionSchema.index({
  commissionType: 1,
  receivedAt: -1,
});

platformCommissionSchema.index({
  sourceUserId: 1,
  status: 1,
});

module.exports = mongoose.model(
  "PlatformCommission",
  platformCommissionSchema
);