# Dispatch — Multi-Platform Post Composer

Experiment 1.1.1: a dynamic post creation interface that adapts to X/Twitter,
Instagram, Facebook, and LinkedIn, each with its own character limit, media
rules, and hashtag guidance. Validation runs in real time as you type or
attach media, with a live per-platform preview.

## Features

- **Platform selector** — toggle any combination of platforms; the UI adds a
  preview card for each one selected.
- **Real-time validation** — character counting, hashtag counting, media
  count/type limits, and "media required" checks (e.g. Instagram) all update
  on every keystroke.
- **Visual feedback** — a ring-style character counter (ok / warning / error),
  inline overflow highlighting for text past the limit, and a status badge per
  platform.
- **Media attachments** — add images/videos with thumbnail previews; remove
  any attachment individually.
- **Modular constraints** — every rule lives in one file
  (`src/data/platforms.js`), so adding a new platform means adding one object,
  not touching every component.

## Project structure

```
post-composer/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── data/
    │   └── platforms.js        # platform constraints + validation logic
    └── components/
        ├── PlatformSelector.jsx
        ├── PostComposer.jsx     # top-level composer state
        ├── CharacterCounter.jsx
        ├── MediaUpload.jsx
        └── PlatformPreview.jsx
```

## Getting started

Requires Node.js and npm.

```bash
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`) in
Chrome or Edge.

To build a production bundle:

```bash
npm run build
npm run preview
```

## Extending it

To add a new platform, append an entry to the `PLATFORMS` array in
`src/data/platforms.js` with its character limit, media limits, and hashtag
guidance — the selector, counters, and preview cards all pick it up
automatically.
