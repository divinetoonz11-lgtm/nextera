const mongoose = require("mongoose");

const supportTicketSchema = new mongoose.Schema(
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

    ticketId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      index: true,
    },

    subject: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      enum: [
        "deposit",
        "withdrawal",
        "income",
        "kyc",
        "wallet",
        "technical",
        "other",
      ],
      default: "other",
      index: true,
    },

    message: {
      type: String,
      required: true,
      trim: true,
    },

    attachment: {
      type: String,
      default: "",
      trim: true,
    },

    priority: {
      type: String,
      enum: ["low", "medium", "high", "urgent"],
      default: "medium",
      index: true,
    },

    status: {
      type: String,
      enum: [
        "open",
        "in_progress",
        "resolved",
        "closed",
      ],
      default: "open",
      index: true,
    },

    adminReply: {
      type: String,
      default: "",
      trim: true,
    },

    repliedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    repliedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

supportTicketSchema.index({
  userId: 1,
  status: 1,
});

supportTicketSchema.index({
  ticketId: 1,
  createdAt: -1,
});

module.exports = mongoose.model(
  "SupportTicket",
  supportTicketSchema
);