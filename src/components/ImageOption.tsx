import { useState } from 'react';
import './ImageOption.css';

interface ImageOptionProps {
  verseNum: number;
  optionNum: number;
  isSelected: boolean;
  onSelect: () => void;
}

function ImageOption({ verseNum, optionNum, isSelected, onSelect }: ImageOptionProps) {
  const [imageError, setImageError] = useState(false);
  const imagePath = `/output/images/verse_${String(verseNum).padStart(2, '0')}/option_${optionNum}.png`;

  return (
    <div
      className={`image-option ${isSelected ? 'selected' : ''}`}
      onClick={onSelect}
    >
      {!imageError ? (
        <img
          src={imagePath}
          alt={`Option ${optionNum}`}
          onError={() => setImageError(true)}
        />
      ) : (
        <div className="image-placeholder">
          <span>Image not found</span>
        </div>
      )}

      <span className="option-label">Option {optionNum}</span>
      {isSelected && <span className="selected-badge">✓ Selected</span>}
    </div>
  );
}

export default ImageOption;
