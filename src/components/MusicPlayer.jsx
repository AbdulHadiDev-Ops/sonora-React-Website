
import React, { useState, useRef, useEffect } from "react";
import "./MusicPlayer.css";

function MusicPlayer({ selectedSong }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(0.7);

  const audioRef = useRef(null);

  // Play selected song
  useEffect(() => {
    if (!selectedSong || !audioRef.current) return;

    const audio = audioRef.current;

    audio.src = selectedSong.audio;
    audio.load();

    audio.play()
      .then(() => setIsPlaying(true))
      .catch((error) => {
        console.error("Song playback error:", error);
        setIsPlaying(false);
      });

    setProgress(0);
    setCurrentTime(0);

  }, [selectedSong]);

  // Play / Pause
  const togglePlay = async () => {
    const audio = audioRef.current;

    if (!audio || !audio.src) return;

    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch (error) {
        console.error(error);
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  // Restart Song from Beginning
  const restartSong = async () => {
    const audio = audioRef.current;

    if (!audio || !audio.src) return;

    audio.currentTime = 0;

    setProgress(0);
    setCurrentTime(0);

    try {
      await audio.play();
      setIsPlaying(true);
    } catch (error) {
      console.error("Restart error:", error);
    }
  };

  // Update Progress
  const updateProgress = () => {
    const audio = audioRef.current;

    if (!audio) return;

    setCurrentTime(audio.currentTime);
    setDuration(audio.duration || 0);

    if (audio.duration) {
      setProgress(
        (audio.currentTime / audio.duration) * 100
      );
    }
  };

  // Seek Song
  const seekSong = (e) => {
    const audio = audioRef.current;

    if (!audio || !audio.duration) return;

    audio.currentTime =
      (Number(e.target.value) / 100) * audio.duration;
  };

  // Volume Control
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  // Format Time
  const formatTime = (time) => {
    if (!Number.isFinite(time)) return "0:00";

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${minutes}:${String(seconds).padStart(2, "0")}`;
  };

  return (
    <div className="music-player">

      <audio
        ref={audioRef}
        onTimeUpdate={updateProgress}
        onLoadedMetadata={updateProgress}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {/* Song Information */}
      <div className="player-song">

        <img
          src={
            selectedSong?.image ||
            "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=200"
          }
          alt="Song cover"
        />

        <div className="player-song-info">
          <h4>{selectedSong?.title || "Select a Song"}</h4>
          <p>{selectedSong?.artist || "Choose your music"}</p>
        </div>

        <button className="player-heart">♡</button>

      </div>

      {/* Music Controls */}
      <div className="player-controls">

        <div className="control-buttons">

          <button>⤨</button>

          <button>⏮</button>

          <button
            className="play-pause"
            onClick={togglePlay}
          >
            {isPlaying ? "Ⅱ" : "▶"}
          </button>

          <button>⏭</button>

          {/* Restart Button */}
          <button
            onClick={restartSong}
            title="Restart Song"
          >
            ↻
          </button>

        </div>

        {/* Progress Bar */}
        <div className="player-progress">

          <span>{formatTime(currentTime)}</span>

          <input
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={seekSong}
            className="progress-slider"
          />

          <span>{formatTime(duration)}</span>

        </div>

      </div>

      {/* Volume */}
      <div className="player-volume">

        <span>♫</span>

        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
        />

      </div>

    </div>
  );
}

export default MusicPlayer;
