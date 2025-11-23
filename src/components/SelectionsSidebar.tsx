import { Verse } from '../types';
import './SelectionsSidebar.css';

interface SelectionsSidebarProps {
  verses: Verse[];
  selections: Record<number, number>;
  currentVerseIndex: number;
  onSelectVerse: (index: number) => void;
  onExport: () => void;
}

function SelectionsSidebar({
  verses,
  selections,
  currentVerseIndex,
  onSelectVerse,
  onExport,
}: SelectionsSidebarProps) {
  const selectedCount = Object.keys(selections).length;

  return (
    <aside className="selections-sidebar">
      <div className="sidebar-header">
        <h3>Selections</h3>
        <p className="selection-count">
          {selectedCount} / {verses.length} selected
        </p>
        <button onClick={onExport} className="export-button">
          Export JSON
        </button>
      </div>

      <div className="selections-list">
        {verses.map((verse, index) => {
          const selectedOption = selections[verse.verse];
          const isCurrentVerse = index === currentVerseIndex;

          return (
            <div
              key={verse.verse}
              className={`selection-item ${isCurrentVerse ? 'current' : ''} ${
                selectedOption ? 'complete' : 'incomplete'
              }`}
              onClick={() => onSelectVerse(index)}
            >
              {selectedOption ? (
                <img
                  src={`/output/images/verse_${String(verse.verse).padStart(2, '0')}/option_${selectedOption}.png`}
                  alt={`Verse ${verse.verse}`}
                  className="selection-thumbnail"
                />
              ) : (
                <div className="selection-placeholder">?</div>
              )}

              <div className="selection-info">
                <div className="selection-verse">Verse {verse.verse}</div>
                <div className="selection-option">
                  {selectedOption ? `Option ${selectedOption}` : 'Not selected'}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
}

export default SelectionsSidebar;
