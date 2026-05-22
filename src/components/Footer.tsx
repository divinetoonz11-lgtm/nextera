import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <h2>Nextera Global</h2>
          <p>
            AI Powered Blockchain Ecosystem focused on Web3 Innovation,
            Smart Automation and Digital Infrastructure.
          </p>
        </div>

        <div>
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/technology">Technology</Link>
          <Link to="/roadmap">Roadmap</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div>
          <h3>Legal</h3>
          <Link to="/faq">FAQ</Link>
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/terms">Terms & Conditions</Link>
          <Link to="/refund-policy">Refund Policy</Link>
          <Link to="/disclaimer">Disclaimer</Link>
        </div>

        <div>
          <h3>Contact</h3>
          <p>Email: support@nexteraglobal.io</p>
          <p>Website: www.nexteraglobal.io</p>
          <p>UK Based Global Ecosystem</p>
        </div>
      </div>

      <div className="footer-bottom">
        © 2026 Nextera Global. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;