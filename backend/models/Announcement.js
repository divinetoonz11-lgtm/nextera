const mongoose = require("mongoose");

const announcementSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },

    message: {
      type: String,
      required: true,
      trim: true,
    },

    announcementType: {
      type: String,
      enum: [
        "general",
        "maintenance",
        "income",
        "withdrawal",
        "promotion",
        "security",
      ],
      default: "general",
      index: true,
    },

    targetAudience: {
      type: String,
      enum: [
        "all",
        "active_users",
        "inactive_users",
        "rank_users",
      ],
      default: "all",
      index: true,
    },

    priority: {
      type: String,
      enum: [
        "low",
        "medium",
        "high",
        "urgent",
      ],
      default: "medium",
      index: true,
    },

    bannerImage: {
      type: String,
      default: "",
      trim: true,
    },

    redirectUrl: {
      type: String,
      default: "",
      trim: true,
    },

    isPublished: {
      type: Boolean,
      default: true,
      index: true,
    },

    publishAt: {
      type: Date,
      default: Date.now,
      index: true,
    },

    expireAt: {
      type: Date,
      default: null,
      index: true,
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

announcementSchema.index({
  isPublished: 1,
  publishAt: -1,
});

module.exports = mongoose.model(
  "Announcement",
  announcementSchema
);