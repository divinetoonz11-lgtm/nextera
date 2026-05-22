const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    message: {
      type: String,
      required: true,
      trim: true,
    },

    type: {
      type: String,
      enum: [
        "deposit",
        "withdrawal",
        "income",
        "rank",
        "reward",
        "kyc",
        "support",
        "system",
      ],
      default: "system",
      index: true,
    },

    isRead: {
      type: Boolean,
      default: false,
      index: true,
    },

    redirectUrl: {
      type: String,
      default: "",
      trim: true,
    },

    metadata: {
      txHash: {
        type: String,
        default: "",
      },

      amount: {
        type: Number,
        default: 0,
      },

      incomeType: {
        type: String,
        default: "",
      },
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

notificationSchema.index({
  userId: 1,
  isRead: 1,
  createdAt: -1,
});

module.exports = mongoose.model(
  "Notification",
  notificationSchema
);