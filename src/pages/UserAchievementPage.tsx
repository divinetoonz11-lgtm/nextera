import React from "react";
import UserLayout from "../components/UserLayout";
import "../App.css";

function UserAchievementPage() {

  const rewards = [
    {
      title: "MacBook Reward",
      target: "$50K Team Volume",
      status: "Locked",
    },

    {
      title: "Dubai Leadership Trip",
      target: "$100K Team Volume",
      status: "Locked",
    },

    {
      title: "Luxury Bike Reward",
      target: "$250K Team Volume",
      status: "Locked",
    },

    {
      title: "Car Fund",
      target: "$500K Team Volume",
      status: "Locked",
    },

    {
      title: "Mercedes Reward",
      target: "$1M Team Volume",
      status: "Locked",
    },

    {
      title: "Luxury Villa Fund",
      target: "$5M Team Volume",
      status: "Locked",
    },
  ];

  return (

    <UserLayout>

      <div className="panel-page-header">

        <div>
          <h1>Achievement Rewards</h1>

          <p>
            Unlock premium global rewards by achieving
            ecosystem business milestones.
          </p>
        </div>

        <div className="panel-badge">
          Leadership Rewards
        </div>

      </div>

      <div className="panel-card-grid">

        <div className="panel-card">
          <span>Total Rewards</span>
          <h2>6</h2>
          <button>Reward Program</button>
        </div>

        <div className="panel-card">
          <span>Unlocked Rewards</span>
          <h2>0</h2>
          <button>Achievements</button>
        </div>

        <div className="panel-card">
          <span>Locked Rewards</span>
          <h2>6</h2>
          <button>Pending Goals</button>
        </div>

        <div className="panel-card">
          <span>Your Status</span>
          <h2>Starter</h2>
          <button>Current Rank</button>
        </div>

      </div>

      <div className="panel-box">

        <h2>Global Achievement Rewards</h2>

        <div className="panel-card-grid">

          {rewards.map((reward, index) => (

            <div className="panel-card" key={index}>

              <span>{reward.target}</span>

              <h2 style={{ fontSize: "24px" }}>
                {reward.title}
              </h2>

              <button>
                {reward.status}
              </button>

            </div>

          ))}

        </div>

      </div>

      <div className="panel-box">

        <h2>Achievement Milestones</h2>

        <div className="panel-row">
          <span>$50K Team Volume</span>
          <strong>MacBook Reward</strong>
        </div>

        <div className="panel-row">
          <span>$100K Team Volume</span>
          <strong>Dubai Leadership Trip</strong>
        </div>

        <div className="panel-row">
          <span>$250K Team Volume</span>
          <strong>Luxury Bike Reward</strong>
        </div>

        <div className="panel-row">
          <span>$500K Team Volume</span>
          <strong>Car Fund</strong>
        </div>

        <div className="panel-row">
          <span>$1M Team Volume</span>
          <strong>Mercedes Reward</strong>
        </div>

        <div className="panel-row">
          <span>$5M Team Volume</span>
          <strong>Luxury Villa Fund</strong>
        </div>

      </div>

    </UserLayout>

  );
}

export default UserAchievementPage;