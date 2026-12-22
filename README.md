<div align="center">

# CaloBit

**Track calories, macros, and movement — offline or AI-powered, your choice.**

[![Live](https://img.shields.io/badge/live-Calobit.vercel.app-2E7D32?style=flat-square)](https://Calobit.vercel.app)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Capacitor](https://img.shields.io/badge/Capacitor-119EFF?style=flat-square&logo=capacitor&logoColor=white)](https://capacitorjs.com/)
[![License: Attribution-NonCommercial](https://img.shields.io/badge/License-Attribution--NonCommercial-orange.svg?style=flat-square)](./LICENSE)

[Live Demo](https://Calobit.vercel.app) · [Open the web app](https://Calobit.vercel.app/app/)

</div>

<br>

## About

CaloBit is a calorie and macro tracker that adapts to how you actually eat and train. Log meals with a local offline database, AI photo/text recognition, or barcode scanning for local products AI and databases don't cover — plus built-in gym and cardio tracking, all in one app.

<br>

## Features

| | |
|---|---|
| 🥗 **Full Macro Tracking** | Calories, protein, carbs, and fats — not just a calorie count |
| 📴 **Offline Local Database** | Log meals fully offline with a free, local, on-device database |
| 🤖 **AI Logging** | Snap a photo or describe a meal in text — AI handles the breakdown |
| 📷 **Barcode Scanning** | Scan local/regional products AI and the database don't recognize |
| 🏋️ **Gym Routine Tracking** | Log and follow workout routines built into the app |
| 🏃 **Walking/Running Tracker** | Track cardio sessions alongside your nutrition |

<br>

## This repo

| Path | What it is |
|---|---|
| `index.html` | Landing page (static, no build step) |
| `assets/css/tokens.css` | Design tokens — mirrors the app's `app/src/index.css` |
| `assets/css/site.css` | Reset, type scale, buttons, cards, chips, reveal |
| `assets/css/app.css` | Section styles |
| `assets/js/site.js` | Nav, reveal, manifest-driven version info |
| `version.json` | Release manifest — read by the app **and** the site |
| `calobit-latest.apk` | Current signed release |
| `app/` | The Vite web app served at `/app/` |
| `api/` | PayGate checkout proxy (see below) |

### Landing page

Light-only, lime `#C6F135` on white — the same palette, radii (20/12/8),
shadows and DM Sans the app uses, so the site and the app read as one
product. The launcher icon and logo come straight from `app/public/`.

```bash
python -m http.server 8124     # any static server works; fetch() needs http://
# open http://127.0.0.1:8124/
```

**Releasing a new version:** bump `versionCode` / `versionName` in the app,
replace `calobit-latest.apk`, then update `version.json` — `versionName`,
`apkUrl`, `notes`, `sizeBytes`. The download meta line, footer version and
release note read that file at runtime, so nothing else needs editing.

<br>

## Tech Stack

- **Landing:** static HTML + CSS + vanilla JS (no framework, no CDN)
- **Web app:** Vite + React, served at `/app/`
- **Mobile:** Capacitor (Android)
- **Storage:** local on-device database (no backend required for core features)
- **Hosting:** Vercel

<br>

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Android Studio (if building the mobile app)
- An AI provider API key (only needed if you want AI-powered logging — the local database tier works fully offline without one)

### Installation

```bash
# Clone the repo
git clone https://github.com/basitadnan/calobit.git
cd calobit

# Install dependencies
npm install

# Set up environment variables (only needed for AI features)
cp .env.example .env.local
# Fill in your AI provider key
```

### Running the web app

```bash
npm run dev
```

Visit `http://localhost:3000`.

### Building the Android app

```bash
npx cap sync android
npx cap open android
```

Then build and run from Android Studio.

<br>

## Payment Backend (`/api/checkout/*`)

Besides the landing page, this project hosts the premium-checkout backend used by the Android app. Three serverless functions proxy [PayGate](https://github.com/basitadnan) so the PayGate URL and API key never ship inside the APK:

| Route | Purpose |
|---|---|
| `POST /api/checkout/create` | Creates a PayGate order (`product: calobit`, Rs. 250/month), binds `order_id → username` in Supabase, resumes an unexpired order if one exists |
| `GET /api/checkout/status?order_id=…` | Polls PayGate; on first sight of `PAID` marks the order activated (idempotent) |
| `POST /api/checkout/screenshot` | Manual-review fallback — forwards the user's receipt to PayGate |

### Setup

1. Create a dedicated Supabase project for payments and run [`sql/pending_checkouts.sql`](./sql/pending_checkouts.sql) in its SQL editor (RLS on, no policies — only the service key touches it).
2. Get CaloBit's per-product API key from the PayGate admin.
3. Set these env vars on the Vercel project (Settings → Environment Variables):
   - `PAYGATE_API_URL` — deployed PayGate URL
   - `PAYGATE_API_KEY` — the `CALOBIT_API_KEY` value
   - `EASYPAISA_ACCOUNT_NAME` — name on the receiving Easypaisa account (shown to buyers)
   - `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY` — from step 1 (recommended; without them checkout still works but orders aren't bound server-side)
4. Redeploy. The Android app already targets `https://calobit.vercel.app/api/checkout/*`.

<br>

## License

Distributed under an Attribution-NonCommercial license. You're free to use, modify, and share this code — with credit to the original author — but it may not be sold or used commercially without permission. See [`LICENSE`](./LICENSE) for full terms.

<br>

<div align="center">

Built by [Abdul Basit](https://github.com/basitadnan)

</div>
