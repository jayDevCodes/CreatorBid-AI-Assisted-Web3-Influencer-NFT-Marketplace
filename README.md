# CreatorBid — AI-Assisted Web3 Influencer NFT Marketplace

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?logo=javascript&logoColor=black)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)

CreatorBid is a responsive creator-first NFT marketplace concept. It combines a React-based marketplace interface with a lightweight Node.js and Express API starter.

## Technology stack

| Technology | Where it is used |
| --- | --- |
| HTML5 | Application document and semantic page shell |
| CSS3 | Responsive layouts, custom styling, transitions and mobile navigation |
| JavaScript (ES modules) | Frontend interactions, API utilities and backend routes |
| React 18 | Component-based UI and application state |
| Node.js 18+ | Backend JavaScript runtime |
| Express 4 | REST API server and middleware |
| Vite 6 | Frontend development server and production build |
| Lucide React | Interface icons |

**GitHub language note:** GitHub's Languages panel is calculated from the source files it detects. It can show HTML, CSS and JavaScript; Node.js, Express, React and Vite are frameworks/runtimes and appear as stack badges rather than separate programming languages.

## Features

- Responsive marketplace interface for desktop, tablet and mobile.
- Creator discovery feed with search and category filters.
- Sort drops by popularity, bid count or price.
- Save drops and follow creators using local React state.
- Demo bid form with client-side validation.
- Express REST API with health and sample-drop endpoints.
- Reusable frontend API helper with JSON parsing and HTTP error handling.

## Project structure

```text
.
├── index.html
├── package.json
├── vite.config.js
├── server/
│   └── index.js
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── styles.css
│   └── services/
│       └── api.js
└── README.md
```

## Run locally

**Requirements:** Node.js 18 or newer and npm.

1. Clone the repository and open its directory.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the Vite frontend:

   ```bash
   npm run dev
   ```

4. In a second terminal, start the Express API:

   ```bash
   npm run dev:server
   ```

5. Open the local URL printed by Vite. The API runs at `http://localhost:5000`.

To run the API without watch mode, use `npm start`. To create and preview a production frontend build, use `npm run build` and then `npm run preview`.

## Backend API

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | API health check |
| GET | `/api/drops` | Returns sample marketplace drops |

The reusable frontend API functions are in `src/services/api.js`. Set `VITE_API_URL` when the API is hosted at a different origin. The Express server's allowed frontend origin can be configured with `CLIENT_ORIGIN`.

## Current implementation status

| Feature | Status |
| --- | --- |
| Marketplace browsing, search and filters | Implemented with sample frontend data |
| Save drops and follow creators | Implemented in local React state |
| Demo bidding | UI-only; no wallet transaction is sent |
| Responsive interface | Implemented |
| Express health and sample-drop endpoints | Implemented with in-memory demo data |
| Persistent database and user accounts | Not implemented |
| Wallet connection and smart contracts | Not implemented |
| On-chain NFT minting or bidding | Not implemented |

## Important implementation note

This is a frontend prototype with a starter Express API, not a production Web3 marketplace. Sample ETH prices, auction timers, likes, follows and bids are illustrative. The backend currently stores sample data in memory. No wallet is connected, no funds are transferred, and no blockchain transaction is submitted.

A production release would still need secure authentication, persistent storage, wallet integration, audited smart contracts, NFT metadata handling, and server-side auction validation. Never put private keys or signing secrets in frontend code or source control.

## License

No license has been specified yet. Add a LICENSE file before redistributing this project.
