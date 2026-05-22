import React, { useEffect, useState } from "react";
import UserLayout from "../components/UserLayout";
import "../App.css";

const API_URL = "http://127.0.0.1:5000";

function UserIncomePage() {
  const [incomes, setIncomes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadIncome = async () => {
      try {
        const token = localStorage.getItem("nextera_token");

        const res = await fetch(`${API_URL}/api/user/income-history`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();

        if (data.success) {
          setIncomes(data.incomes || []);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadIncome();
  }, []);

  const totalIncome = incomes.reduce(
    (sum, item) => sum + (Number(item.amount) || 0),
    0
  );

  return (
    <UserLayout>
      <div className="panel-page-header">
        <div>
          <h1>Income History</h1>
          <p>Track all Direct, Level, ROI, Leadership and Reward incomes.</p>
        </div>

        <div className="panel-badge">Real Income Records</div>
      </div>

      <div className="panel-card-grid">
        <div className="panel-card">
          <span>Total Income Records</span>
          <h2>{incomes.length}</h2>
          <button>History</button>
        </div>

        <div className="panel-card">
          <span>Total Income Amount</span>
          <h2>${totalIncome}</h2>
          <button>All Income</button>
        </div>

        <div className="panel-card">
          <span>Minimum Withdrawal</span>
          <h2>$10</h2>
          <button>Withdrawal Rule</button>
        </div>

        <div className="panel-card">
          <span>Status</span>
          <h2>Active</h2>
          <button>Income Wallet</button>
        </div>
      </div>

      <div className="panel-box">
        <h2>Income Records</h2>

        {loading ? (
          <div className="wallet-note">Loading income history...</div>
        ) : incomes.length === 0 ? (
          <div className="wallet-note">No income records yet.</div>
        ) : (
          incomes.map((item, index) => (
            <div className="panel-row" key={index}>
              <span>
                {item.incomeType || "Income"} —{" "}
                {item.createdAt
                  ? new Date(item.createdAt).toLocaleDateString()
                  : "-"}
              </span>

              <strong>${item.amount || 0}</strong>
            </div>
          ))
        )}
      </div>
    </UserLayout>
  );
}

export default UserIncomePage;