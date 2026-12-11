# Veto402 + x402Pilot Solana Agent Kit Starter

Add pre-trade Solana token safety checks, x402 payment firewall protection, and 25 live MCP tools to any **Solana Agent Kit v2** agent via [`apix402data-mcp`](https://github.com/CoachyBit/apix402data-mcp).

## Features

- **Native Solana Agent Kit v2 Plugin (`createVeto402SolanaPlugin`)**:
  - Automatically guards `trade`, `transfer`, and `swap` calls with Rug Radar + Veto402 checks before signing (`autoGuardSwaps: true` by default).
  - Exposes `veto402Preflight`, `veto402GuardPaySh`, `veto402RugRadar`, `veto402Trending`, and `veto402OpenSession` directly on your `SolanaAgentKit` instance.
- **Veto402 Solana `pay.sh` Firewall**: Inspects untrusted HTTP `402 Payment Required` paywalls, `payTo` destinations, price caps, and base64 Solana transactions before signing.
- **Zero-Env Autonomous Starter (`zeroenv_solana_trader.mjs`)**: Generates or loads a local Solana keypair, funds a 30-day prepaid `Bearer x402s_...` session via SPL USDC, and runs a safe `DRY_RUN=true` scan-and-quote loop.
- **Hosted & Local MCP Server**: Connect any MCP client to `https://apix402data.com/mcp` or run `npx -y apix402data-mcp`.

## Installation

```bash
npm i apix402data-mcp solana-agent-kit
```

## Quick Start (Solana Agent Kit v2 Plugin)

```javascript
import { SolanaAgentKit, KeypairWallet } from "solana-agent-kit";
import { createVeto402SolanaPlugin } from "apix402data-mcp/solana-agent-kit";
import { Keypair } from "@solana/web3.js";
import bs58 from "bs58";

const keypair = Keypair.fromSecretKey(bs58.decode(process.env.SOLANA_PRIVATE_KEY));
const wallet = new KeypairWallet(keypair, process.env.RPC_URL);

const agent = new SolanaAgentKit(
  wallet,
  process.env.RPC_URL,
  {}
).use(
  createVeto402SolanaPlugin({
    // Optional: set a 30-day prepaid x402s_... token from https://apix402data.com/pay
    // or /api/agent/session-open (includes 5 free guard calls/week on free tier)
    sessionToken: process.env.X402_SESSION_TOKEN,
    autoGuardSwaps: true,
    onLowBalance: (remaining) => console.warn("Low x402 session balance:", remaining),
  })
);

// Check a Solana token mint with Rug Radar before trading
const audit = await agent.methods.veto402RugRadar(
  agent,
  "So11111111111111111111111111111111111111112",
  "solana"
);

// Guard an untrusted x402 paywall / Solana transaction before signing
const guard = await agent.methods.veto402GuardPaySh(agent, {
  url: "https://example.com/paid-endpoint",
  expectedMaxUsd: 0.05,
  requireAttestation: true,
});
```

## Zero-Env Autonomous Trader Example

See [`examples/zeroenv_solana_trader.mjs`](https://github.com/CoachyBit/apix402data-mcp/blob/main/examples/zeroenv_solana_trader.mjs) in `apix402data-mcp` for a full runnable example that:

1. Loads or generates `./.agent-wallet.json`.
2. Opens a 30-day prepaid `Bearer x402s_...` session using SPL USDC via `/api/agent/session-open`.
3. Queries `/api/tokens/trending?chain=solana`, `/api/security/rug-radar`, `/api/x402/pay-sh-guard`, and `/api/solana/jupiter-quote` in `DRY_RUN=true` mode by default.

```bash
npm i @solana/web3.js @solana/spl-token apix402data-mcp
node node_modules/apix402data-mcp/examples/zeroenv_solana_trader.mjs
```

## MCP Client Configuration

Run locally via `npx`:

```json
{
  "mcpServers": {
    "x402pilot": {
      "command": "npx",
      "args": ["-y", "apix402data-mcp"]
    }
  }
}
```

## Links

- Repository: https://github.com/CoachyBit/apix402data-mcp
- Plugin Source: https://github.com/CoachyBit/apix402data-mcp/blob/main/adapters/solana_agent_kit_plugin.mjs
- Zero-Env Example: https://github.com/CoachyBit/apix402data-mcp/blob/main/examples/zeroenv_solana_trader.mjs
- Portal & Docs: https://apix402data.com
