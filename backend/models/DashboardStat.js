const mongoose = require("mongoose");

const dashboardStatSchema = new mongoose.Schema(
  {
    totalUsers: {
      type: Number,
      default: 0,
      min: 0,
    },

    activeUsers: {
      type: Number,
      default: 0,
      min: 0,
    },

    totalDeposits: {
      type: Number,
      default: 0,
      min: 0,
    },

    totalWithdrawals: {
      type: Number,
      default: 0,
      min: 0,
    },

    totalDirectIncome: {
      type: Number,
      default: 0,
      min: 0,
    },

    totalLevelIncome: {
      type: Number,
      default: 0,
      min: 0,
    },

    totalROIIncome: {
      type: Number,
      default: 0,
      min: 0,
    },

    totalLeadershipIncome: {
      type: Number,
      default: 0,
      min: 0,
    },

    totalAchievementIncome: {
      type: Number,
      default: 0,
      min: 0,
    },

    totalIncomeDistributed: {
      type: Number,
      default: 0,
      min: 0,
    },

    totalPendingWithdrawals: {
      type: Number,
      default: 0,
      min: 0,
    },

    totalApprovedWithdrawals: {
      type: Number,
      default: 0,
      min: 0,
    },

    totalRejectedWithdrawals: {
      type: Number,
      default: 0,
      min: 0,
    },

    totalKycPending: {
      type: Number,
      default: 0,
      min: 0,
    },

    totalKycApproved: {
      type: Number,
      default: 0,
      min: 0,
    },

    totalPackagesSold: {
      type: Number,
      default: 0,
      min: 0,
    },

    totalBusinessVolume: {
      type: Number,
      default: 0,
      min: 0,
    },

    totalRewardsDistributed: {
      type: Number,
      default: 0,
      min: 0,
    },

    statDate: {
      type: Date,
      default: Date.now,
      index: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

dashboardStatSchema.index({
  statDate: -1,
});

module.exports = mongoose.model(
  "DashboardStat",
  dashboardStatSchema
);