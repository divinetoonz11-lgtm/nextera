import React, { useState } from "react";
import UserLayout from "../components/UserLayout";
import "../App.css";

function UserDepositPage() {
  const [amount, setAmount] = useState("");
  const [txHash, setTxHash] = useState("");
  const [walletAddress, setWalletAddress] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const depositAddress =
    "0xC1EDF879718e1bd10d0943054c4547D290919B09";

  const packages = [
    {
      name: "Starter Package",
      amount: "$10 - $90",
      roi: "0.16% Daily ROI",
      multiple: "$10 Multiple",
    },
    {
      name: "Growth Package",
      amount: "$100 - $900",
      roi: "0.20% Daily ROI",
      multiple: "$100 Multiple",
    },
    {
      name: "Professional Package",
      amount: "$1,000 - $9,000",
      roi: "0.27% Daily ROI",
      multiple: "$1,000 Multiple",
    },
    {
      name: "Institutional Package",
      amount: "$10,000 - $40,000",
      roi: "0.33% Daily ROI",
      multiple: "$10,000 Multiple",
    },
    {
      name: "Elite Fund",
      amount: "$50,000",
      roi: "0.40% Daily ROI",
      multiple: "$50,000 Fixed",
    },
  ];

  const getPackageDetails = (value: number) => {
    if (value >= 10 && value < 100) {
      return {
        name: "Starter Package",
        roi: "0.16% Daily ROI",
        multiple: 10,
      };
    }

    if (value >= 100 && value < 1000) {
      return {
        name: "Growth Package",
        roi: "0.20% Daily ROI",
        multiple: 100,
      };
    }

    if (value >= 1000 && value < 10000) {
      return {
        name: "Professional Package",
        roi: "0.27% Daily ROI",
        multiple: 1000,
      };
    }

    if (value >= 10000 && value < 50000) {
      return {
        name: "Institutional Package",
        roi: "0.33% Daily ROI",
        multiple: 10000,
      };
    }

    if (value === 50000) {
      return {
        name: "Elite Fund",
        roi: "0.40% Daily ROI",
        multiple: 50000,
      };
    }

    return {
      name: "No Package",
      roi: "-",
      multiple: 0,
    };
  };

  const isValidMultiple = (value: number) => {
    const plan = getPackageDetails(value);

    if (plan.multiple === 0) {
      return false;
    }

    return value % plan.multiple === 0;
  };

  const handlePackageClick = (value: number) => {
    setAmount(String(value));
  };

  const copyAddress = () => {
    navigator.clipboard.writeText(depositAddress);
    alert("Deposit address copied");
  };

  const submitDeposit = () => {
    const numericAmount = Number(amount);
    const plan = getPackageDetails(numericAmount);

    if (!amount || numericAmount < 10) {
      alert("Minimum deposit amount is $10");
      return;
    }

    if (numericAmount > 50000) {
      alert("Maximum deposit amount is $50,000");
      return;
    }

    if (!isValidMultiple(numericAmount)) {
      alert("Invalid amount. Please enter valid package multiple amount.");
      return;
    }

    if (!txHash) {
      alert("Please enter transaction hash");
      return;
    }

    if (!walletAddress) {
      alert("Please enter wallet address");
      return;
    }

    alert(`Deposit verification submitted for ${plan.name}`);
  };

  const selectedPlan = getPackageDetails(Number(amount));

  return (
    <UserLayout>
      <div className="panel-page-header">
        <div>
          <h1>Deposit / Activate Package</h1>
          <p>
            Select package or enter custom deposit amount. ROI will be detected
            automatically.
          </p>
        </div>

        <div className="panel-badge">USDT • BEP20 • BSC</div>
      </div>

      <div className="panel-card-grid">
        {packages.map((pkg) => (
          <div className="panel-card" key={pkg.name}>
            <span>{pkg.name}</span>
            <h2>{pkg.amount}</h2>
            <p className="wallet-note">{pkg.multiple}</p>
            <button
              onClick={() => {
                if (pkg.name === "Starter Package") handlePackageClick(10);
                if (pkg.name === "Growth Package") handlePackageClick(100);
                if (pkg.name === "Professional Package") handlePackageClick(1000);
                if (pkg.name === "Institutional Package") handlePackageClick(10000);
                if (pkg.name === "Elite Fund") handlePackageClick(50000);
              }}
            >
              {pkg.roi}
            </button>
          </div>
        ))}
      </div>

      <div className="panel-box">
        <h2>Custom Deposit Calculator</h2>

        <input
          type="number"
          min="10"
          max="50000"
          placeholder="Enter Deposit Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <div className="panel-row">
          <span>Selected Plan</span>
          <strong>{selectedPlan.name}</strong>
        </div>

        <div className="panel-row">
          <span>Daily ROI</span>
          <strong>{selectedPlan.roi}</strong>
        </div>

        <div className="panel-row">
          <span>Required Multiple</span>
          <strong>
            {selectedPlan.multiple ? `$${selectedPlan.multiple}` : "-"}
          </strong>
        </div>

        <div className="panel-row">
          <span>Amount Status</span>
          <strong>
            {amount && isValidMultiple(Number(amount)) ? "Valid" : "Invalid"}
          </strong>
        </div>
      </div>

      <div className="panel-box">
        <h2>Step 1 — Send Deposit</h2>

        <div className="panel-row">
          <span>Currency</span>
          <strong>USDT</strong>
        </div>

        <div className="panel-row">
          <span>Network</span>
          <strong>BNB Smart Chain / BEP20</strong>
        </div>

        <div className="panel-row">
          <span>Deposit Address</span>
          <strong>{depositAddress}</strong>
        </div>

        <button className="panel-action-btn" onClick={copyAddress}>
          Copy Deposit Address
        </button>
      </div>

      <div className="panel-box">
        <h2>Step 2 — Submit Deposit Verification</h2>

        <input
          type="text"
          placeholder="Enter Blockchain Transaction Hash"
          value={txHash}
          onChange={(e) => setTxHash(e.target.value)}
        />

        <input
          type="text"
          placeholder="Your Wallet Address"
          value={walletAddress}
          onChange={(e) => setWalletAddress(e.target.value)}
        />

        <input
          type="file"
          accept="image/*"
          onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
        />

        {selectedFile && (
          <div className="wallet-note">Selected File: {selectedFile.name}</div>
        )}

        <button className="panel-action-btn" onClick={submitDeposit}>
          Submit For Verification
        </button>
      </div>

      <div className="panel-box">
        <h2>Custom Deposit Rules</h2>

        <div className="panel-row">
          <span>$10 - $90</span>
          <strong>10 Multiple • Starter ROI</strong>
        </div>

        <div className="panel-row">
          <span>$100 - $900</span>
          <strong>100 Multiple • Growth ROI</strong>
        </div>

        <div className="panel-row">
          <span>$1,000 - $9,000</span>
          <strong>1000 Multiple • Professional ROI</strong>
        </div>

        <div className="panel-row">
          <span>$10,000 - $40,000</span>
          <strong>10000 Multiple • Institutional ROI</strong>
        </div>

        <div className="panel-row">
          <span>$50,000</span>
          <strong>Elite Fund Fixed</strong>
        </div>
      </div>
    </UserLayout>
  );
}

export default UserDepositPage;