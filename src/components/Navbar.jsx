
import React from "react";
import "./Navbar.css";

function Navbar({ onSearchChange }) {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <div className="nav-arrows">
          <button className="arrow-btn">‹</button>
          <button className="arrow-btn">›</button>
        </div>

        <div className="nav-search">
          <span className="search-icon">⌕</span>

          <input
            type="text"
            placeholder="What do you want to play?"
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
      </div>

      <div className="nav-right">
        <button className="premium-btn">Explore Premium</button>

        <button className="install-btn">↓ Install App</button>

        <button className="notification-btn">♢</button>

        <div className="profile">A</div>
      </div>
    </nav>
  );
}

export default Navbar;
