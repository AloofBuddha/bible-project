import { useState, useEffect } from 'react';
import { Verse } from './types';
import VerseViewer from './components/VerseViewer';
import SelectionsSidebar from './components/SelectionsSidebar';
import './App.css';

function App() {
  const [verses, setVerses] = useState<Verse[]>([]);
  const [currentVerseIndex, setCurrentVerseIndex] = useState(0);
  const [selections, setSelections] = useState<Record<number, number>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadVerses();
  }, []);

  const loadVerses = async () => {
    try {
      const response = await fetch('/data/genesis_1.json');
      if (!response.ok) {
        throw new Error('Failed to load verses');
      }
      const data = await response.json();
      setVerses(data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load verses. Make sure the server is running.');
      setLoading(false);
      console.error('Error loading verses:', err);
    }
  };

  const selectOption = (verseNum: number, optionNum: number) => {
    setSelections(prev => ({ ...prev, [verseNum]: optionNum }));

    // Auto-advance if not on last verse
    if (currentVerseIndex < verses.length - 1) {
      setTimeout(() => setCurrentVerseIndex(currentVerseIndex + 1), 300);
    }
  };

  const exportSelections = () => {
    const data = {
      chapter: 'Genesis 1',
      selections: verses.map(verse => ({
        verse: verse.verse,
        text: verse.text,
        selectedOption: selections[verse.verse] || null,
        imagePath: selections[verse.verse]
          ? `../output/images/verse_${String(verse.verse).padStart(2, '0')}/option_${selections[verse.verse]}.png`
          : null,
      })),
    };

    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'genesis_1_selections.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFinish = () => {
    const allSelected = verses.every(v => selections[v.verse]);
    if (!allSelected) {
      alert('Please select an image for all verses before finishing.');
      return;
    }

    exportSelections();
    alert('Selections saved! Next steps:\n\n1. Save the downloaded file to frontend/\n2. Run the TTS generation script\n3. Run the video compilation script\n\nCheck the README for instructions.');
  };

  const goToVerse = (index: number) => {
    setCurrentVerseIndex(index);
  };

  if (loading) {
    return (
      <div className="loading">
        <h2>Loading verses...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error">
        <h2>Error</h2>
        <p>{error}</p>
      </div>
    );
  }

  const currentVerse = verses[currentVerseIndex];
  const allSelected = verses.every(v => selections[v.verse]);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Bible Image Selector</h1>
        <p>Select your favorite image for each verse</p>
      </header>

      <div className="app-content">
        <VerseViewer
          verse={currentVerse}
          currentIndex={currentVerseIndex}
          totalVerses={verses.length}
          selectedOption={selections[currentVerse?.verse]}
          onSelectOption={selectOption}
          onPrevious={() => setCurrentVerseIndex(currentVerseIndex - 1)}
          onNext={() => setCurrentVerseIndex(currentVerseIndex + 1)}
          onFinish={handleFinish}
          canGoPrevious={currentVerseIndex > 0}
          canGoNext={currentVerseIndex < verses.length - 1}
          allSelected={allSelected}
        />

        <SelectionsSidebar
          verses={verses}
          selections={selections}
          currentVerseIndex={currentVerseIndex}
          onSelectVerse={goToVerse}
          onExport={exportSelections}
        />
      </div>
    </div>
  );
}

export default App;
