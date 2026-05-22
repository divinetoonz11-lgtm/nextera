import React from "react";
import UserLayout from "../components/UserLayout";
import "../App.css";

function UserDirectsPage() {
  return (
    <UserLayout>
      <div className="panel-page-header">
        <div>
          <h1>Direct Members</h1>
          <p>Your personally referred active and inactive members.</p>
        </div>

        <div className="panel-badge">Direct Referral Network</div>
      </div>

      <div className="panel-card-grid">
        <div className="panel-card">
          <span>Total Directs</span>
          <h2>0</h2>
          <button>Members</button>
        </div>

        <div className="panel-card">
          <span>Active Directs</span>
          <h2>0</h2>
          <button>Active</button>
        </div>

        <div className="panel-card">
          <span>Inactive Directs</span>
          <h2>0</h2>
          <button>Inactive</button>
        </div>

        <div className="panel-card">
          <span>Direct Income</span>
          <h2>$0</h2>
          <button>Referral Reward</button>
        </div>
      </div>

      <div className="panel-box">
        <h2>Your Direct Referrals</h2>

        <div className="panel-row">
          <span>Status</span>
          <strong>No direct members yet.</strong>
        </div>
      </div>
    </UserLayout>
  );
}

export default UserDirectsPage;