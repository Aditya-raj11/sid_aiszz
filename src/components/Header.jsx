import React, { useState } from 'react';

export default function Header({ 
  isPlayingMusic, 
  toggleMusic, 
  currentSongTitle, 
  nextSong, 
  toggleParticles, 
  particlesEnabled, 
  jumpToSheet, 
  toggleFullscreen 
}) {
  const [showToc, setShowToc] = useState(false);

  const chapters = [
    { sheet: 0, label: "Front Cover", icon: "fa-book-open" },
    { sheet: 1, label: "Chapter I: The First Spark", icon: "fa-camera-retro" },
    { sheet: 2, label: "Chapter II: Vizag & Whisky", icon: "fa-umbrella-beach" },
    { sheet: 3, label: "Chapter III: Puri & Temple Trip", icon: "fa-gopuram" },
    { sheet: 4, label: "Chapter IV: Aiszz's Birthday", icon: "fa-cake-candles" },
    { sheet: 5, label: "Chapter V: Private Dates & Squad", icon: "fa-wine-glass" },
    { sheet: 6, label: "Chapter VI: Memory Vault (Video)", icon: "fa-clapperboard" },
    { sheet: 7, label: "Chapter VII: Future Wishes & Letter", icon: "fa-envelope-heart" },
    { sheet: 8, label: "Back Cover", icon: "fa-book" },
  ];

  return (
    <header className="app-header">
      <div className="brand">
        <i className="fa-solid fa-heart heart-pulse"></i>
        <span className="brand-title">Sidd & Aiszz</span>
        <span className="brand-badge">1st Anniversary</span>
      </div>

      <nav className="nav-controls">
        {/* Music Player Widget */}
        <div className="music-widget">
          <button 
            className={`icon-btn ${isPlayingMusic ? 'playing' : ''}`} 
            onClick={toggleMusic} 
            title="Play/Pause Background Music"
          >
            <i className={`fa-solid ${isPlayingMusic ? 'fa-pause' : 'fa-music'}`}></i>
          </button>
          <div className="music-info">
            <span className="song-title">{currentSongTitle}</span>
            <div className="music-progress-bar">
              <div className="music-progress" style={{ width: isPlayingMusic ? '60%' : '0%' }}></div>
            </div>
          </div>
          <button className="icon-btn-sm" onClick={nextSong} title="Next Track">
            <i className="fa-solid fa-forward-step"></i>
          </button>
        </div>

        {/* Particles Toggle */}
        <button 
          className="icon-btn" 
          onClick={toggleParticles} 
          style={{ opacity: particlesEnabled ? 1 : 0.4 }}
          title="Toggle Romantic Sparkles"
        >
          <i className="fa-solid fa-sparkles"></i>
        </button>

        {/* Table of Contents */}
        <div className="toc-dropdown">
          <button className="toc-btn" onClick={() => setShowToc(!showToc)}>
            <i className="fa-solid fa-book-bookmark"></i>
            <span>Chapters</span>
          </button>
          {showToc && (
            <div className="toc-menu">
              {chapters.map((ch) => (
                <button 
                  key={ch.sheet} 
                  onClick={() => {
                    jumpToSheet(ch.sheet);
                    setShowToc(false);
                  }}
                >
                  <i className={`fa-solid ${ch.icon}`}></i> {ch.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Fullscreen Button */}
        <button className="icon-btn" onClick={toggleFullscreen} title="Toggle Fullscreen">
          <i className="fa-solid fa-expand"></i>
        </button>
      </nav>
    </header>
  );
}
