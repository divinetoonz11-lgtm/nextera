import React, { useState } from "react";
import UserLayout from "../components/UserLayout";
import "../App.css";

function UserSupportPage() {

  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [priority, setPriority] = useState("Normal");

  const submitTicket = () => {

    alert("Support ticket submitted successfully.");

  };

  return (

    <UserLayout>

      <div className="panel-page-header">

        <div>
          <h1>Support Center</h1>

          <p>
            Submit support tickets for account,
            withdrawal, KYC, rewards and technical issues.
          </p>
        </div>

        <div className="panel-badge">
          24/7 User Support
        </div>

      </div>

      <div className="panel-card-grid">

        <div className="panel-card">
          <span>Support Status</span>
          <h2>Online</h2>
          <button>Live Support</button>
        </div>

        <div className="panel-card">
          <span>Average Reply</span>
          <h2>24H</h2>
          <button>Response Time</button>
        </div>

        <div className="panel-card">
          <span>Ticket Priority</span>
          <h2>{priority}</h2>
          <button>Current Priority</button>
        </div>

        <div className="panel-card">
          <span>Support Type</span>
          <h2>Help Desk</h2>
          <button>User Assistance</button>
        </div>

      </div>

      <div className="panel-box">

        <h2>Create Support Ticket</h2>

        <input
          type="text"
          placeholder="Ticket Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option>Low</option>
          <option>Normal</option>
          <option>High</option>
          <option>Urgent</option>
        </select>

        <textarea
          placeholder="Write your issue..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={6}
        />

        <button
          className="panel-action-btn"
          onClick={submitTicket}
        >
          Submit Ticket
        </button>

        <div className="wallet-note">
          Our support team will review and respond
          to your ticket shortly.
        </div>

      </div>

      <div className="panel-box">

        <h2>Support Categories</h2>

        <div className="panel-row">
          <span>Wallet & Deposit Issues</span>
          <strong>Crypto Transactions</strong>
        </div>

        <div className="panel-row">
          <span>Withdrawal Support</span>
          <strong>Payment Processing</strong>
        </div>

        <div className="panel-row">
          <span>KYC Verification</span>
          <strong>Identity Approval</strong>
        </div>

        <div className="panel-row">
          <span>Reward & ROI Queries</span>
          <strong>Income Support</strong>
        </div>

        <div className="panel-row">
          <span>Technical Problems</span>
          <strong>Website Assistance</strong>
        </div>

      </div>

    </UserLayout>

  );
}

export default UserSupportPage;