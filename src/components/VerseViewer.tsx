import { Verse } from '../types';
import ImageOption from './ImageOption';
import './VerseViewer.css';

interface VerseViewerProps {
  verse: Verse;
  currentIndex: number;
  totalVerses: number;
  selectedOption: number | undefined;
  onSelectOption: (verseNum: number, optionNum: number) => void;
  onPrevious: () => void;
  onNext: () => void;
  onFinish: () => void;
  canGoPrevious: boolean;
  canGoNext: boolean;
  allSelected: boolean;
}

function VerseViewer({
  verse,
  currentIndex,
  totalVerses,
  selectedOption,
  onSelectOption,
  onPrevious,
  onNext,
  onFinish,
  canGoPrevious,
  canGoNext,
  allSelected,
}: VerseViewerProps) {
  if (!verse) return null;

  const progressPercent = ((currentIndex + 1) / totalVerses) * 100;

  return (
    <div className="verse-viewer">
      <div className="verse-header">
        <div className="verse-info">
          <h2>Verse {verse.verse}</h2>
          <p className="verse-text">"{verse.text}"</p>
        </div>

        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
          <span className="progress-text">
            {currentIndex + 1} / {totalVerses}
          </span>
        </div>
      </div>

      <div className="image-grid">
        {[1, 2, 3, 4, 5].map(optionNum => (
          <ImageOption
            key={optionNum}
            verseNum={verse.verse}
            optionNum={optionNum}
            isSelected={selectedOption === optionNum}
            onSelect={() => onSelectOption(verse.verse, optionNum)}
          />
        ))}
      </div>

      <div className="navigation">
        <button
          onClick={onPrevious}
          disabled={!canGoPrevious}
          className="nav-button"
        >
          ← Previous
        </button>

        {allSelected ? (
          <button onClick={onFinish} className="nav-button finish-button">
            ✓ Finish & Export
          </button>
        ) : (
          <button
            onClick={onNext}
            disabled={!canGoNext}
            className="nav-button"
          >
            Next →
          </button>
        )}
      </div>
    </div>
  );
}

export default VerseViewer;
