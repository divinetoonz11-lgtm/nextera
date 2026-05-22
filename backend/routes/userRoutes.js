const express = require("express");

const User = require("../models/User");
const LevelTree = require("../models/LevelTree");
const Withdrawal = require("../models/Withdrawal");
const Deposit = require("../models/Deposit");
const IncomeDistribution = require("../models/IncomeDistribution");
const DailyReward = require("../models/DailyReward");
const Reward = require("../models/Reward");
const Notification = require("../models/Notification");

const { protect, userOnly } = require("../middleware/authMiddleware");

const router = express.Router();

/* PROFILE */

router.get("/profile", protect, userOnly, async (req, res) => {
  try {
    res.status(200).json({
      success: true,
      user: req.user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to load profile",
      error: error.message,
    });
  }
});

/* DASHBOARD */

router.get("/dashboard", protect, userOnly, async (req, res) => {
  try {
    const userId = req.user._id;

    const levelTree = await LevelTree.findOne({ userId });

    const recentDeposits = await Deposit.find({ userId })
      .sort({ createdAt: -1 })
      .limit(5);

    const recentWithdrawals = await Withdrawal.find({ userId })
      .sort({ createdAt: -1 })
      .limit(5);

    const recentIncomes = await IncomeDistribution.find({
      receiverUserId: userId,
    })
      .sort({ createdAt: -1 })
      .limit(10);

    const unreadNotifications = await Notification.countDocuments({
      userId,
      isRead: false,
    });

    res.status(200).json({
      success: true,
      dashboard: {
        user: {
          walletAddress: req.user.walletAddress,
          walletType: req.user.walletType,
          referralCode: req.user.referralCode,
          sponsorCode: req.user.sponsorCode,
          rank: req.user.rank,
          status: req.user.status,
          package: req.user.package,
          wallet: req.user.wallet,
        },
        team: {
          totalDirects: levelTree ? levelTree.totalDirects : 0,
          activeDirects: levelTree ? levelTree.activeDirects : 0,
          totalTeam: levelTree ? levelTree.totalTeam : 0,
          activeTeam: levelTree ? levelTree.activeTeam : 0,
          teamBusiness: levelTree ? levelTree.teamBusiness : 0,
        },
        recentDeposits,
        recentWithdrawals,
        recentIncomes,
        unreadNotifications,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to load dashboard",
      error: error.message,
    });
  }
});

/* WALLET */

router.get("/wallet", protect, userOnly, async (req, res) => {
  try {
    res.status(200).json({
      success: true,
      wallet: req.user.wallet,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to load wallet",
      error: error.message,
    });
  }
});

/* TEAM */

router.get("/team", protect, userOnly, async (req, res) => {
  try {
    const levelTree = await LevelTree.findOne({
      userId: req.user._id,
    }).populate("directUsers", "walletAddress rank status package");

    res.status(200).json({
      success: true,
      team: levelTree || null,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to load team",
      error: error.message,
    });
  }
});

/* LEVEL TREE */

router.get("/level-tree", protect, userOnly, async (req, res) => {
  try {
    const levelTree = await LevelTree.findOne({
      userId: req.user._id,
    }).populate("directUsers", "walletAddress rank status package");

    const levels = [];

    for (let i = 1; i <= 10; i++) {
      levels.push({
        level: i,
        required: i,
        members: [],
      });
    }

    if (levelTree && levelTree.directUsers?.length > 0) {

      levelTree.directUsers.forEach((user, index) => {

        let level = 1;

        if (index >= 1 && index < 3) level = 2;
        else if (index >= 3 && index < 7) level = 3;
        else if (index >= 7 && index < 15) level = 4;
        else if (index >= 15 && index < 31) level = 5;
        else if (index >= 31 && index < 63) level = 6;
        else if (index >= 63 && index < 127) level = 7;
        else if (index >= 127 && index < 255) level = 8;
        else if (index >= 255 && index < 511) level = 9;
        else if (index >= 511) level = 10;

        levels[level - 1].members.push({
          userId: user._id,
          walletAddress: user.walletAddress,
          status: user.status || "inactive",
          rank: user.rank || "Member",
          amount: user.package?.amount || 0,
          package: user.package || {},
        });

      });

    }

    res.status(200).json({
      success: true,
      tree: {
        user: {
          id: req.user._id,
          walletAddress: req.user.walletAddress,
          package: req.user.package,
          status: req.user.status,
          amount: req.user.package?.amount || 0,
        },
        levels,
      },
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: "Failed to load level tree",
      error: error.message,
    });

  }
});

/* INCOME HISTORY */

router.get("/income-history", protect, userOnly, async (req, res) => {
  try {
    const incomes = await IncomeDistribution.find({
      receiverUserId: req.user._id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      incomes,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to load income history",
      error: error.message,
    });
  }
});

/* DAILY REWARDS */

router.get("/daily-rewards", protect, userOnly, async (req, res) => {
  try {
    const rewards = await DailyReward.find({
      userId: req.user._id,
    }).sort({ rewardDate: -1 });

    res.status(200).json({
      success: true,
      rewards,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to load daily rewards",
      error: error.message,
    });
  }
});

/* ACHIEVEMENT REWARDS */

router.get("/achievement-rewards", protect, userOnly, async (req, res) => {
  try {
    const rewards = await Reward.find({
      userId: req.user._id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      rewards,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to load achievement rewards",
      error: error.message,
    });
  }
});

/* NOTIFICATIONS */

router.get("/notifications", protect, userOnly, async (req, res) => {
  try {
    const notifications = await Notification.find({
      userId: req.user._id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      notifications,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to load notifications",
      error: error.message,
    });
  }
});

/* MARK NOTIFICATION READ */

router.patch(
  "/notifications/:id/read",
  protect,
  userOnly,
  async (req, res) => {
    try {
      const notification = await Notification.findOneAndUpdate(
        {
          _id: req.params.id,
          userId: req.user._id,
        },
        {
          isRead: true,
        },
        {
          new: true,
        }
      );

      res.status(200).json({
        success: true,
        notification,
      });

    } catch (error) {

      res.status(500).json({
        success: false,
        message: "Failed to update notification",
        error: error.message,
      });

    }
  }
);

module.exports = router;