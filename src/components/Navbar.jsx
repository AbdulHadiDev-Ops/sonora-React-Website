
import React from "react";
import "./Navbar.css";

function Navbar({
  onSearchChange,
  onBack,
  onForward,
  canGoBack,
  canGoForward,
}) {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <div className="nav-arrows">
          <button
            className="arrow-btn"
            onClick={onBack}
            disabled={!canGoBack}
            title="Go Back"
            aria-label="Go Back"
          >
            ‹
            <span className="arrow-tooltip">Go Back</span>
          </button>

          <button
            className="arrow-btn"
            onClick={onForward}
            disabled={!canGoForward}
            title="Go Forward"
            aria-label="Go Forward"
          >
            ›
            <span className="arrow-tooltip">Go Forward</span>
          </button>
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
