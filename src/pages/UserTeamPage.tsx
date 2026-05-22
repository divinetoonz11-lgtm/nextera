import React, { useEffect, useState } from "react";
import UserLayout from "../components/UserLayout";
import "../App.css";

const API_URL = "http://127.0.0.1:5000";

function UserTeamPage() {
  const [team, setTeam] = useState<any>(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    const loadTeam = async () => {
      try {
        const token =
          localStorage.getItem(
            "nextera_token"
          );

        const res = await fetch(
          `${API_URL}/api/user/team`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await res.json();

        if (data.success) {
          setTeam(data.team);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadTeam();
  }, []);

  return (
    <UserLayout>
      <div className="panel-page-header">
        <div>
          <h1>My Team</h1>

          <p>
            Track your referral network,
            active members and total
            business volume.
          </p>
        </div>

        <div className="panel-badge">
          Team Network
        </div>
      </div>

      <div className="panel-card-grid">
        <div className="panel-card">
          <span>Total Directs</span>

          <h2>
            {team?.totalDirects || 0}
          </h2>

          <button>
            Referral Members
          </button>
        </div>

        <div className="panel-card">
          <span>Active Directs</span>

          <h2>
            {team?.activeDirects || 0}
          </h2>

          <button>
            Activated Users
          </button>
        </div>

        <div className="panel-card">
          <span>Total Team</span>

          <h2>
            {team?.totalTeam || 0}
          </h2>

          <button>
            Network Size
          </button>
        </div>

        <div className="panel-card">
          <span>Team Business</span>

          <h2>
            $
            {team?.teamBusiness || 0}
          </h2>

          <button>
            Total Volume
          </button>
        </div>
      </div>

      <div className="panel-box">
        <h2>Direct Team Members</h2>

        {loading ? (
          <div className="wallet-note">
            Loading team data...
          </div>
        ) : team?.directUsers
            ?.length ? (
          <div className="team-list">
            {team.directUsers.map(
              (
                user: any,
                index: number
              ) => (
                <div
                  className="team-member-card"
                  key={index}
                >
                  <div>
                    <h3>
                      {user.name ||
                        "Nextera User"}
                    </h3>

                    <p>
                      {
                        user.walletAddress
                      }
                    </p>
                  </div>

                  <div
                    className={
                      user.status ===
                      "active"
                        ? "status-active"
                        : "status-pending"
                    }
                  >
                    {user.status ||
                      "pending"}
                  </div>
                </div>
              )
            )}
          </div>
        ) : (
          <div className="wallet-note">
            No direct members yet.
          </div>
        )}
      </div>

      <div className="panel-box">
        <h2>Team Statistics</h2>

        <div className="panel-row">
          <span>
            Referral Commission
          </span>

          <strong>
            Instant Direct Income
          </strong>
        </div>

        <div className="panel-row">
          <span>
            Network Expansion
          </span>

          <strong>
            Unlimited Team Growth
          </strong>
        </div>

        <div className="panel-row">
          <span>
            Active Business
          </span>

          <strong>
            Team Activation Required
          </strong>
        </div>

        <div className="panel-row">
          <span>
            Leadership Bonus
          </span>

          <strong>
            Based On Team Volume
          </strong>
        </div>
      </div>
    </UserLayout>
  );
}

export default UserTeamPage;