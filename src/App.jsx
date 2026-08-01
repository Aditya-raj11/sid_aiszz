import React, { useState, useEffect, useRef, useCallback } from 'react';
import Header from './components/Header';
import FlipBook from './components/FlipBook';
import ParticleCanvas from './components/ParticleCanvas';
import LightboxModal from './components/LightboxModal';
import ConfettiBurst from './components/ConfettiBurst';
import SurprisePopup from './components/SurprisePopup';

export default function App() {
  const [currentSheet, setCurrentSheet] = useState(0);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [currentSongTitle, setCurrentSongTitle] = useState("Tum Se Hi - Jab We Met");
  const [particlesEnabled, setParticlesEnabled] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showSurprise, setShowSurprise] = useState(false);
  const [surpriseType, setSurpriseType] = useState(null);

  // Audio element references for continuous, non-restarting playback
  const tumSeHiAudioRef = useRef(null);
  const yaaronAudioRef = useRef(null);
  const audioCtxRef = useRef(null);

  // Initialize HTML5 Audio elements on mount
  useEffect(() => {
    const tumAudio = new Audio('tum-se-hi-jab-we-met-320-kbps_GwrpGQ8N.mp3');
    tumAudio.loop = true;
    tumSeHiAudioRef.current = tumAudio;

    const yaaronAudio = new Audio('k-k-yaaron-mp3pm_FSrpbXAK.mp3');
    yaaronAudio.loop = true;
    yaaronAudioRef.current = yaaronAudio;

    return () => {
      if (tumSeHiAudioRef.current) {
        tumSeHiAudioRef.current.pause();
      }
      if (yaaronAudioRef.current) {
        yaaronAudioRef.current.pause();
      }
    };
  }, []);

  // Web Audio Context for Page Flip Sound Effect
  const playFlipSound = () => {
    try {
      if (!audioCtxRef.current) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        audioCtxRef.current = new AudioContext();
      }
      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume();
      }
      const audioCtx = audioCtxRef.current;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(150, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(40, audioCtx.currentTime + 0.15);

      gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.15);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start();
      osc.stop(audioCtx.currentTime + 0.15);
    } catch (e) {}
  };

  // Sync audio playback when page/sheet changes or music play/pause toggles
  const syncAudioPlayback = useCallback((playingState, sheetIndex) => {
    const tumAudio = tumSeHiAudioRef.current;
    const yaaronAudio = yaaronAudioRef.current;

    if (!tumAudio || !yaaronAudio) return;

    if (!playingState) {
      // Pause both without resetting currentTime
      tumAudio.pause();
      yaaronAudio.pause();
      return;
    }

    // Sheet 2 is Page 4 (Vizag / Friendship Anthem page)
    if (sheetIndex === 2) {
      // Pause Tum Se Hi (preserves currentTime) & resume Yaaron Dosti
      tumAudio.pause();
      yaaronAudio.play().catch(() => {});
      setCurrentSongTitle("Yaaron Dosti Badi Hi Haseen Hai - KK");
    } else {
      // Pause Yaaron Dosti & resume Tum Se Hi from exact currentTime (DO NOT RESTART)
      yaaronAudio.pause();
      tumAudio.play().catch(() => {});
      setCurrentSongTitle("Tum Se Hi - Jab We Met");
    }
  }, []);

  // Handle Play / Pause button toggle
  const toggleMusic = () => {
    const newState = !isPlayingMusic;
    setIsPlayingMusic(newState);
    syncAudioPlayback(newState, currentSheet);
  };

  // Auto-play audio when navigating pages (if user has enabled music)
  useEffect(() => {
    syncAudioPlayback(isPlayingMusic, currentSheet);
  }, [currentSheet, isPlayingMusic, syncAudioPlayback]);

  // ===== AUTOMATICALLY PAUSE BACKGROUND MUSIC WHEN ANY VIDEO PLAYS =====
  useEffect(() => {
    const handleVideoPlay = (e) => {
      if (e.target && e.target.tagName === 'VIDEO') {
        // Pause background music while video plays
        if (tumSeHiAudioRef.current) tumSeHiAudioRef.current.pause();
        if (yaaronAudioRef.current) yaaronAudioRef.current.pause();
        setIsPlayingMusic(false);
      }
    };

    document.addEventListener('play', handleVideoPlay, true);
    return () => {
      document.removeEventListener('play', handleVideoPlay, true);
    };
  }, []);

  // Handle first user interaction to unlock browser audio policy
  const handlePageChangeWithAudio = (newSheetIndex) => {
    playFlipSound();
    setCurrentSheet(newSheetIndex);
    
    // Auto-start music on first page turn if not already started
    if (!isPlayingMusic && newSheetIndex > 0) {
      setIsPlayingMusic(true);
      syncAudioPlayback(true, newSheetIndex);
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  };

  // ===== SURPRISES: Confetti on certain pages =====
  useEffect(() => {
    if (currentSheet === 1 || currentSheet === 4 || currentSheet === 8) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }

    if (currentSheet === 4) {
      setTimeout(() => {
        setSurpriseType('birthday');
        setShowSurprise(true);
      }, 1500);
    }

    if (currentSheet === 8) {
      setTimeout(() => {
        setSurpriseType('anniversary');
        setShowSurprise(true);
      }, 2000);
    }
  }, [currentSheet]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') {
        if (currentSheet < 8) {
          handlePageChangeWithAudio(currentSheet + 1);
        }
      } else if (e.key === 'ArrowLeft') {
        if (currentSheet > 0) {
          handlePageChangeWithAudio(currentSheet - 1);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSheet, isPlayingMusic]);

  return (
    <div className="app-container">
      <ParticleCanvas enabled={particlesEnabled} />

      {showConfetti && <ConfettiBurst />}

      <Header
        isPlayingMusic={isPlayingMusic}
        toggleMusic={toggleMusic}
        currentSongTitle={currentSongTitle}
        nextSong={() => {
          // Manual track switch toggles between Tum Se Hi and Yaaron Dosti
          const targetSheet = currentSheet === 2 ? 1 : 2;
          handlePageChangeWithAudio(targetSheet);
        }}
        toggleParticles={() => setParticlesEnabled(!particlesEnabled)}
        particlesEnabled={particlesEnabled}
        jumpToSheet={(sheet) => {
          handlePageChangeWithAudio(sheet);
        }}
        toggleFullscreen={toggleFullscreen}
      />

      <FlipBook
        currentSheet={currentSheet}
        setCurrentSheet={handlePageChangeWithAudio}
        onOpenPhoto={(src, caption) => setSelectedImage({ src, caption })}
        playFlipSound={playFlipSound}
        playlist={[
          { title: "Tum Se Hi - Jab We Met", vibe: "Default Couple Love Story ❤️" },
          { title: "Yaaron Dosti Badi Hi Haseen Hai", vibe: "Squad & Friendship Anthem 🤝😂" }
        ]}
        currentSongIndex={currentSheet === 2 ? 1 : 0}
        selectSong={(idx) => {
          const targetSheet = idx === 1 ? 2 : 1;
          handlePageChangeWithAudio(targetSheet);
        }}
        isFriendshipPage={currentSheet === 2}
      />

      <footer className="app-footer">
        <div className="footer-page-indicator">
          <span>{currentSheet === 0 ? "Cover Page" : `Sheet ${currentSheet} of 8`}</span>
        </div>
        <div className="footer-hints">
          <span><i className="fa-solid fa-keyboard"></i> Use Left & Right Arrow keys or navigation buttons to flip pages</span>
        </div>
      </footer>

      <LightboxModal
        image={selectedImage}
        onClose={() => setSelectedImage(null)}
      />

      {showSurprise && (
        <SurprisePopup 
          type={surpriseType} 
          onClose={() => setShowSurprise(false)} 
        />
      )}
    </div>
  );
}
