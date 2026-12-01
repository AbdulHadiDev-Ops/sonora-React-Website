
import React, { useState } from "react";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import QuickAccess, { quickSongs } from "./components/QuickAccess";
import TrendingSongs, { trendingSongs } from "./components/TrendingSongs";
import PopularArtists from "./components/PopularArtists";
import MusicPlayer from "./components/MusicPlayer";

import "./App.css";

function App() {
  const [selectedSong, setSelectedSong] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activePage, setActivePage] = useState("Home");
  const [favorites, setFavorites] = useState([]);

  // Navigation history
  const [history, setHistory] = useState([
    { page: "Home", query: "" },
  ]);
  const [historyIndex, setHistoryIndex] = useState(0);

  const allSongs = [...quickSongs, ...trendingSongs];

  const handleSongSelect = (song) => {
    setSelectedSong(song);
  };

  const handleFavoriteToggle = (song) => {
    setFavorites((previous) => {
      const alreadyFavorite = previous.some(
        (item) => item.title === song.title
      );

      if (alreadyFavorite) {
        return previous.filter(
          (item) => item.title !== song.title
        );
      }

      return [...previous, song];
    });
  };

  // Add page to history
  const navigateTo = (page, query = "") => {
    const newHistory = history.slice(0, historyIndex + 1);

    const current = newHistory[newHistory.length - 1];

    if (
      current &&
      current.page === page &&
      current.query === query
    ) {
      setActivePage(page);
      setSearchQuery(query);
      return;
    }

    newHistory.push({ page, query });

    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
    setActivePage(page);
    setSearchQuery(query);
  };

  // Search
  const handleSearchChange = (value) => {
    setSearchQuery(value);
    setActivePage("Search");

    setHistory((previous) => {
      const updated = previous.slice(0, historyIndex + 1);

      updated[historyIndex] = {
        page: "Search",
        query: value,
      };

      return updated;
    });
  };

  // Sidebar navigation
  const handleNavigate = (page) => {
    navigateTo(page, "");
  };

  // Go Back
  const handleBack = () => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      const previousPage = history[newIndex];

      setHistoryIndex(newIndex);
      setActivePage(previousPage.page);
      setSearchQuery(previousPage.query);
    }
  };

  // Go Forward
  const handleForward = () => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      const nextPage = history[newIndex];

      setHistoryIndex(newIndex);
      setActivePage(nextPage.page);
      setSearchQuery(nextPage.query);
    }
  };

  const filteredSongs = allSongs.filter((song) => {
    const query = searchQuery.trim().toLowerCase();

    return (
      song.title.toLowerCase().includes(query) ||
      song.artist.toLowerCase().includes(query)
    );
  });

  const showSongGrid = (songs, showFavorites = false) => (
    songs.length > 0 ? (
      <div className="trending-grid">
        {songs.map((song, index) => (
          <div className="trending-card" key={`${song.title}-${index}`}>
            <div className="trending-cover">
              <img src={song.image} alt={song.title} />

              <button
                className="trending-play"
                onClick={() => handleSongSelect(song)}
              >
                ▶
              </button>
            </div>

            <h3>{song.title}</h3>
            <p>{song.artist}</p>

            {showFavorites && (
              <button
                className="favorite-button"
                onClick={() => handleFavoriteToggle(song)}
              >
                ❤️
              </button>
            )}
          </div>
        ))}
      </div>
    ) : (
      <p>No songs available yet.</p>
    )
  );

  const renderPage = () => {
    switch (activePage) {
      case "Home":
        return (
          <>
            <Hero />

            <QuickAccess
              onSongSelect={handleSongSelect}
              favorites={favorites}
              onFavoriteToggle={handleFavoriteToggle}
            />

            <TrendingSongs
              onSongSelect={handleSongSelect}
              favorites={favorites}
              onFavoriteToggle={handleFavoriteToggle}
            />

            <PopularArtists />
          </>
        );

      case "Search":
        return (
          <section className="search-results-section">
            <h2>Search Songs</h2>

            {searchQuery.trim() === "" ? (
              <p>Search for your favorite songs or artists.</p>
            ) : (
              showSongGrid(filteredSongs)
            )}
          </section>
        );

      case "Your Library":
        return (
          <section className="search-results-section">
            <h2>Your Library</h2>
            {showSongGrid(allSongs)}
          </section>
        );

      case "Favorites":
        return (
          <section className="search-results-section">
            <h2>Your Favorites ❤️</h2>
            {showSongGrid(favorites, true)}
          </section>
        );

      case "Daily Mix":
        return (
          <section className="search-results-section">
            <h2>Daily Mix</h2>
            {showSongGrid(
              quickSongs.filter((song) => song.title === "Daily Mix")
            )}
          </section>
        );

      case "Chill Music":
        return (
          <section className="search-results-section">
            <h2>Chill Music</h2>
            {showSongGrid(
              quickSongs.filter((song) => song.title === "Chill Hits")
            )}
          </section>
        );

      default:
        return <Hero />;
    }
  };

  return (
    <div className="app-container">
      <Sidebar
        activePage={activePage}
        onNavigate={handleNavigate}
      />

      <main className="main-content">
        <Navbar
          onSearchChange={handleSearchChange}
          onBack={handleBack}
          onForward={handleForward}
          canGoBack={historyIndex > 0}
          canGoForward={historyIndex < history.length - 1}
        />

        <div className="content-area">
          {renderPage()}
        </div>
      </main>

      <MusicPlayer selectedSong={selectedSong} />
    </div>
  );
}

export default App;
