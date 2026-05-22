const mongoose = require("mongoose");

const levelTreeSchema = new mongoose.Schema(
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

    sponsorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
      index: true,
    },

    sponsorWalletAddress: {
      type: String,
      default: null,
      lowercase: true,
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

    level: {
      type: Number,
      default: 0,
      min: 0,
      index: true,
    },

    path: [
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

        level: {
          type: Number,
          min: 1,
          max: 10,
        },
      },
    ],

    directUsers: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],

    totalDirects: {
      type: Number,
      default: 0,
      min: 0,
      index: true,
    },

    activeDirects: {
      type: Number,
      default: 0,
      min: 0,
      index: true,
    },

    totalTeam: {
      type: Number,
      default: 0,
      min: 0,
      index: true,
    },

    activeTeam: {
      type: Number,
      default: 0,
      min: 0,
      index: true,
    },

    teamBusiness: {
      type: Number,
      default: 0,
      min: 0,
      index: true,
    },

    status: {
      type: String,
      enum: ["active", "inactive", "blocked"],
      default: "active",
      index: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

levelTreeSchema.index({
  sponsorId: 1,
  createdAt: -1,
});

levelTreeSchema.index({
  "path.userId": 1,
  "path.level": 1,
});

levelTreeSchema.index({
  teamBusiness: -1,
  activeTeam: -1,
});

module.exports = mongoose.model(
  "LevelTree",
  levelTreeSchema
);