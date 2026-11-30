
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

  const allSongs = [...quickSongs, ...trendingSongs];

  const filteredSongs = allSongs.filter((song) => {
    const query = searchQuery.trim().toLowerCase();

    return (
      song.title.toLowerCase().includes(query) ||
      song.artist.toLowerCase().includes(query)
    );
  });

  const handleSongSelect = (song) => {
    setSelectedSong(song);
  };

  const handleSearchChange = (value) => {
    setSearchQuery(value);
  };

  return (
    <div className="app-container">
      <Sidebar />

      <main className="main-content">
        <Navbar onSearchChange={handleSearchChange} />

        <div className="content-area">
          {searchQuery.trim() === "" ? (
            <>
              <Hero />

              <QuickAccess onSongSelect={handleSongSelect} />

              <TrendingSongs
                onSongSelect={handleSongSelect}
                selectedSong={selectedSong}
              />

              <PopularArtists />
            </>
          ) : (
            <section className="search-results-section">
              <h2>Search Results</h2>

              {filteredSongs.length > 0 ? (
                <div className="trending-grid">
                  {filteredSongs.map((song, index) => (
                    <div className="trending-card" key={index}>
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
                    </div>
                  ))}
                </div>
              ) : (
                <div className="no-search-results">
                  <h2>No results found</h2>
                  <p>Try another song or artist name.</p>
                </div>
              )}
            </section>
          )}
        </div>
      </main>

      <MusicPlayer selectedSong={selectedSong} />
    </div>
  );
}

export default App;
