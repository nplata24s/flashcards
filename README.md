# Flashcards

A glassmorphism flashcard app built with React, TypeScript, and Vite.

## Features

- Sections, subsections, and flashcards with local persistence
- Regular study mode with configurable decks
- Smart Study with weighted repetition (wrong answers appear more often)
- Weak cards tracking across sessions — filter study to cards you struggle with
- **Oli** and **Nick** profiles — separate Smart Study stats and weak-card lists; shared flashcard content

## Development

```bash
npm install
npm run dev
```

Flashcard content saves to `data/flashcards.json` during local dev. Study stats (correct/incorrect history) are stored in the browser via `localStorage`.

## Deploy to Vercel

1. Push this repo to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Use the default settings:
   - **Build command:** `npm run build`
   - **Output directory:** `dist`

On Vercel, flashcards load from the bundled `data/flashcards.json`. User edits and study stats persist in the browser only.

## Scripts

- `npm run dev` — start dev server
- `npm run build` — production build
- `npm run preview` — preview production build
- `node scripts/seed-d1.mjs` — regenerate Decision 1 + Statistics LDS flashcard content
