# ✦ ALTYN GASYR — Telegram Bot

Premium concierge bot for international education center **Altyn Gasyr**.

## Features

- 🌍 **6 Destinations** — Istanbul, Dubai, Batumi, Antalya, Baku, Almaty
- 📋 **Program Details** — Full program info with included items
- 📝 **Smart Application Wizard** — 4-step guided consultation request with progress bars
- 🌐 **Trilingual** — Russian, Kazakh, English (per-user persistence)
- ❓ **Interactive FAQ** — Expandable questions via inline buttons
- 📞 **Contacts** — WhatsApp, Instagram, Phone direct links
- ✨ **Premium Animations** — Typing delays, progressive reveals, loading spinners
- 🔔 **Admin Alerts** — Real-time notifications for new applications

## Quick Start

### 1. Get a Bot Token

1. Open Telegram → message [@BotFather](https://t.me/BotFather)
2. Send `/newbot` or use existing `@AltynGasyr_Bot`
3. Copy the token

### 2. Configure

```bash
cp .env.example .env
```

Edit `.env`:
```
BOT_TOKEN=your_token_here
ADMIN_CHAT_ID=your_chat_id
```

To get your `ADMIN_CHAT_ID`, message [@userinfobot](https://t.me/userinfobot) on Telegram.

### 3. Install & Run

```bash
npm install
npm run dev
```

### 4. Production

```bash
npm run build
npm start
```

## Architecture

```
src/
├── index.ts          — Entry point + startup
├── bot.ts            — Handler registration & routing
├── config.ts         — Environment + branding
├── types.ts          — TypeScript interfaces
├── data/
│   ├── destinations.ts — All 6 cities + programs
│   ├── faq.ts          — 5 FAQ items × 3 languages
│   └── i18n.ts         — Full bot dictionary (RU/KZ/EN)
├── handlers/
│   ├── start.ts        — Welcome flow + main menu
│   ├── destinations.ts — City browsing + photo cards
│   ├── programs.ts     — Program detail view
│   ├── apply.ts        — 4-step application wizard
│   ├── faq.ts          — Expandable FAQ
│   ├── language.ts     — Language switching
│   └── contacts.ts     — Contact links
├── keyboards/
│   └── inline.ts       — All inline keyboard builders
├── middleware/
│   └── session.ts      — User session management
└── utils/
    ├── animations.ts   — Premium animation engine
    └── formatter.ts    — Message formatting utils
```

## Tech Stack

- **Telegraf v4** — Modern Telegram bot framework
- **TypeScript** — Full type safety
- **In-memory sessions** — Fast, zero-dependency state
