# Gas Price CLI

A lightweight Node.js CLI tool that fetches and displays current Ethereum gas prices. Supports single queries and continuous monitoring mode.

## Stack

| Layer | Tool |
|---|---|
| Runtime | Node.js |
| Library | ethers.js v6 |
| Transport | JSON-RPC (HTTP) |

## Project Structure

```
├── src/
│   └── gas.js         # Gas price fetching and display logic
├── .env.example       # Environment variable template
├── package.json
└── README.md
```

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Configure RPC endpoint
cp .env.example .env
# Edit .env with your RPC_URL

# 3. Single fetch
npm start

# 4. Continuous monitoring (every 15s)
npm run watch
```

## Sample Output

```
==================================================
  Gas Price CLI
  Network: mainnet (chainId: 1)
==================================================

  [2:30:15 PM]  Block #19421033
    Gas Price      : 32.45 gwei
    Base Fee       : 31.20 gwei
    Max Fee        : 64.90 gwei
    Max Priority   : 1.25 gwei
    Block Gas Used : 87.3%
```

## Configuration

| Variable | Default | Description |
|---|---|---|
| `RPC_URL` | — | Ethereum JSON-RPC endpoint (required) |
| `POLL_INTERVAL_MS` | `15000` | Polling interval for `--watch` mode |

## License

MIT
