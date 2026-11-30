
import React from "react";
import "./PopularArtists.css";

const artists = [
  {
    name: "The Weeknd",
    type: "Artist",
    image: "https://hips.hearstapps.com/hmg-prod/images/bad-bunny-performs-during-his-most-wanted-tour-at-barclays-news-photo-1757017718.pjpeg?crop=0.736xw:1.00xh;0.195xw,0&resize=640:*",
  },
  {
    name: "Drake",
    type: "Artist",
    image: "https://assets.capitalfm.com/2025/07/billie-eilish-1740082839-editorial-short-form-1.jpg",
  },
  {
    name: "Ed Sheeran",
    type: "Artist",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQMsRH4pirKJfbZ4TEahmdJypryYc6rSX0yeRwyDIs03SttbUKI5VNLfM&s=10",
  },
  {
    name: "Taylor Swift",
    type: "Artist",
    image: "https://storage.ghost.io/c/60/70/60704230-225f-4e1e-97b0-46ab38fbc08d/content/images/2025/11/ae.coachella.postmalonereview.A.DS_-3254167462.jpg",
  },
];

function PopularArtists() {
  return (
    <section className="section">
      <div className="section-heading">
        <div>
          <h2>Popular Artists</h2>
          <p>Discover artists you might like</p>
        </div>

        <button>See all</button>
      </div>

      <div className="artist-grid">
        {artists.map((artist, index) => (
          <div className="artist-card" key={index}>
            <img src={artist.image} alt={artist.name} />
            <h3>{artist.name}</h3>
            <p>{artist.type}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default PopularArtists;
