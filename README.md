# CreatorBid — AI-Assisted Web3 Influencer NFT Marketplace

CreatorBid is a responsive creator-first NFT marketplace concept inspired by the supplied dark, neon-green mobile UI reference. It brings creator discovery and digital collectible drops into one focused experience.

## Preview

- Dark interface with electric-green accents.
- Marketplace feed with creator attribution, category filters, search, bid counts and ETH-denominated demo prices.
- Creator feed with follow/unfollow interactions.
- Saved drops and a contextual drop spotlight.
- Bid modal with client-side validation and a clear preview-only disclaimer.
- Responsive desktop, tablet and mobile layouts.

## Tech stack

- React 18
- Vite 6
- Lucide React icons
- Custom CSS (no component framework)

## Run locally

1. Clone this repository.
2. Open the project directory.
3. Install dependencies with `npm install`.
4. Start the dev server with `npm run dev`.
5. In a second terminal, run `npm run dev:server` to start the Express API on `http://localhost:5000`.\n6. Open the local URL printed by Vite.

## Backend API\n\nThe Express server exposes:\n\n- `GET /api/health` — API health check.\n- `GET /api/drops` — sample marketplace drops.\n\nStart it with `npm start` (or `npm run dev:server` during development). The API currently uses in-memory demo data; authentication, persistence, wallet integration and on-chain transactions are not implemented.\n\n## Production build

Run `npm run build` to generate the production bundle in `dist/`. Use `npm run preview` to preview that build locally.

## Current functionality

| Feature | Status |
| --- | --- |
| Browse featured drops | Implemented with sample data |
| Search and category filters | Implemented |
| Sort by popularity, bids or price | Implemented |
| Save / unsave drops | Implemented in local React state |
| Follow / unfollow creators | Implemented in local React state |
| Place a demo bid | Implemented in local UI state only |
| Responsive layout | Implemented |
| Wallet connection | Not connected |
| Smart contracts / on-chain bidding | Not implemented |
| Persistent accounts / database | Not implemented |

## Important implementation note

This repository currently contains a frontend prototype and a starter Express API. ETH values and auction timers are illustrative sample content. Bids, likes and follows are held in React state only and reset when the page reloads. No wallet is requested, no funds are transferred, and no blockchain transaction is submitted.

To evolve this into a production Web3 marketplace, add a wallet provider, network configuration, audited marketplace contracts, a backend/indexer, persistent user profiles, real NFT metadata, and server-authoritative auction validation. Keep private keys and signing secrets out of the frontend and source control.

## Project structure

```
.
├── index.html
├── package.json
├── src
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
└── README.md
```

## License

No license has been specified yet. Add a LICENSE file before redistributing this project.
