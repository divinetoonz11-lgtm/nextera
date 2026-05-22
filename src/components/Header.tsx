import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="navbar">

      <Link
        to="/"
        className="logo"
      >
        Nextera Global
      </Link>

      <nav className="nav-links">

        <Link to="/">
          Home
        </Link>

        <Link to="/about">
          About
        </Link>

        <Link to="/technology">
          Technology
        </Link>

        <Link to="/roadmap">
          Roadmap
        </Link>

        <Link to="/bsc-ecosystem">
          BSC Ecosystem
        </Link>

        <Link to="/faq">
          FAQ
        </Link>

        <Link to="/contact">
          Contact
        </Link>

      </nav>

      <div className="header-right">

        <Link to="/login">
          <button className="login-btn">
            Connect Wallet
          </button>
        </Link>

      </div>

    </header>
  );
}

export default Header;