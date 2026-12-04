# Quiz Master — Python CLI & Dark Glassmorphic Web App

An interactive, modular quiz platform featuring both a **Python CLI (`quiz.py`)** and a **modern ES6+ Web Edition (`index.html`, `style.css`, `app.js`)** sharing unified JSON schemas.

## Key Features
- **Dark Glassmorphic UI**: Responsive Tailwind CSS + custom frosted-glass aesthetics and smooth animations.
- **Modular ES6+ OOP Architecture**: Clean separation of concerns across `Question`, `DataManager`, `QuizEngine`, `LeaderboardManager`, and `UIController`.
- **Smart Gameplay**:
  - Category (`Python`, `General`, `Web Dev`, etc.) & Difficulty (`Easy`, `Medium`, `Hard`) filters.
  - Randomized option shuffling per question.
  - 20-second per-question countdown bar with color urgency transitions.
  - Streak bonus system (`+1` bonus point on `3x+` consecutive correct answers).
  - Keyboard shortcuts (`A–D` to select, `Enter` to advance).
- **Web Audio API Synthesizer**: Procedural sound effects (correct chime, wrong buzz, timer alert, completion fanfare) with a mute toggle—zero external audio files required.
- **Offline & GitHub Pages Ready**: Runs seamlessly over `file://` or static hosting using `localStorage` pre-seeded with embedded fallback data from `questions.json` and `scores.json`.
- **Question Management & Export**: Add custom questions via modal and export updated `questions.json` or `scores.json` anytime.

## Project Structure
```text
Quiz-Master-Web/
├── index.html       # Semantic HTML5 + Tailwind CDN UI
├── style.css        # Glassmorphism, orbs, animations, scrollbars
├── app.js           # ES6+ OOP classes, Web Audio FX, localStorage data
├── quiz.py          # Python CLI counterpart
├── questions.json   # Shared question bank
├── scores.json      # Shared leaderboard seed data
└── README.md        # Project documentation
```

## Quick Start
- **Web Version**: Open `index.html` directly in any modern browser (`file://`), serve locally, or deploy directly to GitHub Pages.
- **Python CLI**: Run `python quiz.py` in your terminal.
