const express = require("express");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");

const User = require("../models/User");
const LevelTree = require("../models/LevelTree");
const WalletSession = require("../models/WalletSession");
const UserActivity = require("../models/UserActivity");

const router = express.Router();

const generateReferralCode = () => {
  return "NX" + crypto.randomBytes(4).toString("hex").toUpperCase();
};

router.post("/wallet-login", async (req, res) => {
  try {
    const {
      walletAddress,
      walletType = "other",
      chain = "bsc",
      sponsorCode = null,
    } = req.body;

    if (!walletAddress) {
      return res.status(400).json({
        success: false,
        message: "Wallet address is required",
      });
    }

    const normalizedWallet = walletAddress.toLowerCase().trim();

    let user = await User.findOne({
      walletAddress: normalizedWallet,
    });

    let isNewUser = false;

    if (!user) {
      let sponsorUser = null;

      if (sponsorCode) {
        sponsorUser = await User.findOne({
          referralCode: sponsorCode.toUpperCase().trim(),
        });
      }

      let referralCode;
      let exists = true;

      while (exists) {
        referralCode = generateReferralCode();

        exists = await User.findOne({
          referralCode,
        });
      }

      user = await User.create({
        walletAddress: normalizedWallet,
        walletType,
        chain,
        role: "user",
        referralCode,
        sponsorCode: sponsorUser
          ? sponsorUser.referralCode
          : null,
        sponsorId: sponsorUser
          ? sponsorUser._id
          : null,
        status: "active",
        lastLoginAt: new Date(),

        metadata: {
          ipAddress: req.ip,
          userAgent: req.headers["user-agent"],
        },
      });

      const sponsorTree = sponsorUser
        ? await LevelTree.findOne({
            userId: sponsorUser._id,
          })
        : null;

      const path = [];

      if (sponsorTree) {
        path.push({
          userId: sponsorUser._id,
          walletAddress: sponsorUser.walletAddress,
          level: 1,
        });

        sponsorTree.path
          .slice(0, 9)
          .forEach((parent) => {
            path.push({
              userId: parent.userId,
              walletAddress: parent.walletAddress,
              level: parent.level + 1,
            });
          });
      }

      await LevelTree.create({
        userId: user._id,
        walletAddress: normalizedWallet,

        sponsorId: sponsorUser
          ? sponsorUser._id
          : null,

        sponsorWalletAddress: sponsorUser
          ? sponsorUser.walletAddress
          : null,

        sponsorCode: sponsorUser
          ? sponsorUser.referralCode
          : null,

        level: path.length,
        path,
      });

      if (sponsorUser) {
        await LevelTree.updateOne(
          {
            userId: sponsorUser._id,
          },
          {
            $addToSet: {
              directUsers: user._id,
            },

            $inc: {
              totalDirects: 1,
              activeDirects: 1,
              totalTeam: 1,
              activeTeam: 1,
            },
          }
        );

        for (const parent of path) {
          await LevelTree.updateOne(
            {
              userId: parent.userId,
            },
            {
              $inc: {
                totalTeam: 1,
                activeTeam: 1,
              },
            }
          );
        }
      }

      isNewUser = true;
    } else {
      user.walletType = walletType;
      user.chain = chain;
      user.role = "user";
      user.lastLoginAt = new Date();

      user.metadata = {
        ipAddress: req.ip,
        userAgent: req.headers["user-agent"],
      };

      await user.save();
    }

    const token = jwt.sign(
      {
        userId: user._id,
        walletAddress: user.walletAddress,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    await WalletSession.create({
      userId: user._id,
      walletAddress: user.walletAddress,
      walletType,

      sessionToken: token,

      loginStatus: "active",

      loginIp: req.ip,

      userAgent: req.headers["user-agent"],

      expiresAt: new Date(
        Date.now() + 7 * 24 * 60 * 60 * 1000
      ),
    });

    await UserActivity.create({
      userId: user._id,
      walletAddress: user.walletAddress,

      activityType: "wallet_login",

      title: "Wallet Login",

      description: isNewUser
        ? "New user created with wallet login"
        : "Existing user logged in with wallet",

      ipAddress: req.ip,

      userAgent: req.headers["user-agent"],
    });

    res.status(200).json({
      success: true,

      message: isNewUser
        ? "Wallet connected and user created successfully"
        : "Wallet login successful",

      token,

      user: {
        id: user._id,
        walletAddress: user.walletAddress,
        walletType: user.walletType,
        referralCode: user.referralCode,
        sponsorCode: user.sponsorCode,
        rank: user.rank,
        status: user.status,
        wallet: user.wallet,
        package: user.package,
      },
    });
  } catch (error) {
    console.error("Wallet Login Error:", error);

    res.status(500).json({
      success: false,
      message: "Wallet login failed",
      error: error.message,
    });
  }
});

module.exports = router;