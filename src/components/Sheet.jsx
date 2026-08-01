import React from 'react';

export default function Sheet({ sheetIndex, currentSheetIndex, totalSheets, frontContent, backContent }) {
  const isFlipped = sheetIndex < currentSheetIndex;
  
  // Elevate active flipping sheet to top z-index (100) to prevent clipping/jittering
  const isCurrentlyFlipping = sheetIndex === currentSheetIndex - 1 || sheetIndex === currentSheetIndex;
  const zIndex = isCurrentlyFlipping 
    ? 100 
    : (isFlipped ? sheetIndex + 1 : totalSheets - sheetIndex);

  return (
    <div 
      className={`sheet sheet-${sheetIndex} ${isFlipped ? 'flipped' : ''}`} 
      style={{ zIndex }}
    >
      <div className="page page-front">
        {frontContent}
      </div>
      <div className="page page-back">
        {backContent}
      </div>
    </div>
  );
}
