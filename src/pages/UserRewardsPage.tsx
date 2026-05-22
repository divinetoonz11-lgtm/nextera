import React from "react";
import UserLayout from "../components/UserLayout";
import "../App.css";

function UserRewardsPage() {

  return (

    <UserLayout>

      <div className="panel-page-header">

        <div>
          <h1>Daily ROI Rewards</h1>

          <p>
            Track your daily ROI income, package rewards
            and total ecosystem earnings.
          </p>
        </div>

        <div className="panel-badge">
          Daily Reward System
        </div>

      </div>

      <div className="panel-card-grid">

        <div className="panel-card">
          <span>Today's ROI</span>
          <h2>$0</h2>
          <button>Daily Income</button>
        </div>

        <div className="panel-card">
          <span>Total ROI Earned</span>
          <h2>$0</h2>
          <button>Total Rewards</button>
        </div>

        <div className="panel-card">
          <span>ROI Percentage</span>
          <h2>0%</h2>
          <button>Reward Rate</button>
        </div>

        <div className="panel-card">
          <span>Active Package</span>
          <h2>Inactive</h2>
          <button>Package Status</button>
        </div>

      </div>

      <div className="panel-box">

        <h2>Daily ROI Income Details</h2>

        <div className="panel-row">
          <span>Today's Reward</span>
          <strong>$0</strong>
        </div>

        <div className="panel-row">
          <span>Total Distributed ROI</span>
          <strong>$0</strong>
        </div>

        <div className="panel-row">
          <span>Current Daily Percentage</span>
          <strong>0%</strong>
        </div>

        <div className="panel-row">
          <span>Package Status</span>
          <strong>Inactive</strong>
        </div>

      </div>

      <div className="panel-box">

        <h2>ROI Reward Structure</h2>

        <div className="panel-row">
          <span>Starter Package</span>
          <strong>0.16% Daily ROI</strong>
        </div>

        <div className="panel-row">
          <span>Growth Package</span>
          <strong>0.20% Daily ROI</strong>
        </div>

        <div className="panel-row">
          <span>Professional Package</span>
          <strong>0.27% Daily ROI</strong>
        </div>

        <div className="panel-row">
          <span>Institutional Package</span>
          <strong>0.33% Daily ROI</strong>
        </div>

        <div className="panel-row">
          <span>Elite Fund Package</span>
          <strong>0.40% Daily ROI</strong>
        </div>

      </div>

    </UserLayout>

  );
}

export default UserRewardsPage;