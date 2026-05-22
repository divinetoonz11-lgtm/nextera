import React from "react";
import UserLayout from "../components/UserLayout";
import "../App.css";

function UserRankIncomePage() {
  const ranks = [
    {
      rank: "Manager",
      volume: "$25,000",
      reward: "$500/month",
    },
    {
      rank: "Director",
      volume: "$100,000",
      reward: "$2,000/month",
    },
    {
      rank: "Crown Director",
      volume: "$500,000",
      reward: "$5,000/month",
    },
    {
      rank: "Global Ambassador",
      volume: "$1,000,000",
      reward: "$15,000/month",
    },
    {
      rank: "Presidential Crown",
      volume: "$5,000,000",
      reward: "$50,000/month",
    },
  ];

  return (
    <UserLayout>
      <div className="panel-page-header">
        <div>
          <h1>Rank / Leadership Income</h1>
          <p>
            Leadership income is unlocked based on total ecosystem volume and rank achievement.
          </p>
        </div>

        <div className="panel-badge">Leadership Rewards</div>
      </div>

      <div className="panel-card-grid">
        <div className="panel-card">
          <span>Current Rank</span>
          <h2>Starter</h2>
          <button>Rank Status</button>
        </div>

        <div className="panel-card">
          <span>Leadership Income</span>
          <h2>$0</h2>
          <button>Current Income</button>
        </div>

        <div className="panel-card">
          <span>Team Business</span>
          <h2>$0</h2>
          <button>Volume</button>
        </div>

        <div className="panel-card">
          <span>Next Target</span>
          <h2>$25K</h2>
          <button>Manager Rank</button>
        </div>
      </div>

      <div className="panel-box">
        <h2>Rank Achievement System</h2>

        {ranks.map((item) => (
          <div className="panel-row" key={item.rank}>
            <span>
              {item.rank} — Required Volume {item.volume}
            </span>

            <strong>{item.reward}</strong>
          </div>
        ))}
      </div>

      <div className="panel-box">
        <h2>Leadership Rules</h2>

        <div className="panel-row">
          <span>Qualification</span>
          <strong>Based on ecosystem volume</strong>
        </div>

        <div className="panel-row">
          <span>Reward Type</span>
          <strong>Monthly Leadership Reward</strong>
        </div>

        <div className="panel-row">
          <span>Verification</span>
          <strong>Admin / System Approval</strong>
        </div>
      </div>
    </UserLayout>
  );
}

export default UserRankIncomePage;