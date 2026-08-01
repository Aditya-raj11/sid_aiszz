import React, { useState } from 'react';

export default function WishGeneratorCard() {
  const wishes = [
    "Wishing Sidd & Aiszz endless laughter, great food dates, and unconditional love! May you two always smile and support each other! 🌟❤️",
    "Happy 1st Anniversary Sidd & Aiszz! May your bond grow sweeter and happier with every passing day! 🥂✨",
    "To my favorite couple: May your future be filled with fun travel adventures, late-night chats, and delicious food dates! 📸💖",
    "From your first photo together to 1 year as a couple, seeing your bond has been pure joy! Wishing you tons of happiness! 🍕🎉",
    "Here's to 365 days of being a couple and many more awesome memories to come! Sidd & Aiszz! 💖✨",
    "May your bond always be filled with trust, warm hugs, and silly laughs! Staying awesome together! 😂❤️",
    "Sidd & Aiszz, may your journey bring smiles to everyone around you. Wishing you both endless happiness as a couple! 👑😎"
  ];

  const [index, setIndex] = useState(0);

  const nextWish = () => {
    setIndex((prev) => (prev + 1) % wishes.length);
  };

  return (
    <div className="wish-generator-card">
      <h3><i className="fa-solid fa-wand-magic-sparkles"></i> Best Friend's Wishes</h3>
      <p className="card-desc">Click below to unlock heartfelt wishes for Sidd & Aiszz!</p>

      <div className="wish-display-box">
        "{wishes[index]}"
      </div>

      <button className="wish-btn" onClick={nextWish}>
        <i className="fa-solid fa-arrows-rotate"></i> Generate Next Wish
      </button>

      <div className="interactive-blessing-stamp">
        <i className="fa-solid fa-heart"></i>
        <span>Best Couple 2026</span>
      </div>
    </div>
  );
}
