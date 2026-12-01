# Noor Academy — Islamic Educational Web Application

A serene, modern, bilingual (**English & Urdu**) Islamic learning platform built with **React 18**, **Tailwind CSS**, and **Lucide-React** for academies, teachers, and students.

## Features
- **Interactive Noorani Qaida (تختی نمبر 1 تا 17):** Color-coded Tajweedi grid, click-to-hear audio with `0.75x / 1x` speed, repeat/loop, play sequence, kid-friendly zoom & fullscreen focus mode, progress tracking, and custom book-page image slots.
- **Makharij & Pronunciation Guide:** Anatomical vocal-tract diagram highlights, Urdu/English descriptions, audio playback, similar-letter comparisons (`ت vs ط`, `س vs ص vs ث`, `ذ vs ز vs ظ`), and a complete 29-letter summary chart.
- **Complete Namaz Guide:** Wudu Faraiz & Sunan, step-by-step Rak'ah postures with vector illustrations, Men vs Women comparison table, Janaza & Eid prayers, audio recitations, and print/PDF styling.
- **Masnoon Duas Library:** Categorized daily Duas with Arabic Harakat, Urdu & English translations, Hadith references, bookmarks, copy, and WhatsApp sharing.
- **Daily Azkar & Digital Tasbeeh:** Tap-to-decrement Morning/Evening Azkar cards and a tactile circular Digital Tasbeeh with preset & custom Azkar, target setter, sound/vibration toggles, and reset confirmation.
- **Global Search, Dark Mode & Persistence:** Search across all modules in English, Urdu, or Arabic; student progress and bookmarks persist in `localStorage`.

## Folder Structure
```text
├── index.html
├── package.json
├── tailwind.config.js
├── public/
│   ├── manifest.json
│   └── icons/icon.svg
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    ├── hooks/
    │   ├── useAudioPlayer.js
    │   └── useLocalStorage.js
    ├── data/
    │   ├── qaidaData.js
    │   ├── makharijData.js
    │   ├── namazData.js
    │   ├── duasData.js
    │   └── azkarData.js
    ├── components/
    │   ├── common/
    │   │   ├── AudioControlsBar.jsx
    │   │   ├── ConfirmModal.jsx
    │   │   └── IslamicPattern.jsx
    │   ├── layout/
    │   │   ├── MobileNav.jsx
    │   │   ├── Sidebar.jsx
    │   │   └── TopHeader.jsx
    │   ├── makharij/
    │   │   └── MakhrajDiagram.jsx
    │   └── namaz/
    │       └── PostureIllustration.jsx
    └── pages/
        ├── HomePage.jsx
        ├── QaidaPage.jsx
        ├── MakharijPage.jsx
        ├── NamazPage.jsx
        ├── DuasPage.jsx
        └── AzkarTasbeehPage.jsx
```

## Quick Start
```bash
npm install
npm run dev
```

## Injecting Custom Noorani Qaida Pages & Audio Recordings
1. **High-Res Qaida Pages:** Place page scans in `public/assets/qaida/pages/` and add their paths to `customPageImages` in `src/data/qaidaData.js`.
2. **Teacher / Qari MP3 Files:** Place audio files at the `audioUrl` paths referenced in `src/data/*.js` (e.g. `public/assets/audio/qaida/takhti-01/alif.mp3`). Until custom MP3s are added, `src/hooks/useAudioPlayer.js` automatically falls back to Arabic Web Speech synthesis so every button works out of the box.
