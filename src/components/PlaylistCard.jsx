import React from 'react';

export default function PlaylistCard({ playlist, currentSongIndex, selectSong }) {
  return (
    <div className="playlist-container">
      {playlist.map((song, idx) => (
        <div 
          key={idx} 
          className={`playlist-item ${idx === currentSongIndex ? 'active' : ''}`}
          onClick={() => selectSong(idx)}
        >
          <div className="song-icon">
            <i className={`fa-solid ${idx === currentSongIndex ? 'fa-circle-pause' : 'fa-circle-play'}`}></i>
          </div>
          <div className="song-meta">
            <span className="song-name">{song.title}</span>
            <span className="movie-name">{song.vibe}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
