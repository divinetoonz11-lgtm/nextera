const mongoose = require("mongoose");

const systemSettingSchema = new mongoose.Schema(
  {
    settingKey: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      index: true,
    },

    settingValue: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },

    category: {
      type: String,
      enum: [
        "general",
        "wallet",
        "withdrawal",
        "income",
        "rank",
        "reward",
        "security",
        "system",
      ],
      default: "general",
      index: true,
    },

    description: {
      type: String,
      default: "",
      trim: true,
    },

    isPublic: {
      type: Boolean,
      default: false,
      index: true,
    },

    updatedBy: {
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

systemSettingSchema.index({
  category: 1,
  isPublic: 1,
});

module.exports = mongoose.model(
  "SystemSetting",
  systemSettingSchema
);