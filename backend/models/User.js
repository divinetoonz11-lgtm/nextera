const mongoose = require("mongoose");

const walletSchema = new mongoose.Schema(
  {
    directIncome: { type: Number, default: 0, min: 0 },
    levelIncome: { type: Number, default: 0, min: 0 },
    roiIncome: { type: Number, default: 0, min: 0 },
    leadershipIncome: { type: Number, default: 0, min: 0 },
    achievementIncome: { type: Number, default: 0, min: 0 },

    totalIncome: { type: Number, default: 0, min: 0 },
    availableBalance: { type: Number, default: 0, min: 0 },
    totalWithdrawal: { type: Number, default: 0, min: 0 },
    pendingWithdrawal: { type: Number, default: 0, min: 0 },
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    walletAddress: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },

    walletType: {
      type: String,
      enum: ["metamask", "trustwallet", "safepal", "walletconnect", "other"],
      default: "other",
      index: true,
    },

    chain: {
      type: String,
      enum: ["bsc", "ethereum", "polygon", "other"],
      default: "bsc",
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

    package: {
      name: {
        type: String,
        enum: ["none", "starter", "growth", "professional", "institutional", "elite"],
        default: "none",
      },
      amount: { type: Number, default: 0, min: 0 },
      activatedAt: { type: Date, default: null },
      maxReturnMultiplier: { type: Number, default: 0 },
      dailyRewardPercent: { type: Number, default: 0 },
    },

    rank: {
      type: String,
      enum: [
        "Member",
        "Manager",
        "Director",
        "Crown Director",
        "Global Ambassador",
        "Presidential Crown",
      ],
      default: "Member",
      index: true,
    },

    businessVolume: {
      selfVolume: { type: Number, default: 0, min: 0 },
      teamVolume: { type: Number, default: 0, min: 0 },
      totalVolume: { type: Number, default: 0, min: 0 },
    },

    wallet: {
      type: walletSchema,
      default: () => ({}),
    },

    totalDirects: { type: Number, default: 0, min: 0 },
    activeDirects: { type: Number, default: 0, min: 0 },

    level: {
      type: Number,
      default: 0,
      min: 0,
      index: true,
    },

    status: {
      type: String,
      enum: ["active", "inactive", "blocked", "suspended"],
      default: "inactive",
      index: true,
    },

    kycStatus: {
      type: String,
      enum: ["not_required", "pending", "approved", "rejected"],
      default: "not_required",
      index: true,
    },

    lastLoginAt: {
      type: Date,
      default: null,
    },

    metadata: {
      ipAddress: String,
      userAgent: String,
      country: String,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

userSchema.index({ sponsorId: 1, status: 1 });
userSchema.index({ rank: 1, "businessVolume.totalVolume": -1 });
userSchema.index({ createdAt: -1 });
userSchema.index({ walletAddress: 1, status: 1 });

userSchema.pre("validate", function (next) {
  if (this.walletAddress) {
    this.walletAddress = this.walletAddress.toLowerCase().trim();
  }

  if (this.referralCode) {
    this.referralCode = this.referralCode.toUpperCase().trim();
  }

  if (this.sponsorCode) {
    this.sponsorCode = this.sponsorCode.toUpperCase().trim();
  }

  next();
});

module.exports = mongoose.model("User", userSchema);