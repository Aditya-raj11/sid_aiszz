import React from 'react';

export default function LightboxModal({ image, onClose }) {
  if (!image) return null;

  return (
    <div className="lightbox-modal" onClick={onClose}>
      <button className="lightbox-close" onClick={onClose}>&times;</button>
      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        <img src={image.src} alt={image.caption || "Zoomed Photo"} />
        <p className="lightbox-caption">{image.caption || "Sidd & Aiszz Memory"}</p>
      </div>
    </div>
  );
}
