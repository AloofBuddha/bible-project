# Bible Image Selector - Frontend

Modern React + TypeScript interface for selecting AI-generated Bible verse images.

## Tech Stack

- **Vite** - Fast build tool and dev server
- **React 18** - UI library
- **TypeScript** - Type-safe JavaScript
- **CSS3** - Modern styling with gradients and animations

## Quick Start

```bash
# Install dependencies
npm install

# Start dev server (opens at http://localhost:5173)
npm run dev

# Build for production
npm run build
```

## Features

### Image Selection
- **Grid View:** See all 5 AI-generated options for each verse
- **Click to Select:** Instantly select your favorite image
- **Auto-Advance:** Automatically moves to the next verse after selection
- **Visual Feedback:** Selected images are highlighted with a gradient badge

### Navigation
- **Previous/Next Buttons:** Navigate between verses
- **Progress Bar:** Visual indicator of completion progress
- **Sidebar Navigation:** Jump to any verse by clicking in the sidebar
- **Current Verse Highlight:** Active verse is highlighted in sidebar

### Export
- **JSON Export:** Download selections as `genesis_1_selections.json`
- **Progress Tracking:** Shows X/31 verses selected
- **Validation:** Warns if trying to finish with incomplete selections

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── VerseViewer.tsx         # Main image selection view
│   │   ├── VerseViewer.css
│   │   ├── ImageOption.tsx         # Individual image option card
│   │   ├── ImageOption.css
│   │   ├── SelectionsSidebar.tsx   # Progress tracker sidebar
│   │   └── SelectionsSidebar.css
│   ├── App.tsx                     # Root component with state
│   ├── App.css                     # App-level styles
│   ├── types.ts                    # TypeScript type definitions
│   ├── main.tsx                    # App entry point
│   └── index.css                   # Global styles
├── public/
│   ├── data/ -> ../../data         # Symlink to data directory
│   └── output/ -> ../../output     # Symlink to output directory
├── package.json
├── vite.config.ts
└── tsconfig.json
```

## How It Works

### Data Flow

1. **App mounts** → Fetches `/data/genesis_1.json`
2. **Verses loaded** → Renders VerseViewer and SelectionsSidebar
3. **User clicks image** → Updates selections state
4. **Auto-advance** → Moves to next verse after 300ms delay
5. **User exports** → Downloads JSON file with all selections

### State Management

Simple React state using `useState`:

```typescript
const [verses, setVerses] = useState<Verse[]>([]);           // All verses
const [currentVerseIndex, setCurrentVerseIndex] = useState(0); // Current verse
const [selections, setSelections] = useState<Record<number, number>>({});  // Selected options
```

No Redux/Zustand needed for this simple use case!

### Component Architecture

**App.tsx** - Root component
- Manages all state
- Handles data fetching
- Exports selections to JSON

**VerseViewer.tsx** - Main view
- Shows current verse text
- Displays 5 image options in grid
- Navigation buttons (Previous/Next/Finish)
- Progress bar

**ImageOption.tsx** - Image card
- Displays image with loading states
- Shows selection badge when selected
- Handles click to select

**SelectionsSidebar.tsx** - Progress tracker
- Lists all verses with thumbnails
- Shows completion status
- Highlights current verse
- Export button

## Customization

### Change Auto-Advance Delay

```typescript
// App.tsx, in selectOption function
setTimeout(() => setCurrentVerseIndex(currentVerseIndex + 1), 300);
//                                                              ^^^ change this (milliseconds)
```

### Disable Auto-Advance

```typescript
// App.tsx, remove the setTimeout in selectOption
const selectOption = (verseNum: number, optionNum: number) => {
  setSelections(prev => ({ ...prev, [verseNum]: optionNum }));
  // Remove the setTimeout
};
```

### Change Color Scheme

Edit the gradient values in CSS files:

```css
/* App.css */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* Try different gradients: */
background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); /* Pink */
background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%); /* Blue */
background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%); /* Green */
```

## TypeScript Types

```typescript
// Verse from genesis_1.json
interface Verse {
  verse: number;
  text: string;
}

// Selection for export
interface Selection {
  verse: number;
  text: string;
  selectedOption: number | null;
  imagePath: string | null;
}

// Full export format
interface SelectionsData {
  chapter: string;
  selections: Selection[];
}
```

## Troubleshooting

### Images not loading

1. Check images exist: `ls ../output/images/verse_01/`
2. Check symlinks: `ls -la public/`
3. Restart dev server: `npm run dev`

### TypeScript errors

1. Reinstall dependencies: `npm install`
2. Restart VS Code TypeScript server: Cmd+Shift+P → "Restart TS Server"

### Port already in use

Change port in `vite.config.ts`:

```typescript
server: {
  port: 3000, // Change from 5173
}
```

## Development Tips

- **Hot Module Replacement (HMR):** Changes reflect instantly without refresh
- **TypeScript:** Catches errors before runtime
- **CSS:** Scoped per component, no conflicts
- **Vite:** Lightning fast dev server and builds

## Next Steps

### Potential Enhancements
- Keyboard shortcuts (← → for navigation, 1-5 for selection)
- LocalStorage to save progress
- Undo/Redo functionality
- Comparison mode (view 2 images side-by-side)
- Dark mode toggle
- Image zoom on hover
- Loading skeletons

### Code Quality
- Add Vitest for unit testing
- Add Playwright for E2E testing
- Add ESLint rules
- Add Prettier for formatting

## Resources

- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/)
