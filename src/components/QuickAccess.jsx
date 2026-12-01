import React from "react";
import "./QuickAccess.css";

export const quickSongs = [
  {
    title: "Liked Songs",
    image: "https://i.scdn.co/image/ab67616d00001e0243b24b2be5956a1066a847fd",
    audio: "/songs/Afgan_Jalebi.mp3",
    artist: "Alex Morgan",
  },
  {
    title: "Daily Mix",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_I0yWZN7YA3NPpjtiW1QxnW79Hk7LGBcYjn_bfI0cvIO93gzWpMp4CLLv&s=10",
    audio: "/songs/Talha_Anjum_Talwinder.mp3",
    artist: "Talha Anjum",
  },
  {
    title: "Chill Hits",
    image: "https://c.saavncdn.com/733/Sohnea-Hindi-2021-20210210045546-500x500.jpg",
    audio: "/songs/Sohnea.mp3",
    artist: "Sarah Williams",
  },
  {
    title: "Top Music",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROsXjUrnqTdvrF_iaFAjCvltbb3pHdlRp1oNg7vV6wMrcHVrbEvmc8zD8n&s=10",
    audio: "/songs/Tu ha kahan.mp3",
    artist: "David Stone",
  },
];

function QuickAccess({
  onSongSelect,
  favorites = [],
  onFavoriteToggle,
}) {
  return (
    <section className="quick-section">

      <div className="quick-heading">
        <h2>Quick Access</h2>
        <span>See all</span>
      </div>

      <div className="quick-grid">
        {quickSongs.map((song) => {

          const isFavorite = favorites.some(
            (item) => item.title === song.title
          );

          return (
            <div className="quick-card" key={song.title}>

              <img
                className="quick-image"
                src={song.image}
                alt={song.title}
              />

              <div className="quick-info">
                <h3>{song.title}</h3>

                <span className="quick-artist">
                  {song.artist}
                </span>
              </div>

              <div className="quick-actions">

                <button
                  className="favorite-button"
                  onClick={() => onFavoriteToggle(song)}
                  aria-label={
                    isFavorite
                      ? "Remove from favorites"
                      : "Add to favorites"
                  }
                >
                  {isFavorite ? "♥" : "♡"}
                </button>

                <button
                  className="quick-play"
                  onClick={() => onSongSelect(song)}
                  aria-label={`Play ${song.title}`}
                >
                  ▶
                </button>

              </div>

            </div>
          );
        })}
      </div>

    </section>
  );
}

export default QuickAccess;