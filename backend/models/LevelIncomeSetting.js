const mongoose = require("mongoose");

const levelIncomeSettingSchema = new mongoose.Schema(
  {
    planName: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      default: "default_10_level_plan",
    },

    levels: [
      {
        level: {
          type: Number,
          required: true,
          min: 1,
          max: 10,
        },

        percent: {
          type: Number,
          required: true,
          min: 0,
        },

        isActive: {
          type: Boolean,
          default: true,
        },
      },
    ],

    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },

    effectiveFrom: {
      type: Date,
      default: Date.now,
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

levelIncomeSettingSchema.index({
  isActive: 1,
  effectiveFrom: -1,
});

module.exports = mongoose.model(
  "LevelIncomeSetting",
  levelIncomeSettingSchema
);