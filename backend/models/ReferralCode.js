const mongoose = require("mongoose");

const referralCodeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
      index: true,
    },

    walletAddress: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      unique: true,
      index: true,
    },

    referralCode: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
      index: true,
    },

    sponsorCode: {
      type: String,
      default: null,
      uppercase: true,
      trim: true,
      index: true,
    },

    sponsorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
      index: true,
    },

    referralLink: {
      type: String,
      default: "",
      trim: true,
    },

    totalReferrals: {
      type: Number,
      default: 0,
      min: 0,
    },

    activeReferrals: {
      type: Number,
      default: 0,
      min: 0,
    },

    totalReferralBusiness: {
      type: Number,
      default: 0,
      min: 0,
    },

    totalReferralIncome: {
      type: Number,
      default: 0,
      min: 0,
    },

    status: {
      type: String,
      enum: [
        "active",
        "inactive",
        "blocked",
      ],
      default: "active",
      index: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

referralCodeSchema.index({
  sponsorId: 1,
  createdAt: -1,
});

referralCodeSchema.index({
  referralCode: 1,
  status: 1,
});

module.exports = mongoose.model(
  "ReferralCode",
  referralCodeSchema
);