import React, { useState } from 'react';
import Sheet from './Sheet';
import PlaylistCard from './PlaylistCard';
import WishGeneratorCard from './WishGeneratorCard';

export default function FlipBook({ 
  currentSheet, 
  setCurrentSheet, 
  onOpenPhoto, 
  playFlipSound,
  playlist,
  currentSongIndex,
  selectSong,
  isFriendshipPage
}) {
  const [showSecretNote, setShowSecretNote] = useState(false);
  const [doubleClickSecret, setDoubleClickSecret] = useState(false);
  const totalSheets = 9;
  const fullVideoSrc = import.meta.env.VITE_FULL_VIDEO_URL || 'food_game.mp4';
  const videoNoteSrc = import.meta.env.VITE_VIDEO_NOTE_URL || 'video_note.mp4';

  const handleNext = () => {
    if (currentSheet < totalSheets) {
      playFlipSound();
      setCurrentSheet((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentSheet > 0) {
      playFlipSound();
      setCurrentSheet((prev) => prev - 1);
    }
  };

  return (
    <main className="flipbook-wrapper">
      <button 
        className="flip-nav-btn flip-prev" 
        onClick={handlePrev} 
        disabled={currentSheet === 0}
        title="Previous Page"
      >
        <i className="fa-solid fa-chevron-left"></i>
      </button>

      <div className="book-stage">
        <div className="book-spine"></div>
        <div className="book">

          {/* ============ SHEET 0: FRONT COVER & WELCOME ============ */}
          <Sheet
            sheetIndex={0}
            currentSheetIndex={currentSheet}
            totalSheets={totalSheets}
            frontContent={
              <div className="cover-page">
                <div className="cover-inner">
                  <div className="cover-border">
                    <div className="gold-seal">
                      <i className="fa-solid fa-ribbon"></i>
                      <span>1 YEAR</span>
                    </div>
                    <div className="cover-heart-ring">
                      <i className="fa-solid fa-heart"></i>
                    </div>
                    <h1 className="cover-title">
                      Sidd & Aiszz
                    </h1>
                    <p className="cover-subtitle">1st Anniversary of Being a Couple</p>
                    <div className="cover-date">
                      <span>Est. 2025 • 365 Days of Love as a Couple</span>
                    </div>
                    <div className="cover-decor-cutout">
                      <img 
                        src="lingraj temple with whole group.jpg" 
                        alt="Squad Cover Photo" 
                        className="cover-photo-thumb" 
                      />
                    </div>
                    <button className="open-book-btn" onClick={handleNext}>
                      <span>Open Memory Book</span>
                      <i className="fa-solid fa-arrow-right"></i>
                    </button>
                    <p className="cover-credit">Crafted with endless love by your closest friend ❤️</p>
                  </div>
                </div>
              </div>
            }
            backContent={
              <div className="page-content paper-page">
                <div className="paper-texture"></div>
                <div className="chapter-header">
                  <span className="chapter-num">Welcome</span>
                  <h2>1 Year of Pure Love</h2>
                  <p className="handwritten-subtitle">"To Sidd & Aiszz..."</p>
                </div>
                <div className="scrapbook-note tape-center">
                  <p className="handwritten-note">
                    <i className="fa-solid fa-quote-left"></i> Here is a collection of your sweetest moments, spontaneous trips, squad laughs, and unforgettable memories from your first year together!
                  </p>
                </div>
                <div 
                  className="group-photo-badge" 
                  onClick={() => onOpenPhoto('lingraj temple with whole group.jpg', 'Squad at Lingaraj Temple 🕌')}
                >
                  <img src="lingraj temple with whole group.jpg" alt="Squad Group Photo" />
                  <p className="caption">The Squad at Lingaraj Temple 🕌</p>
                </div>
                <div className="page-number">Page 1</div>
              </div>
            }
          />

          {/* ============ SHEET 1: CHAPTER I - THE FIRST SPARK ============ */}
          <Sheet
            sheetIndex={1}
            currentSheetIndex={currentSheet}
            totalSheets={totalSheets}
            frontContent={
              <div className="page-content paper-page">
                <div className="paper-texture"></div>
                <div className="chapter-header">
                  <span className="chapter-num">Chapter I</span>
                  <h2>The First Spark</h2>
                  <p className="handwritten-subtitle">"First time they sat like a couple 😂"</p>
                </div>
                <div className="scrapbook-layout layout-grid-2">
                  <div 
                    className="polaroid-frame tape-top-left"
                    onClick={() => onOpenPhoto('first time i take photo of them.jpg', 'First time they sat like a couple 😂✨')}
                  >
                    <div className="tape tape-1"></div>
                    <img src="first time i take photo of them.jpg" alt="First photo of Sidd & Aiszz" />
                    <p className="caption">First time they sat like a couple 😂✨</p>
                  </div>
                  <div 
                    className="polaroid-frame tape-top-right"
                    onClick={() => onOpenPhoto('first time i take photo of them (2).jpg', 'Unspoken chemistry & genuine smiles 😂')}
                  >
                    <div className="tape tape-2"></div>
                    <img src="first time i take photo of them (2).jpg" alt="First photo memory 2" />
                    <p className="caption">Unspoken chemistry & genuine smiles 😂</p>
                  </div>
                </div>
                <div className="page-number">Page 2</div>
              </div>
            }
            backContent={
              <div className="page-content paper-page">
                <div className="paper-texture"></div>
                <div className="scrapbook-layout layout-collage-3">
                  <div 
                    className="polaroid-frame frame-rotate-neg"
                    onClick={() => onOpenPhoto('first time i take photo of them (3).jpg', 'Unfiltered laughter & happiness')}
                  >
                    <img src="first time i take photo of them (3).jpg" alt="First memories 3" />
                    <p className="caption">Unfiltered laughter & happiness</p>
                  </div>
                  <div 
                    className="polaroid-frame frame-rotate-pos"
                    onClick={() => onOpenPhoto('first time i take photo of them (4).jpg', 'Side by side always')}
                  >
                    <img src="first time i take photo of them (4).jpg" alt="First memories 4" />
                    <p className="caption">Side by side always</p>
                  </div>
                  <div 
                    className="circular-stamp-frame"
                    onClick={() => onOpenPhoto('first time i take photo of them (5).jpg', 'Original Moment')}
                  >
                    <img src="first time i take photo of them (5).jpg" alt="First memories 5" />
                    <span className="stamp-badge">Original Moment</span>
                  </div>
                </div>
                <div className="scraps-gallery-mini">
                  {['6', '7', '8', '9'].map((num) => (
                    <img 
                      key={num}
                      src={`first time i take photo of them (${num}).jpg`} 
                      className="mini-thumb" 
                      alt={`Thumb ${num}`}
                      onClick={() => onOpenPhoto(`first time i take photo of them (${num}).jpg`, `First memory #${num}`)}
                    />
                  ))}
                </div>
                <div className="page-number">Page 3</div>
              </div>
            }
          />

          {/* ============ SHEET 2: CHAPTER II - VIZAG & WHISKY (Page 4) ============
              AUTO-SWITCHES SONG TO "Yaaron Dosti Badi Hi Haseen Hai"
          */}
          <Sheet
            sheetIndex={2}
            currentSheetIndex={currentSheet}
            totalSheets={totalSheets}
            frontContent={
              <div className="page-content paper-page">
                <div className="paper-texture"></div>
                <div className="chapter-header">
                  <span className="chapter-num">Chapter II</span>
                  <h2>Vizag & Beach Waves</h2>
                  <p className="handwritten-subtitle">"Salty air, ocean waves, and memories with Whisky!"</p>
                </div>

                {/* FUN SONG CHANGE BANNER */}
                {isFriendshipPage && (
                  <div className="song-change-banner">
                    <div className="song-change-inner">
                      <span className="song-change-emoji">🎵😂🎶</span>
                      <p className="song-change-text">
                        <strong>Did you remember this song?</strong> 😂😂😂<br/>
                        <em>"Yaaron Dosti Badi Hi Haseen Hai..."</em>
                      </p>
                      <span className="song-change-emoji">🤣🎵🤝</span>
                    </div>
                  </div>
                )}

                <div className="scrapbook-layout layout-hero-center">
                  <div 
                    className="polaroid-frame polaroid-lg tape-center"
                    onClick={() => onOpenPhoto('Me aiswarya and siddd with wiskyy in vizag.jpg', 'Sidd, Aiszz & Whisky chilling in Vizag 🐾🌊')}
                  >
                    <div className="tape tape-3"></div>
                    <img src="Me aiswarya and siddd with wiskyy in vizag.jpg" alt="With Whisky in Vizag" />
                    <p className="caption">Sidd, Aiszz & Whisky chilling in Vizag 🐾🌊</p>
                  </div>
                </div>
                <div className="scrapbook-note stamp-box">
                  <p className="note-text"><i className="fa-solid fa-compass"></i> Location Tag: Vizag Coast</p>
                </div>
                <div className="page-number">Page 4</div>
              </div>
            }
            backContent={
              <div className="page-content paper-page">
                <div className="paper-texture"></div>
                <div className="scrapbook-layout layout-grid-2">
                  <div 
                    className="polaroid-frame frame-rotate-pos"
                    onClick={() => onOpenPhoto('aiswarya and sid in vizag.jpg', 'Sunset romance by Vizag sea shore 🌅')}
                  >
                    <div className="tape tape-1"></div>
                    <img src="aiswarya and sid in vizag.jpg" alt="Aiszz and Sidd in Vizag" />
                    <p className="caption">Sunset romance by Vizag sea shore 🌅</p>
                  </div>
                  <div 
                    className="polaroid-frame frame-rotate-neg"
                    onClick={() => onOpenPhoto('aiswarya and sid in vizag (2).jpg', 'Holding hands through every adventure')}
                  >
                    <div className="tape tape-2"></div>
                    <img src="aiswarya and sid in vizag (2).jpg" alt="Aiszz and Sidd in Vizag 2" />
                    <p className="caption">Holding hands through every adventure</p>
                  </div>
                </div>
                <div className="love-quote-card">
                  <i className="fa-solid fa-heart-circle-bolt"></i>
                  <p>"In your arms is where I belong, today, tomorrow, and for all our years to come."</p>
                </div>
                <div className="page-number">Page 5</div>
              </div>
            }
          />

          {/* ============ SHEET 3: CHAPTER III - PURI & SACRED BLESSINGS ============ */}
          <Sheet
            sheetIndex={3}
            currentSheetIndex={currentSheet}
            totalSheets={totalSheets}
            frontContent={
              <div className="page-content paper-page">
                <div className="paper-texture"></div>
                <div className="chapter-header">
                  <span className="chapter-num">Chapter III</span>
                  <h2>Puri & Sacred Blessings</h2>
                  <p className="handwritten-subtitle">"Blessed togetherness & squad journeys."</p>
                </div>
                <div className="scrapbook-layout layout-hero-center">
                  <div 
                    className="polaroid-frame polaroid-lg tape-top-left"
                    onClick={() => onOpenPhoto('aiswarya in sid in puri.jpg', 'Divine blessings & smiles at Puri Beach 🙏✨')}
                  >
                    <div className="tape tape-3"></div>
                    <img src="aiswarya in sid in puri.jpg" alt="Sidd and Aiszz in Puri" />
                    <p className="caption">Divine blessings & smiles at Puri Beach 🙏✨</p>
                  </div>
                </div>
                <div className="page-number">Page 6</div>
              </div>
            }
            backContent={
              <div className="page-content paper-page">
                <div className="paper-texture"></div>
                <div className="scrapbook-layout layout-hero-center">
                  <div 
                    className="polaroid-frame polaroid-lg tape-top-right"
                    onClick={() => onOpenPhoto('lingraj temple with whole group.jpg', 'Lingaraj Temple with the entire squad 🕌❤️')}
                  >
                    <div className="tape tape-1"></div>
                    <img src="lingraj temple with whole group.jpg" alt="Lingaraj Temple squad trip" />
                    <p className="caption">Lingaraj Temple with the entire squad 🕌❤️</p>
                  </div>
                </div>
                <div className="scrapbook-note">
                  <h3>Squad Memories</h3>
                  <p>From temple blessings to street food runs, traveling together created unforgettable memories!</p>
                </div>
                <div className="page-number">Page 7</div>
              </div>
            }
          />

          {/* ============ SHEET 4: CHAPTER IV - AISZZ'S BIRTHDAY ============ */}
          <Sheet
            sheetIndex={4}
            currentSheetIndex={currentSheet}
            totalSheets={totalSheets}
            frontContent={
              <div className="page-content paper-page">
                <div className="paper-texture"></div>
                <div className="chapter-header">
                  <span className="chapter-num">Chapter IV</span>
                  <h2>Aiszz's Birthday Special 🎂</h2>
                  <p className="handwritten-subtitle">"13th October 2025 • Celebrating Her Magical Day"</p>
                </div>
                <div className="scrapbook-layout layout-grid-2">
                  <div 
                    className="polaroid-frame frame-rotate-neg"
                    onClick={() => onOpenPhoto('aiswarya birthday 13th oct 2025.jpg', 'Birthday Queen Aiszz 👑✨')}
                  >
                    <div className="tape tape-2"></div>
                    <img src="aiswarya birthday 13th oct 2025.jpg" alt="Aiszz Birthday 1" />
                    <p className="caption">Birthday Queen Aiszz 👑✨</p>
                  </div>
                  <div 
                    className="polaroid-frame frame-rotate-pos"
                    onClick={() => onOpenPhoto('aiswarya birthday 13th oct 2025 (2).jpg', 'Making a birthday wish together 🎂')}
                  >
                    <div className="tape tape-1"></div>
                    <img src="aiswarya birthday 13th oct 2025 (2).jpg" alt="Aiszz Birthday 2" />
                    <p className="caption">Making a birthday wish together 🎂</p>
                  </div>
                </div>
                <div className="page-number">Page 8</div>
              </div>
            }
            backContent={
              <div className="page-content paper-page">
                <div className="paper-texture"></div>
                <div className="scrapbook-layout layout-collage-3">
                  {['3', '4', '5'].map((num) => (
                    <div 
                      key={num} 
                      className="polaroid-frame"
                      onClick={() => onOpenPhoto(`aiswarya birthday 13th oct 2025 (${num}).jpg`, `Birthday Celebration #${num}`)}
                    >
                      <img src={`aiswarya birthday 13th oct 2025 (${num}).jpg`} alt={`Birthday photo ${num}`} />
                      <p className="caption">Celebration memory #{num}</p>
                    </div>
                  ))}
                </div>
                <div className="birthday-badge-banner">
                  <i className="fa-solid fa-cake-candles"></i> 13th Oct 2025 Birthday Album
                </div>
                <div className="page-number">Page 9</div>
              </div>
            }
          />

          {/* ============ SHEET 5: CHAPTER V - DATE NIGHTS ============ */}
          <Sheet
            sheetIndex={5}
            currentSheetIndex={currentSheet}
            totalSheets={totalSheets}
            frontContent={
              <div className="page-content paper-page">
                <div className="paper-texture"></div>
                <div className="chapter-header">
                  <span className="chapter-num">Chapter V</span>
                  <h2>Date Nights & Candid Hearts</h2>
                  <p className="handwritten-subtitle">"Special dates, squad birthdays & stylish poses."</p>
                </div>
                <div className="scrapbook-layout layout-grid-2">
                  <div 
                    className="polaroid-frame frame-rotate-pos"
                    onClick={() => onOpenPhoto('have a date of their own aiswarya and sid.jpg', 'A special date night just for the two of them 🥂')}
                  >
                    <div className="tape tape-3"></div>
                    <img src="have a date of their own aiswarya and sid.jpg" alt="Private date of their own" />
                    <p className="caption">A special date night just for the two of them 🥂</p>
                  </div>
                  <div 
                    className="polaroid-frame frame-rotate-neg"
                    onClick={() => onOpenPhoto('posssing of sidd.jpg', 'The handsome Sidd: Killer pose 😎')}
                  >
                    <div className="tape tape-1"></div>
                    <img src="posssing of sidd.jpg" alt="Sidd posing" />
                    <p className="caption">The handsome Sidd: Killer pose 😎</p>
                  </div>
                </div>

                {/* SURPRISE: Hidden double-click easter egg */}
                <div 
                  className="hidden-surprise-zone"
                  onDoubleClick={() => setDoubleClickSecret(!doubleClickSecret)}
                  title="Try double-clicking here 👀"
                >
                  <p className="handwritten-note" style={{ textAlign: 'center', fontSize: '0.85rem', color: '#B8824B', cursor: 'pointer' }}>
                    <i className="fa-solid fa-wand-magic-sparkles"></i> Double-tap here for a secret... 👀
                  </p>
                </div>
                {doubleClickSecret && (
                  <div className="secret-message-card">
                    <p>🤫 Plot twist: Even before these photos, I always knew you two would end up together. The chemistry was TOO OBVIOUS! 😂❤️</p>
                  </div>
                )}

                <div className="page-number">Page 10</div>
              </div>
            }
            backContent={
              <div className="page-content paper-page">
                <div className="paper-texture"></div>
                <div className="scrapbook-layout layout-grid-2">
                  <div 
                    className="polaroid-frame tape-top-right"
                    onClick={() => onOpenPhoto('celebrating yashika birthday aiswarya and sid.jpg', "Celebrating Yashika's birthday together 🎉")}
                  >
                    <div className="tape tape-2"></div>
                    <img src="celebrating yashika birthday aiswarya and sid.jpg" alt="Celebrating Yashika birthday" />
                    <p className="caption">Celebrating Yashika's birthday together 🎉</p>
                  </div>
                  <div 
                    className="polaroid-frame tape-bottom"
                    onClick={() => onOpenPhoto('photooo by meeeeeee for aiswarya and sid.jpg', 'Captured with love by your best friend 📸')}
                  >
                    <div className="tape tape-3"></div>
                    <img src="photooo by meeeeeee for aiswarya and sid.jpg" alt="Photo by me for them" />
                    <p className="caption">Captured with love by your best friend 📸</p>
                  </div>
                </div>
                <div className="page-number">Page 11</div>
              </div>
            }
          />

          {/* ============ SHEET 6: CHAPTER VI - VIDEO & MILESTONES ============ */}
          <Sheet
            sheetIndex={6}
            currentSheetIndex={currentSheet}
            totalSheets={totalSheets}
            frontContent={
              <div className="page-content paper-page">
                <div className="paper-texture"></div>
                <div className="chapter-header">
                  <span className="chapter-num">Chapter VI</span>
                  <h2>The Playful Memory Vault</h2>
                  <p className="handwritten-subtitle">"Stone, Paper, Scissors... for Food Battles!"</p>
                </div>
                <div className="video-scrapbook-card">
                  <div className="video-frame-header">
                    <i className="fa-solid fa-film"></i> Live Memory Video Clip
                  </div>
                  <div className="video-container">
                    <video id="memory-video" controls>
                      <source src={fullVideoSrc} type="video/mp4" />
                      Your browser does not support video tag.
                    </video>
                  </div>
                  <div className="video-caption">
                    <p className="handwritten-note">Playing Stone Paper Scissors to decide who pays for food! Classic Sidd & Aiszz move 🍕🤣</p>
                  </div>
                </div>
                <div className="page-number">Page 12</div>
              </div>
            }
            backContent={
              <div className="page-content paper-page">
                <div className="paper-texture"></div>
                <div className="memory-stat-card">
                  <h3><i className="fa-solid fa-heart"></i> 1st Year Relationship Milestones</h3>
                  <div className="milestone-grid">
                    <div className="stat-box">
                      <span className="number">365</span>
                      <span className="label">Days Completed</span>
                    </div>
                    <div className="stat-box">
                      <span className="number">8,760</span>
                      <span className="label">Hours of Happiness</span>
                    </div>
                    <div className="stat-box">
                      <span className="number">∞</span>
                      <span className="label">Inside Jokes</span>
                    </div>
                    <div className="stat-box">
                      <span className="number">100%</span>
                      <span className="label">Pure Love</span>
                    </div>
                  </div>
                </div>
                <div className="interactive-scrapbook-envelope">
                  <button className="envelope-btn" onClick={() => setShowSecretNote(!showSecretNote)}>
                    <i className="fa-solid fa-envelope-open-text"></i>
                    <span>{showSecretNote ? "Hide Secret Note" : "Click to Read Secret Note"}</span>
                  </button>
                  {showSecretNote && (
                    <div className="envelope-popup-text">
                      <p className="handwritten-note">
                        "From your first photo together to late-night date nights and travel trips, you two prove that true love is built on laughter, care, and food battles!"
                      </p>
                    </div>
                  )}
                </div>
                <div className="page-number">Page 13</div>
              </div>
            }
          />

          {/* ============ SHEET 7: CHAPTER VII - FUTURE WISHES & ANNIVERSARY LETTER ============ */}
          <Sheet
            sheetIndex={7}
            currentSheetIndex={currentSheet}
            totalSheets={totalSheets}
            frontContent={
              <div className="page-content paper-page">
                <div className="paper-texture"></div>
                <WishGeneratorCard />
                <div className="page-number">Page 14</div>
              </div>
            }
            backContent={
              <div className="page-content paper-page">
                <div className="paper-texture"></div>
                <div className="chapter-header" style={{ marginBottom: '10px' }}>
                  <span className="chapter-num">Anniversary Letter</span>
                  <h2>To My Closest Friends</h2>
                  <p className="handwritten-subtitle">"Sidd & Aiszz"</p>
                </div>

                <div className="video-scrapbook-card" style={{ marginBottom: '10px' }}>
                  <div className="video-frame-header">
                    <i className="fa-solid fa-video"></i> Special Video Note 🎬
                  </div>
                  <div className="video-container" style={{ borderRadius: '10px', overflow: 'hidden' }}>
                    <video controls style={{ width: '100%', maxHeight: '180px', borderRadius: '8px' }}>
                      <source src={videoNoteSrc} type="video/mp4" />
                      Your browser does not support video tag.
                    </video>
                  </div>
                </div>

                <div className="back-letter" style={{ padding: '10px 14px' }}>
                  <p>"Seeing you two grow from friends into such a wonderful couple has been pure joy! As you complete your 1st year together, my heartfelt wish for you both is a future filled with love, laughter, spontaneous trips, and staying side-by-side through every adventure."</p>
                  <p className="letter-highlight">"May your bond grow stronger, sweeter, and happier with each passing day. Here's to many more beautiful memories together! ✨❤️"</p>
                  <p className="signature">- With all my love & blessings, Your Best Friend ❤️</p>
                </div>
                <div className="page-number">Page 15</div>
              </div>
            }
          />

          {/* ============ SHEET 8: BACK COVER ============ */}
          <Sheet
            sheetIndex={8}
            currentSheetIndex={currentSheet}
            totalSheets={totalSheets}
            frontContent={
              <div className="cover-page cover-back">
                <div className="cover-inner">
                  <div className="cover-border">
                    <h2 className="back-title">Happy 1st Anniversary!</h2>
                    <p className="back-names">Sidd ❤️ Aiszz</p>
                    <div className="wax-seal-lg">
                      <i className="fa-solid fa-heart"></i>
                    </div>
                    <p className="cover-subtitle">365 Days of Togetherness as a Couple</p>
                    <button className="open-book-btn" onClick={() => setCurrentSheet(0)}>
                      <i className="fa-solid fa-rotate-left"></i> Replay Memory Book
                    </button>
                  </div>
                </div>
              </div>
            }
            backContent={
              <div className="cover-page cover-back-outer">
                <div className="cover-inner">
                  <div className="cover-border">
                    <div className="gold-seal">
                      <i className="fa-solid fa-heart"></i>
                    </div>
                    <h3 className="handwritten-subtitle" style={{ fontSize: '1.4rem', marginTop: '20px' }}>Togetherness Forever</h3>
                    <p className="cover-credit">Sidd & Aiszz • Est. 2025</p>
                  </div>
                </div>
              </div>
            }
          />

        </div>
      </div>

      <button 
        className="flip-nav-btn flip-next" 
        onClick={handleNext} 
        disabled={currentSheet >= totalSheets}
        title="Next Page"
      >
        <i className="fa-solid fa-chevron-right"></i>
      </button>
    </main>
  );
}
