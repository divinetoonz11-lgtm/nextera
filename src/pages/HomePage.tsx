import React from "react";
import { Link } from "react-router-dom";

function HomePage() {
  return (
    <main>
      <section className="hero">
        <video autoPlay muted loop playsInline className="hero-video">
          <source
            src="https://cdn.coverr.co/videos/coverr-digital-earth-6878/1080p.mp4"
            type="video/mp4"
          />
        </video>

        <div className="hero-overlay"></div>

        <div className="hero-content">
          <div className="hero-badge">
            UK Based • AI Powered • BNB Smart Chain Ready
          </div>

          <h1>
            Building The Future Of <span>AI, Blockchain & Web3</span>
          </h1>

          <p>
            Nextera Global is a premium digital infrastructure ecosystem
            combining Artificial Intelligence, BNB Smart Chain wallet access,
            smart automation and future Web3 utilities.
          </p>

          <div className="hero-buttons">
            <Link to="/technology" className="primary-btn">
              Explore Ecosystem
            </Link>

            <Link to="/login" className="secondary-btn">
              Connect Wallet
            </Link>
          </div>

          <div className="hero-stats">
            <div>
              <h3>AI</h3>
              <p>Smart Automation</p>
            </div>
            <div>
              <h3>BSC</h3>
              <p>Wallet Access</p>
            </div>
            <div>
              <h3>Web3</h3>
              <p>Future Utility</p>
            </div>
          </div>
        </div>
      </section>

      <section className="enterprise-section">
        <div className="section-title">
          <span>Company Overview</span>
          <h2>Premium Digital Ecosystem For Global Growth</h2>
          <p>
            Nextera Global is designed as a modern AI and blockchain technology
            group with secure wallet login, scalable automation and future-ready
            Web3 infrastructure.
          </p>
        </div>

        <div className="enterprise-grid">
          <div className="enterprise-card">
            <h3>Artificial Intelligence</h3>
            <p>
              AI powered automation systems for analytics, digital workflow and
              scalable enterprise operations.
            </p>
          </div>

          <div className="enterprise-card">
            <h3>Blockchain Infrastructure</h3>
            <p>
              BNB Smart Chain compatible wallet access with MetaMask and Trust
              Wallet connectivity.
            </p>
          </div>

          <div className="enterprise-card">
            <h3>Web3 Innovation</h3>
            <p>
              Decentralized architecture for secure digital identity,
              transparent systems and future utility access.
            </p>
          </div>

          <div className="enterprise-card">
            <h3>Wallet Based Login</h3>
            <p>
              Modern wallet-first access system instead of normal username and
              password login.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default HomePage;