# StyleMatch — Perfect Corp API Hackathon Project

> AI-powered makeup try-on & aging simulation · Built for the Silicon Valley Hackathon: Perfect Corp × Startup World Cup

## What it does

StyleMatch lets users virtually try on makeup looks and simulate aging from a single photo, in seconds — powered by Perfect Corp's AI APIs.

- 💄 **Makeup Virtual Try-On** — K-Beauty, Smoky Eye, Natural Glow, Bold Lip
- ⏳ **AI Aging Simulation** — visualize your face at 15, 30, 50, or 70 years old

## Live Demo

1. Clone the repo
2. Run `node server.js`
3. Open `index.html` in your browser
4. Enter your Perfect Corp API key and try it out

## APIs Used

- **Perfect Corp Makeup VTO API** (v2.0) — applies hyper-realistic makeup effects from a single selfie
- **Perfect Corp AI Aging Simulation API** (v2.0) — projects how a face will look at any target age

## Prerequisites

- Node.js · https://nodejs.org
- A Perfect Corp API key — sign up at business.perfectcorp.com
- Redeem code `Pegasus1000` for 1000 free credits ($179 value)

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/ndawas/StyleMatch.git
cd StyleMatch
```

### 2. Start the local proxy

Perfect Corp's API blocks direct browser requests (CORS). This Node.js proxy forwards requests server-side with your API key.

```bash
node server.js
```

You should see:

```
✅ StyleMatch Proxy running on http://localhost:3001
   Usage: fetch('http://localhost:3001/proxy?path=/s2s/v2.0/...')
   Press Ctrl+C to stop
```

### 3. Open the app

Open `index.html` in your browser. Enter your Perfect Corp API key (`sk-...`) and start trying on styles.

## How it works

```
Browser → localhost:3001/proxy?path=/s2s/v2.0/... → yce-api-01.perfectcorp.com
```

| Step | Action |
|------|--------|
| 1 | `POST /file/{endpoint}` → receive signed S3 upload URL + file_id |
| 2 | Convert image to JPEG, `PUT` directly to S3 |
| 3 | `POST /task/{endpoint}` with effects or age target → receive task_id |
| 4 | Poll task status every 2.5s → display result |

## Project Structure

```
StyleMatch/
├── index.html      # Full frontend app (HTML/CSS/JS)
├── server.js       # Node.js CORS proxy for Perfect Corp API
└── README.md
```

## Business Value

- **Beauty brands** — reduce return rates by letting customers visualize products before purchase
- **Skincare brands** — use aging simulation to create emotional, conversion-driving moments
- **E-commerce platforms** — offer personalized AI recommendations at scale

## Hackathon

- **Event:** Silicon Valley Hackathon · Perfect Corp × Startup World Cup
- **Date:** May 7, 2026 · Computer History Museum, Mountain View
- **Prizes:** $1,500 (1st place) · $1,000 (2nd place)
- **API Credits:** 1000 units via code `Pegasus1000` ✓

## Built With

- HTML / CSS / Vanilla JavaScript
- Node.js (proxy server)
- Perfect Corp Makeup VTO API (v2.0)
- Perfect Corp AI Aging Simulation API (v2.0)
