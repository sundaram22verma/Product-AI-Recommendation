# AI Product Recommendation (Groq + React)

AI-powered product recommender that suggests up to 3 phones based on user intent (brand, budget, category, features). Falls back to deterministic filtering when the AI response is empty or invalid and shows a friendly “no recommendations found” message when nothing matches.

## Features
- Llama 3.1 (Groq) backed recommendations with JSON-only responses
- Budget parsing (e.g., “under $400”, “below 300”)
- Keyword-based fallback ranking (brand/category/features) with empty-state handling
- Dual lists: AI Selected and All Products (with scrollable All Products)
- Clean, responsive UI

## Quick Start
```bash
npm install
npm start
```
Open http://localhost:3000

## Environment
Set your Groq API key:
```
REACT_APP_GROQ_API_KEY=your_key_here
```

## Scripts
- `npm start` — run locally
- `npm test` — run tests (none included yet)
- `npm run build` — production build

## Key Files
- `src/App.jsx` — app logic, prompt building, AI + fallback flow
- `src/services/aiService.js` — Groq API call
- `src/utils/aiParser.js` — parse JSON/IDs from AI text
- `src/utils/budgetUtils.js` — extract budget
- `src/utils/fallbackFilter.js` — keyword/budget fallback + empty-state detection
- `src/data/products.js` — product catalog

## Tech Stack
- React (Create React App)
- Groq API (Llama 3.1)
- Axios
