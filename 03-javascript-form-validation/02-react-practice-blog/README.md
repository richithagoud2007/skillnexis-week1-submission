# Week 1 React Components and Blog UI

This React/Vite project covers both Week 1 React tasks:
- Five reusable components: Header, Footer, Card, Button and Form.
- Props are passed into reusable components.
- State is used for search, category filtering and adding a post.
- Initial blog posts are loaded from `src/data/posts.json`.

## Requirements
Install Node.js (which includes npm), then open this folder in VS Code.

## Run locally
Open the VS Code terminal in this folder and run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Create a production build
```bash
npm run build
```

## Important
The form adds a post to the page's React state for the current session. It does not save new posts permanently to the JSON file or a database. This is intentional for a frontend-only Week 1 exercise.
