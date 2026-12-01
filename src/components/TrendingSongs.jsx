
import React from "react";
import "./TrendingSongs.css";

export const trendingSongs = [
  {
    title: "Alfaaz",
    artist: "Hamza Malik,Zain Zohaib",
    image: "https://i.scdn.co/image/ab67616d00001e026e9e64025043feb3999aa13b",
    audio: "/songs/Alfaaz.mp3",
  },
  {
    title: "Barsaat",
    artist: "Banjaare",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMRNvc61TDMZp_aaQqXVU7_AcF2GyIpsCVU7ml2kXfzU7Ht4vkxWT-JkcG&s=10",
    audio: "/songs/Bairan_BarsaatBanjaara_Haryanvi.mp3",
  },
  {
    title: "Achi Lagti Ho",
    artist: "Narayan",
    image: "https://c.saavncdn.com/670/Achchi-Lagti-Ho-Hindi-2026-20260707224601-500x500.jpg",
    audio: "/songs/achi_lagti_ho.mp3",
  },
  {
    title: "Ye Jism Hai To Kya",
    artist: "Yeh Jism Guitar",
    image: "https://i1.sndcdn.com/artworks-zQqPHqx9iz8WNy8V-z78vUg-t500x500.jpg",
    audio: "/songs/Ye jism hai to kya.mp3",
  },
];

function TrendingSongs({
  onSongSelect,
  favorites = [],
  onFavoriteToggle,
}) {
  return (
    <section className="trending-section">
      <div className="trending-heading">
        <div>
          <p className="trending-subtitle">WHAT'S HOT</p>
          <h2>Trending Songs</h2>
        </div>

        <button className="trending-see-all">See all</button>
      </div>

      <div className="trending-grid">
        {trendingSongs.map((song, index) => {
          const isFavorite = favorites.some(
            (item) => item.title === song.title
          );

          return (
            <div className="trending-card" key={index}>
              <div className="trending-cover">
                <img src={song.image} alt={song.title} />

                <button
                  className="trending-play"
                  onClick={() => onSongSelect(song)}
                >
                  ▶
                </button>
              </div>

              <h3>{song.title}</h3>
              <p>{song.artist}</p>

              <button
                className="favorite-button"
                onClick={() => onFavoriteToggle(song)}
                aria-label="Toggle favorite"
              >
                {isFavorite ? "❤️" : "♡"}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default TrendingSongs;
