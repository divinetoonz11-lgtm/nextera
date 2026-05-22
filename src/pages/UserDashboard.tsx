import React, { useEffect, useState } from "react";
import UserLayout from "../components/UserLayout";
import { useNavigate } from "react-router-dom";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import "../App.css";

const API_URL = "http://127.0.0.1:5000";

function UserDashboard() {

  const navigate = useNavigate();

  const [dashboard, setDashboard] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const loadDashboard = async () => {

      try {

        const token = localStorage.getItem("nextera_token");

        if (!token) {
          setLoading(false);
          return;
        }

        const res = await fetch(
          `${API_URL}/api/user/dashboard`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await res.json();

        if (data.success) {
          setDashboard(data.dashboard);
        }

      } catch (error) {

        console.error(error);

      } finally {

        setLoading(false);

      }
    };

    loadDashboard();

  }, []);

  if (loading) {

    return (
      <UserLayout>

        <div className="panel-box">
          <h2>Loading Dashboard...</h2>
        </div>

      </UserLayout>
    );
  }

  const user = dashboard?.user || {};
  const wallet = user.wallet || {};
  const team = dashboard?.team || {};

  const teamGrowthData = [

    {
      level: "Direct",
      members: team.totalDirects || 0,
    },

    {
      level: "Active Direct",
      members: team.activeDirects || 0,
    },

    {
      level: "Total Team",
      members: team.totalTeam || 0,
    },

    {
      level: "Active Team",
      members: team.activeTeam || 0,
    },

  ];

  return (

    <UserLayout>

      <div className="panel-page-header">

        <div>

          <h1>User Dashboard</h1>

          <p>
            Nextera Web3 AI Ecosystem Overview
          </p>

        </div>

        <div className="panel-badge">

          {user.walletAddress ||
            "Wallet Not Connected"}

        </div>

      </div>

      <div className="panel-card-grid">

        <div className="panel-card">

          <span>Available Balance</span>

          <h2>
            ${wallet.availableBalance || 0}
          </h2>

          <button
            onClick={() =>
              navigate("/user/withdraw")
            }
          >
            Withdraw
          </button>

        </div>

        <div className="panel-card">

          <span>Total Income</span>

          <h2>
            ${wallet.totalIncome || 0}
          </h2>

          <button
            onClick={() =>
              navigate("/user/income-history")
            }
          >
            Income History
          </button>

        </div>

        <div className="panel-card">

          <span>Total Team</span>

          <h2>
            {team.totalTeam || 0}
          </h2>

          <button
            onClick={() =>
              navigate("/user/team")
            }
          >
            View Team
          </button>

        </div>

        <div className="panel-card">

          <span>Current Rank</span>

          <h2>
            {user.rank || "Member"}
          </h2>

          <button
            onClick={() =>
              navigate("/user/level-tree")
            }
          >
            Rank Details
          </button>

        </div>

      </div>

      <div className="panel-box">

        <h2>Real Team Growth Chart</h2>

        <ResponsiveContainer
          width="100%"
          height={380}
        >

          <BarChart
            data={teamGrowthData}
          >

            <XAxis dataKey="level" />

            <YAxis />

            <Tooltip />

            <Bar
              dataKey="members"
              fill="#00d4ff"
              radius={[10, 10, 0, 0]}
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

      <div className="panel-box">

        <h2>Account Summary</h2>

        <div className="panel-row">

          <span>Referral Code</span>

          <strong>
            {user.referralCode || "-"}
          </strong>

        </div>

        <div className="panel-row">

          <span>Wallet Type</span>

          <strong>
            {user.walletType || "-"}
          </strong>

        </div>

        <div className="panel-row">

          <span>Status</span>

          <strong>
            {user.status || "active"}
          </strong>

        </div>

        <div className="panel-row">

          <span>Team Business</span>

          <strong>
            ${team.teamBusiness || 0}
          </strong>

        </div>

      </div>

      <div className="panel-box">

        <h2>Income Details</h2>

        <div className="panel-row">

          <span>Direct Income</span>

          <strong>
            ${wallet.directIncome || 0}
          </strong>

        </div>

        <div className="panel-row">

          <span>Level Income</span>

          <strong>
            ${wallet.levelIncome || 0}
          </strong>

        </div>

        <div className="panel-row">

          <span>ROI Income</span>

          <strong>
            ${wallet.roiIncome || 0}
          </strong>

        </div>

        <div className="panel-row">

          <span>Reward Income</span>

          <strong>
            ${wallet.rewardIncome || 0}
          </strong>

        </div>

      </div>

    </UserLayout>

  );
}

export default UserDashboard;