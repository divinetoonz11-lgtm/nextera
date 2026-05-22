import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import UserLayout from "../components/UserLayout";
import "../App.css";

const API_URL = "http://127.0.0.1:5000";

function UserWalletPage() {
  const navigate = useNavigate();
  const [wallet, setWallet] = useState<any>({});

  useEffect(() => {
    const loadWallet = async () => {
      const token = localStorage.getItem("nextera_token");

      const res = await fetch(`${API_URL}/api/user/wallet`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (data.success) {
        setWallet(data.wallet || {});
      }
    };

    loadWallet();
  }, []);

  const cards = [
    ["availableBalance", "Available Balance", wallet.availableBalance || 0],
    ["directIncome", "Direct Income", wallet.directIncome || 0],
    ["levelIncome", "Level Income", wallet.levelIncome || 0],
    ["roiIncome", "ROI Income", wallet.roiIncome || 0],
    ["leadershipIncome", "Leadership Income", wallet.leadershipIncome || 0],
    ["achievementIncome", "Achievement Income", wallet.achievementIncome || 0],
    ["totalIncome", "Total Income", wallet.totalIncome || 0],
    ["totalWithdrawal", "Total Withdrawal", wallet.totalWithdrawal || 0],
  ];

  const goToWithdrawal = (incomeType: string) => {
    if (incomeType === "totalWithdrawal") {
      alert("Total Withdrawal is history, not withdrawable balance.");
      return;
    }

    navigate(`/withdrawal?incomeType=${incomeType}`);
  };

  return (
    <UserLayout>
      <div className="panel-page-header">
        <div>
          <h1>My Wallet</h1>
          <p>Real-time income wallets and withdrawal balance.</p>
        </div>

        <div className="panel-badge">Minimum Withdrawal: $10</div>
      </div>

      <div className="panel-card-grid">
        {cards.map(([key, title, value]) => (
          <div className="panel-card" key={key}>
            <span>{title}</span>
            <h2>${value}</h2>
            <button onClick={() => goToWithdrawal(String(key))}>
              Withdraw
            </button>
          </div>
        ))}
      </div>

      <div className="panel-box">
        <h2>Wallet Rules</h2>

        <div className="panel-row">
          <span>Network</span>
          <strong>BNB Smart Chain</strong>
        </div>

        <div className="panel-row">
          <span>Currency</span>
          <strong>USDT BEP20</strong>
        </div>

        <div className="panel-row">
          <span>Minimum Withdrawal</span>
          <strong>$10</strong>
        </div>

        <div className="panel-row">
          <span>Approval</span>
          <strong>Admin Verification Required</strong>
        </div>
      </div>
    </UserLayout>
  );
}

export default UserWalletPage;