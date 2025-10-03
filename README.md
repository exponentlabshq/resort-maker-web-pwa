# Resort Maker dApp

Aptos dApp for tokenized resort investments with staking rewards.

## Aptos CTRL+Move Hackathon Submission

This project demonstrates a RWA fungible asset management, staking mechanics, and reward distribution on Aptos blockchain.

## Tech Stack

- **Frontend**: React + TypeScript + Vite
- **Blockchain**: Aptos Move smart contracts
- **Wallet**: Aptos Wallet Adapter
- **UI**: Radix UI + Tailwind CSS

## Project Structure

```
├── entry-functions/    # Move transaction builders
├── view-functions/     # Read-only contract calls
├── hooks/             # React hooks for contract state
├── components/        # UI components
└── pages/             # Application routes
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Configure environment variables in `.env`:

```
VITE_APP_NETWORK=testnet
VITE_MODULE_ADDRESS=<your_module_address>
VITE_RESORT_TOKEN_ADDRESS=<resort_token_address>
VITE_TIME_TOKEN_ADDRESS=<time_token_address>
VITE_APTOS_API_KEY=<optional_api_key>
```

3. Start development server:

```bash
npm run dev
```

## Move Contracts

Compile and deploy Move modules:

```bash
npm run move:compile
npm run move:publish
npm run move:test
```

## Core Features

- Create and manage fungible asset resorts
- Stake RESORT tokens in resorts
- Earn TIME tokens as staking rewards
- Mint and trade resort assets
- Portfolio tracking and analytics

## Build

```bash
npm run build
```

Build output in `dist/` directory.

## License

Apache-2.0
