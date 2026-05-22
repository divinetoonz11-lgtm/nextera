import React from "react";
import { Link, useLocation } from "react-router-dom";
import "../App.css";

function UserSidebar() {
  const location = useLocation();

  const menus = [
    ["/dashboard", "Dashboard"],
    ["/wallet", "My Wallet"],
    ["/deposit", "Deposit / Join"],
    ["/withdrawal", "Withdrawals"],
    ["/income", "Income History"],
    ["/team", "My Team"],
    ["/directs", "Direct Members"],
    ["/level-tree", "10 Level Tree"],
    ["/daily-rewards", "Daily ROI"],
    ["/rank-income", "Rank Income"],
    ["/achievement-rewards", "Achievement Rewards"],
    ["/kyc", "KYC Verification"],
    ["/support", "Support Ticket"],
    ["/notifications", "Notifications"],
  ];

  const logout = () => {
    localStorage.removeItem("nextera_token");
    localStorage.removeItem("nextera_user");
    window.location.href = "/login";
  };

  return (
    <aside className="user-sidebar">
      <div className="sidebar-brand">
        <h2>Nextera</h2>
        <p>Web3 User Panel</p>
      </div>

      <nav className="sidebar-menu">
        {menus.map(([path, label]) => (
          <Link
            key={path}
            to={path}
            className={location.pathname === path ? "active" : ""}
          >
            {label}
          </Link>
        ))}
      </nav>

      <button className="sidebar-logout" onClick={logout}>
        Logout
      </button>
    </aside>
  );
}

export default UserSidebar;