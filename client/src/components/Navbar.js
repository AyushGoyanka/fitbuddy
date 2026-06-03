import React from "react";
import { Link } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      {/* Logo */}

      <div className="logo">
        <h1>
          Fit<span>Buddy</span>
        </h1>

        <p>STRONGER EVERYDAY</p>
      </div>

      {/* Navigation Links */}

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/features">Features</Link>
        <Link to="/pricing">Pricing</Link>
        <Link to="/contact">Contact</Link>
      </div>

      {/* Button */}

      <Link to="/join">
        <button className="join-btn">Join Now →</button>
      </Link>
    </nav>
  );
}

export default Navbar;
