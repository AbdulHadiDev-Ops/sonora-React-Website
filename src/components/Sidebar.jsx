
import React from "react";
import "./Sidebar.css";

function Sidebar({ activePage, onNavigate }) {
  const menuItems = [
    { name: "Home", icon: "⌂" },
    { name: "Search", icon: "⌕" },
    { name: "Your Library", icon: "▤" },
  ];

  const playlistItems = [
    { name: "Favorites", icon: "♡" },
    { name: "Daily Mix", icon: "♫" },
    { name: "Chill Music", icon: "♪" },
  ];

  return (
    <aside className="sidebar">

      <div className="logo">
        <span className="logo-icon">♫</span>
        <h2>Sonora</h2>
      </div>

      <div className="sidebar-section">
        <h4 className="sidebar-title">MENU</h4>

        {menuItems.map((item) => (
          <button
            key={item.name}
            className={`side-link ${
              activePage === item.name ? "active" : ""
            }`}
            onClick={() => onNavigate(item.name)}
          >
            <span>{item.icon}</span>
            <span className="side-label">{item.name}</span>
          </button>
        ))}
      </div>

      <div className="sidebar-section">
        <h4 className="sidebar-title">YOUR PLAYLISTS</h4>

        {playlistItems.map((item) => (
          <button
            key={item.name}
            className={`side-link ${
              activePage === item.name ? "active" : ""
            }`}
            onClick={() => onNavigate(item.name)}
          >
            <span>{item.icon}</span>
            <span className="side-label">{item.name}</span>
          </button>
        ))}
      </div>

    </aside>
  );
}

export default Sidebar;
