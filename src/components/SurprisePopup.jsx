import React from 'react';

export default function SurprisePopup({ type, onClose }) {
  return (
    <div className="surprise-overlay" onClick={onClose}>
      <div className="surprise-card" onClick={(e) => e.stopPropagation()}>
        {type === 'birthday' && (
          <>
            <div className="surprise-emoji-row">🎂 🎉 🥳 🎈 🎁</div>
            <h2 className="surprise-title">Birthday Surprise!</h2>
            <p className="surprise-text">
              Happy belated birthday Aiszz! 🎂✨<br/>
              Remember how Sidd made this day extra special for you?<br/>
              We were all there cheering for you both! 🥰
            </p>
            <div className="surprise-emoji-row">💖 🎊 💃 🕺 💖</div>
          </>
        )}

        {type === 'anniversary' && (
          <>
            <div className="surprise-emoji-row">👩‍❤️‍👨 ❤️ 🥂 ✨ 💐</div>
            <h2 className="surprise-title">Happy 1st Anniversary of Being a Couple!</h2>
            <p className="surprise-text">
              Sidd & Aiszz, you two are genuinely the cutest couple I know! 🥹<br/><br/>
              From stone-paper-scissors food battles to Vizag beach walks with Whisky 🐾,
              every moment of your relationship is pure gold.<br/><br/>
              Here's to 1 year of being together and many more years of love, chaos & laughter! 🎉❤️
            </p>
            <div className="surprise-counter">
              <div className="counter-item">
                <span className="counter-num">365</span>
                <span className="counter-label">Days Together</span>
              </div>
              <div className="counter-item">
                <span className="counter-num">1</span>
                <span className="counter-label">Year as a Couple</span>
              </div>
            </div>
          </>
        )}

        <button className="surprise-close-btn" onClick={onClose}>
          <i className="fa-solid fa-heart"></i> Close & Continue Reading
        </button>
      </div>
    </div>
  );
}
