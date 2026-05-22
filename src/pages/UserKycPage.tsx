import React, { useState } from "react";
import UserLayout from "../components/UserLayout";
import "../App.css";

function UserKycPage() {

  const [name, setName] = useState("");
  const [documentNo, setDocumentNo] = useState("");
  const [documentType, setDocumentType] = useState("PAN Card");
  const [frontFile, setFrontFile] = useState<any>(null);
  const [backFile, setBackFile] = useState<any>(null);

  const submitKyc = () => {

    alert("KYC submitted successfully. Admin approval pending.");

  };

  return (

    <UserLayout>

      <div className="panel-page-header">

        <div>
          <h1>KYC Verification</h1>

          <p>
            Complete identity verification to unlock
            withdrawals, rewards and platform benefits.
          </p>
        </div>

        <div className="panel-badge">
          Secure Verification
        </div>

      </div>

      <div className="panel-card-grid">

        <div className="panel-card">
          <span>KYC Status</span>
          <h2>Pending</h2>
          <button>Verification</button>
        </div>

        <div className="panel-card">
          <span>Document Type</span>
          <h2>ID Proof</h2>
          <button>User Identity</button>
        </div>

        <div className="panel-card">
          <span>Approval Time</span>
          <h2>24H</h2>
          <button>Admin Review</button>
        </div>

        <div className="panel-card">
          <span>Security</span>
          <h2>Encrypted</h2>
          <button>Protected Data</button>
        </div>

      </div>

      <div className="panel-box">

        <h2>KYC Submission Form</h2>

        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <select
          value={documentType}
          onChange={(e) => setDocumentType(e.target.value)}
        >
          <option>PAN Card</option>
          <option>Aadhaar Card</option>
          <option>Passport</option>
          <option>Driving License</option>
        </select>

        <input
          type="text"
          placeholder="PAN / Passport / ID Number"
          value={documentNo}
          onChange={(e) => setDocumentNo(e.target.value)}
        />

        <div className="wallet-note">
          Upload Front Side Document
        </div>

        <input
          type="file"
          onChange={(e) =>
            setFrontFile(e.target.files?.[0] || null)
          }
        />

        <div className="wallet-note">
          Upload Back Side Document
        </div>

        <input
          type="file"
          onChange={(e) =>
            setBackFile(e.target.files?.[0] || null)
          }
        />

        <button
          className="panel-action-btn"
          onClick={submitKyc}
        >
          Submit KYC
        </button>

        <div className="wallet-note">
          Admin approval and secure document storage
          system will be connected in next phase.
        </div>

      </div>

      <div className="panel-box">

        <h2>KYC Guidelines</h2>

        <div className="panel-row">
          <span>Accepted Documents</span>
          <strong>
            PAN, Aadhaar, Passport, Driving License
          </strong>
        </div>

        <div className="panel-row">
          <span>Image Quality</span>
          <strong>
            Clear and readable document image
          </strong>
        </div>

        <div className="panel-row">
          <span>Verification Time</span>
          <strong>
            Usually within 24 hours
          </strong>
        </div>

        <div className="panel-row">
          <span>Withdrawal Access</span>
          <strong>
            Enabled after KYC approval
          </strong>
        </div>

      </div>

    </UserLayout>

  );
}

export default UserKycPage;