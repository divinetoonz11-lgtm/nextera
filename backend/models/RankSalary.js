const mongoose = require("mongoose");

const rankSalarySchema = new mongoose.Schema(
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

    rankName: {
      type: String,
      enum: [
        "Manager",
        "Director",
        "Crown Director",
        "Global Ambassador",
        "Presidential Crown",
      ],
      required: true,
      index: true,
    },

    requiredBusiness: {
      type: Number,
      required: true,
      min: 0,
    },

    achievedBusiness: {
      type: Number,
      default: 0,
      min: 0,
    },

    monthlySalary: {
      type: Number,
      required: true,
      min: 0,
    },

    salaryStatus: {
      type: String,
      enum: [
        "active",
        "stopped",
        "completed",
      ],
      default: "active",
      index: true,
    },

    totalPaid: {
      type: Number,
      default: 0,
      min: 0,
    },

    totalMonthsPaid: {
      type: Number,
      default: 0,
      min: 0,
    },

    nextSalaryDate: {
      type: Date,
      default: null,
      index: true,
    },

    lastSalaryPaidAt: {
      type: Date,
      default: null,
    },

    remarks: {
      type: String,
      default: "",
      trim: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

rankSalarySchema.index({
  userId: 1,
  rankName: 1,
});

rankSalarySchema.index({
  salaryStatus: 1,
  nextSalaryDate: 1,
});

module.exports = mongoose.model(
  "RankSalary",
  rankSalarySchema
);