const mongoose = require("mongoose");

const adminWalletSchema = new mongoose.Schema(
  {
    walletName: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },

    walletAddress: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },

    network: {
      type: String,
      enum: [
        "bsc",
        "ethereum",
        "polygon",
        "tron",
      ],
      default: "bsc",
      index: true,
    },

    currency: {
      type: String,
      enum: [
        "USDT",
        "BNB",
        "ETH",
        "TRX",
      ],
      default: "USDT",
    },

    qrCodeImage: {
      type: String,
      default: "",
      trim: true,
    },

    walletType: {
      type: String,
      enum: [
        "deposit",
        "withdrawal",
        "main",
      ],
      default: "deposit",
      index: true,
    },

    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },

    minimumDeposit: {
      type: Number,
      default: 10,
      min: 0,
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

adminWalletSchema.index({
  network: 1,
  currency: 1,
  isActive: 1,
});

module.exports = mongoose.model(
  "AdminWallet",
  adminWalletSchema
);