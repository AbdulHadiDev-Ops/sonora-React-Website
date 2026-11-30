
import React from "react";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero-section">

      <div className="hero-content">
        <span className="hero-tag">
          ✦ YOUR MUSIC EXPERIENCE
        </span>

        <h1>
          Feel the <span>Music.</span>
          <br />
          Live the Moment.
        </h1>

        <p>
          Discover new sounds, explore your favorite artists
          and create your own musical journey.
        </p>

        <div className="hero-buttons">
          <button className="hero-play-btn">
            ▶ Start Listening
          </button>

          <button className="hero-explore-btn">
            Explore Music
          </button>
        </div>

        <div className="hero-stats">
          <div>
            <h3>50M+</h3>
            <span>Tracks</span>
          </div>

          <div>
            <h3>10M+</h3>
            <span>Listeners</span>
          </div>

          <div>
            <h3>100K+</h3>
            <span>Artists</span>
          </div>
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-circle circle-one"></div>
        <div className="hero-circle circle-two"></div>

        <div className="hero-image-card">
          <img
            src="https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=700"
            alt="Music concert"
          />

          <div className="hero-image-info">
            <span>NOW PLAYING</span>
            <h3>Music For Life</h3>
            <p>Feel every beat ♫</p>
          </div>
        </div>

        <div className="floating-music">♫</div>
      </div>

    </section>
  );
}

export default Hero;
