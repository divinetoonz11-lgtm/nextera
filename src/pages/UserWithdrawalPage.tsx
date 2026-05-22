import React, {
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
  useSearchParams,
} from "react-router-dom";

import UserLayout from "../components/UserLayout";
import "../App.css";

const API_URL =
  "http://127.0.0.1:5000";

function UserWithdrawalPage() {
  const navigate = useNavigate();

  const [searchParams] =
    useSearchParams();

  const incomeFromUrl =
    searchParams.get("incomeType") ||
    "availableBalance";

  const [incomeType, setIncomeType] =
    useState(incomeFromUrl);

  const [walletData, setWalletData] =
    useState<any>({});

  const [selectedBalance, setSelectedBalance] =
    useState(0);

  const [amount, setAmount] =
    useState("");

  const [walletAddress, setWalletAddress] =
    useState("");

  const [remark, setRemark] =
    useState("");

  const incomeWallets = [
    {
      value: "availableBalance",
      label: "Available Balance",
    },

    {
      value: "directIncome",
      label: "Direct Income",
    },

    {
      value: "levelIncome",
      label: "Level Income",
    },

    {
      value: "roiIncome",
      label: "ROI Income",
    },

    {
      value: "leadershipIncome",
      label: "Leadership Income",
    },

    {
      value: "achievementIncome",
      label: "Achievement Income",
    },
  ];

  useEffect(() => {
    const loadWallet = async () => {
      const token =
        localStorage.getItem(
          "nextera_token"
        );

      const res = await fetch(
        `${API_URL}/api/user/wallet`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await res.json();

      if (data.success) {
        setWalletData(
          data.wallet || {}
        );
      }
    };

    loadWallet();
  }, []);

  useEffect(() => {
    setSelectedBalance(
      walletData[incomeType] || 0
    );
  }, [incomeType, walletData]);

  const submitWithdrawal = () => {
    if (
      !amount ||
      Number(amount) < 10
    ) {
      alert(
        "Minimum withdrawal amount is $10"
      );

      return;
    }

    if (
      Number(amount) >
      Number(selectedBalance)
    ) {
      alert(
        "Withdrawal amount exceeds available balance"
      );

      return;
    }

    if (!walletAddress) {
      alert(
        "Please enter BEP20 wallet address"
      );

      return;
    }

    alert(
      `Withdrawal request submitted from ${incomeType}`
    );
  };

  return (
    <UserLayout>
      <div className="panel-page-header">
        <div>
          <h1>Withdrawals</h1>

          <p>
            Withdraw funds from your
            selected income wallet.
          </p>
        </div>

        <div className="panel-badge">
          Minimum $10
        </div>
      </div>

      <div className="panel-card-grid">
        <div className="panel-card">
          <span>
            Selected Wallet
          </span>

          <h2>
            {
              incomeWallets.find(
                (w) =>
                  w.value === incomeType
              )?.label
            }
          </h2>

          <button>
            Income Source
          </button>
        </div>

        <div className="panel-card">
          <span>
            Available Balance
          </span>

          <h2>
            ${selectedBalance}
          </h2>

          <button>
            Current Balance
          </button>
        </div>

        <div className="panel-card">
          <span>
            Minimum Withdrawal
          </span>

          <h2>$10</h2>

          <button>
            Minimum Limit
          </button>
        </div>

        <div className="panel-card">
          <span>Status</span>

          <h2>Active</h2>

          <button
            onClick={() =>
              navigate("/wallet")
            }
          >
            Back To Wallet
          </button>
        </div>
      </div>

      <div className="panel-box">
        <h2>
          Select Income Wallet
        </h2>

        <div className="withdraw-wallet-grid">
          {incomeWallets.map(
            (wallet) => (
              <button
                key={wallet.value}
                type="button"
                className={
                  incomeType ===
                  wallet.value
                    ? "withdraw-wallet-btn active"
                    : "withdraw-wallet-btn"
                }
                onClick={() =>
                  setIncomeType(
                    wallet.value
                  )
                }
              >
                {wallet.label}
              </button>
            )
          )}
        </div>

        <div className="panel-row">
          <span>
            Available Balance
          </span>

          <strong>
            ${selectedBalance}
          </strong>
        </div>

        <input
          type="number"
          placeholder="Enter Withdrawal Amount"
          value={amount}
          onChange={(e) =>
            setAmount(
              e.target.value
            )
          }
        />

        <input
          type="text"
          placeholder="Enter Your BEP20 Wallet Address"
          value={walletAddress}
          onChange={(e) =>
            setWalletAddress(
              e.target.value
            )
          }
        />

        <textarea
          rows={4}
          placeholder="Optional Remark"
          value={remark}
          onChange={(e) =>
            setRemark(
              e.target.value
            )
          }
        />

        <button
          className="panel-action-btn"
          onClick={submitWithdrawal}
        >
          Submit Withdrawal
        </button>
      </div>

      <div className="panel-box">
        <h2>Withdrawal Rules</h2>

        <div className="panel-row">
          <span>
            Supported Network
          </span>

          <strong>
            USDT BEP20
          </strong>
        </div>

        <div className="panel-row">
          <span>
            Approval System
          </span>

          <strong>
            Manual Admin Verification
          </strong>
        </div>

        <div className="panel-row">
          <span>
            Wrong Wallet Address
          </span>

          <strong>
            Funds May Be Lost
          </strong>
        </div>
      </div>
    </UserLayout>
  );
}

export default UserWithdrawalPage;