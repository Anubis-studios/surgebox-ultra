# SurgeBox Ultra

A premium mystery box unboxing platform built with React 18, Vite, TypeScript, Tailwind CSS, and Supabase.

## Features

- **Auth**: Supabase authentication with demo mode
- **Browse Boxes**: Category and rarity filters, search
- **Unboxing**: Animated spinner with weighted probability
- **Live Feed**: Real-time unboxing display
- **Inventory**: Collect, sell (80% value), or ship items
- **Wallet**: Deposit, transaction history, balance tracking
- **Responsive**: Mobile-first design with Tailwind CSS

## Tech Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Zustand (state management)
- React Router DOM
- React Hot Toast
- Supabase JS Client
- date-fns

## Quick Start

```bash
# Clone the repo
git clone <your-repo-url>
cd surgebox-ultra

# Install dependencies
npm install

# Setup environment
cp .env.example .env
# Edit .env with your Supabase credentials

# Start dev server
npm run dev
```

## Environment Variables

| Variable | Description |
|----------|-------------|
| `VITE_SUPABASE_URL` | Your Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase anon/public key |
| `VITE_APP_NAME` | App name (default: SurgeBox Ultra) |
| `VITE_APP_URL` | App URL (default: http://localhost:3000) |

## Demo Mode

Click "Demo Mode" on the auth page to instantly get a $2,500 balance and start unboxing without setting up Supabase.

## Project Structure

```
surgebox-ultra/
├── src/
│   ├── components/
│   │   ├── auth/          # AuthPage
│   │   ├── boxes/         # BoxCard, BoxGrid
│   │   ├── inventory/     # InventoryPage
│   │   ├── layout/        # Navbar
│   │   ├── live/          # LiveFeed
│   │   ├── unbox/         # UnboxModal
│   │   └── wallet/        # WalletPage
│   ├── data/              # Demo data
│   ├── lib/               # Supabase client
│   ├── pages/             # HomePage
│   ├── store/             # Zustand stores
│   ├── types/             # TypeScript interfaces
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   └── vite-env.d.ts
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts
└── .env.example
```

## License

MIT
