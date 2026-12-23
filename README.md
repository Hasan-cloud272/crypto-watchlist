# Crypto Watchlist

A responsive crypto dashboard with a welcome page and a live top-50 market view. Built with React and Vite on top of the public CoinGecko API.

**Live demo:** https://crypto-watchlist-inky.vercel.app

![Crypto Watchlist, dark theme](docs/screenshot-dark.png)
![Crypto Watchlist, favorites](docs/screenshot-favorites.png)

## Features

- Welcome page with a typewriter heading, staggered highlight cards, and animated waves
- Top 50 coins with price, 24h change, and market cap
- Search by name or ticker with debounce
- Sorting by market cap, price, and 24h change
- Favorites persisted in `localStorage`, with an "only favorites" filter
- Auto-refresh every 60 seconds without a loading flicker; if a background refresh fails, the last data stays on screen
- Price change highlight: a short green flash when the price rises and a red one when it falls
- Light and dark trading-style themes: manual toggle, choice saved in `localStorage`, system preference used on the first visit, smooth color transition
- Loading skeleton instead of a spinner, error state with a retry button, empty states for "nothing found" and "no favorites yet"
- Coin icons with a letter badge fallback when the image cannot be loaded
- Responsive layout, accessible controls (ARIA labels, keyboard focus, reduced-motion support)

## Tech Stack

- **React** (hooks, `memo`, `useMemo`, `useCallback`)
- **Vite** for dev server and build
- **CSS Modules** for scoped component styles, CSS variables for theming
- **ESLint** with the React Hooks ruleset
- **CoinGecko API** (public endpoint, no key required)
- **Vercel** for hosting (auto-deploy on push to `main`)

## Architecture

The code is split into layers with one-way dependencies:

```
services  →  hooks  →  pages / components
(data)      (logic)      (UI)
```

```
src/
├── components/   # presentational components (props in, JSX out)
├── pages/        # WelcomePage and MarketPage
├── hooks/        # useFetch, useDebounce, useLocalStorage, useCoins,
│                 # useInterval, usePriceFlash, useTheme, useRoute
├── services/     # API calls (plain JS, no React)
├── utils/        # pure formatting helpers
├── App.jsx       # route shell
└── main.jsx
```

Key decisions:

- **Two client routes**: `/` is the welcome page, `/market` is the watchlist. Unknown paths fall back to `/`.
- **Custom hooks** keep logic out of components: `useFetch` handles loading/error state and cancels stale requests via `AbortController`; `useCoins` combines data, search, sorting, favorites and auto-refresh into a single interface for the UI.
- **Silent refresh**: `useFetch` exposes `refetch` (shows the loading state) and `refresh` (updates data in place and ignores failures), so the 60-second timer never turns the table back into a skeleton.
- **Derived data** (filtered and sorted list) is computed with `useMemo` instead of being duplicated in state.
- **Price flash** is computed in `usePriceFlash` by comparing the new price with the previous one during render; the animation is plain CSS and restarts through a changing `key`.
- **Theming** works through a `data-theme` attribute on `<html>` and CSS variables, so components know nothing about the active theme.
- **API layer isolated** in `services/`, so the data source can change without touching the UI.
- **Favorites store only coin ids**, while fresh prices always come from the API.
- **Formatting** relies on `Intl.NumberFormat` (currency, compact market cap).

## Getting Started

Requires Node.js 20.19+.

```bash
git clone https://github.com/Hasan-cloud272/crypto-watchlist.git
cd crypto-watchlist
npm install
npm run dev
```

Open http://localhost:5173.

### Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Notes on the API

The free CoinGecko endpoint has a rate limit. If it is exceeded on the first load, the app shows an error message with a retry button; failures during background refresh are ignored and the last successful data stays visible. Coin icons are loaded from CoinGecko's CDN, with a fallback host and a letter badge if an image cannot be loaded.

## Roadmap

- [ ] 7-day price sparkline for each coin
- [ ] Currency switch (USD / EUR)
- [ ] Response caching to stay within the API rate limit
- [ ] Unit tests for hooks and utils

## Author

**Hasan**: [GitHub](https://github.com/Hasan-cloud272)
