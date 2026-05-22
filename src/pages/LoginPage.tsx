import React, { useState } from "react";
import "../App.css";

function LoginPage() {
  const [wallet, setWallet] = useState("");
  const [amount, setAmount] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [loading, setLoading] = useState(false);

  const depositAddress = "0xC1EDF879718e1bd10d0943054c4547D290919B09";
  const API_URL = "http://127.0.0.1:5000";

  const connectWallet = async () => {
    try {
      if (!accepted) {
        alert("Please accept Terms & Conditions first.");
        return;
      }

      if (!(window as any).ethereum) {
        alert("Please install MetaMask or use Trust Wallet browser.");
        return;
      }

      setLoading(true);

      const accounts = await (window as any).ethereum.request({
        method: "eth_requestAccounts",
      });

      const walletAddress = accounts[0];

      const response = await fetch(`${API_URL}/api/auth/wallet-login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          walletAddress,
          walletType: "metamask",
          chain: "bsc",
        }),
      });

      const data = await response.json();

      if (!data.success) {
        alert(data.message || "Wallet login failed");
        return;
      }

      localStorage.setItem("nextera_token", data.token);
      localStorage.setItem("nextera_user", JSON.stringify(data.user));

      setWallet(walletAddress);

      alert("Wallet connected successfully");
    } catch (error) {
      console.error(error);
      alert("Wallet connection failed");
    } finally {
      setLoading(false);
    }
  };

  const copyAddress = () => {
    navigator.clipboard.writeText(depositAddress);
    alert("Deposit address copied");
  };

  return (
    <div className="login-page">
      <div className="login-box">
        <h1>Wallet Login</h1>

        <p>
          Login securely through your decentralized wallet and deposit USDT
          using BEP20 BNB Smart Chain network.
        </p>

        {!wallet ? (
          <>
            <div className="terms-box">
              <input
                type="checkbox"
                id="terms"
                checked={accepted}
                onChange={(e) => setAccepted(e.target.checked)}
              />

              <label htmlFor="terms">
                I agree to the Terms & Conditions, Privacy Policy,
                Non-Refundable Policy and Blockchain Risk Disclaimer.
              </label>
            </div>

            <button
              onClick={connectWallet}
              disabled={!accepted || loading}
              className={!accepted ? "disabled-btn" : ""}
            >
              {loading ? "Connecting..." : "Connect Wallet"}
            </button>
          </>
        ) : (
          <div className="wallet-note">
            Connected Wallet:
            <br />
            {wallet}
          </div>
        )}

        <div className="deposit-box">
          <h2>USDT BEP20 Deposit</h2>

          <p>
            Minimum Joining: $10
            <br />
            Maximum Joining: $50,000
          </p>

          <input
            type="number"
            min="10"
            max="50000"
            placeholder="Enter USDT Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <div className="deposit-address">
            <strong>Deposit Address</strong>
            <p>{depositAddress}</p>
          </div>

          <button onClick={copyAddress}>Copy BEP20 Address</button>

          <div className="wallet-note">
            Only send USDT BEP20 on BNB Smart Chain. Wrong network deposits may
            be lost permanently.
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;