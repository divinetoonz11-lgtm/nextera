import React, { useEffect, useState } from "react";
import UserLayout from "../components/UserLayout";
import "../App.css";

const API_URL = "http://127.0.0.1:5000";

function UserLevelTreePage() {

  const [tree, setTree] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const loadTree = async () => {

      try {

        const token = localStorage.getItem("nextera_token");

        const res = await fetch(`${API_URL}/api/user/level-tree`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();

        if (data.success) {
          setTree(data.tree);
        }

      } catch (error) {

        console.error(error);

      } finally {

        setLoading(false);

      }
    };

    loadTree();

  }, []);

  const levels = tree?.levels || [];

  const totalMembers = levels.reduce(
    (sum: number, level: any) =>
      sum + (level.members?.length || 0),
    0
  );

  const unlockedLevels = levels.filter(
    (level: any) =>
      (level.members?.length || 0) >= level.required
  ).length;

  const levelIncomeRules = [

    {
      level: 1,
      income: "2%",
      title: "Starter",
      qualification: "Self Active Package Required",
    },

    {
      level: 2,
      income: "1%",
      title: "Builder",
      qualification: "1 Direct Active Member Required",
    },

    {
      level: 3,
      income: "0.50%",
      title: "Team Leader",
      qualification: "2 Builder Members Required",
    },

    {
      level: 4,
      income: "0.40%",
      title: "Senior Leader",
      qualification: "2 Team Leader Members Required",
    },

    {
      level: 5,
      income: "0.30%",
      title: "Manager",
      qualification: "2 Senior Leader Members Required",
    },

    {
      level: 6,
      income: "0.20%",
      title: "Senior Manager",
      qualification: "2 Manager Members Required",
    },

    {
      level: 7,
      income: "0.20%",
      title: "Director",
      qualification: "2 Senior Manager Members Required",
    },

    {
      level: 8,
      income: "0.15%",
      title: "Crown Director",
      qualification: "2 Director Members Required",
    },

    {
      level: 9,
      income: "0.15%",
      title: "Global Ambassador",
      qualification: "2 Crown Director Members Required",
    },

    {
      level: 10,
      income: "0.10%",
      title: "Presidential Crown",
      qualification: "2 Global Ambassador Members Required",
    },

  ];

  return (

    <UserLayout>

      <div className="panel-page-header">

        <div>
          <h1>10 Level Community Tree</h1>

          <p>
            Active IDs green, inactive IDs grey.
            Hover on ID to view wallet, status
            and package amount.
          </p>
        </div>

        <div className="panel-badge">
          Level Wise Network Structure
        </div>

      </div>

      <div className="panel-card-grid">

        <div className="panel-card">
          <span>Total Levels</span>
          <h2>10</h2>
          <button>Community Tree</button>
        </div>

        <div className="panel-card">
          <span>Unlocked Levels</span>
          <h2>{unlockedLevels}</h2>
          <button>Qualified Levels</button>
        </div>

        <div className="panel-card">
          <span>Total Members</span>
          <h2>{totalMembers}</h2>
          <button>Network</button>
        </div>

        <div className="panel-card">
          <span>Your Package</span>
          <h2>${tree?.user?.amount || 0}</h2>
          <button>
            {tree?.user?.status || "Active"}
          </button>
        </div>

      </div>

      <div className="panel-box">

        <h2>Community Tree Overview</h2>

        {loading ? (

          <div className="wallet-note">
            Loading level tree...
          </div>

        ) : (

          <div className="level-tree-area">

            <div className="level-tree-wrap">

              <div className="level-tree-title">
                YOU
              </div>

              <div className="level-tree-row">

                <div
                  className="level-tree-node active"
                  title={`YOU
Wallet: ${tree?.user?.walletAddress || "-"}
Status: ${tree?.user?.status || "-"}
Package: $${tree?.user?.amount || 0}`}
                >
                  YOU
                </div>

              </div>

            </div>

            {levels.map((level: any) => {

              const nodeCount = Math.max(
                level.required || 1,
                level.members?.length || 0
              );

              const nodes = Array.from({
                length: nodeCount,
              });

              return (

                <div
                  className="level-tree-wrap"
                  key={level.level}
                >

                  <div className="level-tree-title">
                    Level {level.level}
                  </div>

                  <div className="level-tree-row">

                    {nodes.map((_, index) => {

                      const member =
                        level.members?.[index];

                      const isActive =
                        member &&
                        member.status === "active";

                      return (

                        <div
                          key={index}
                          className={
                            isActive
                              ? "level-tree-node active"
                              : "level-tree-node inactive"
                          }

                          title={
                            member
                              ? `ID: ${member.userId || "-"}
Wallet: ${member.walletAddress || "-"}
Status: ${member.status || "-"}
Package Amount: $${member.amount || 0}`

                              : `Empty Position
Level: ${level.level}
Position: ${index + 1}`
                          }
                        >

                          {member
                            ? `ID${index + 1}`
                            : "-"}

                        </div>

                      );
                    })}

                  </div>

                </div>

              );
            })}

          </div>

        )}

      </div>

      <div className="panel-box">

        <h2>
          Level Income Qualification Rules
        </h2>

        {levelIncomeRules.map((rule) => (

          <div
            className="panel-row"
            key={rule.level}
          >

            <span>
              Level {rule.level} — {rule.title}
            </span>

            <strong>
              Income {rule.income} •{" "}
              {rule.qualification}
            </strong>

          </div>

        ))}

      </div>

      <div className="panel-box">

        <h2>Tree Color Guide</h2>

        <div className="panel-row">
          <span>Green ID</span>
          <strong>Active Member</strong>
        </div>

        <div className="panel-row">
          <span>Grey ID</span>
          <strong>Empty / Inactive Position</strong>
        </div>

        <div className="panel-row">
          <span>Hover ID</span>
          <strong>
            View wallet, status and package amount
          </strong>
        </div>

      </div>

    </UserLayout>

  );
}

export default UserLevelTreePage;