# apix402data + Proof402 Solana Agent Kit Starter (`v6.1.7`)

Add pre-flight x402 payment guards, Solana token/exploit safety verdicts, offline Ed25519 receipt verification (**Proof402** / `X-x402-Proof`), and **7 MCP tools** (routing across **16 public HTTP paths** and **47 capabilities**) to any **Solana Agent Kit v2** project via [`apix402data-mcp`](https://github.com/CoachyBit/apix402data-mcp).

## Features

- **7 MCP Tools (`https://apix402data.com/mcp` & `npx -y apix402data-mcp`)**:
  - `get_catalog`, `route_capability` (47 routed capabilities via `POST /v1/route`), `get_demand_intel`, `get_benchmarks`, `get_seller_directory`, `subscribe`, and `unsubscribe`.
  - Settles natively in **Solana mainnet SPL USDC** (`solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp`), Base, Polygon, Arbitrum, or prepaid `Bearer x402s_...` Session Passes (`POST /api/agent/session-open`, 7-day default / up to 30 days).
- **Local Pre-Flight Buyer Proxy (`apix402data-proxy`)**:
  - Non-custodial localhost proxy (`http://127.0.0.1:8403`) that screens `402 Payment Required` quotes, `payTo` recipients, asset contracts, and daily spend caps before your Solana agent signs. Your private key never leaves your agent.
- **Tiered `intel402` & Proof402 Conformance**:
  - `POST https://apix402data.com/api/intel402` (`guard` / `preflight` `$0.003`, `exploit` / `crypto` / `rpc` `$0.02`, `pretrade` & 2–10 token batch `$0.05`; `$0` zero-burn SLA on `empty_result`, `degraded_upstream`, `stale_data`, `schema_mismatch`, or `unsafe_quote`).
  - `POST https://apix402data.com/api/verify402` (**Proof402** token risk, endpoint conformance, and Ed25519 attestations; `100` free calls/month).
- **Offline Ed25519 Receipt Verifier (`apix402data-mcp/verify`)**:
  - Zero-dependency verification of `X-x402-Proof` JWS payment receipts (`x402-receipt+jwt`) and zero-burn refund records (`x402-refund+jwt`) against `https://apix402data.com/.well-known/jwks.json`.

## Installation

```bash
npm i apix402data-mcp solana-agent-kit
```

## Quick Start (ESM Subpath Exports: `apix402data-mcp/router` & `apix402data-mcp/verify`)

```javascript
import { SolanaAgentKit, KeypairWallet } from "solana-agent-kit";
import { getCatalog, routeCapability } from "apix402data-mcp/router";
import { JWKS_URL, verifyReceipt } from "apix402data-mcp/verify";
import { Keypair } from "@solana/web3.js";
import bs58 from "bs58";

const keypair = Keypair.fromSecretKey(bs58.decode(process.env.SOLANA_PRIVATE_KEY));
const wallet = new KeypairWallet(keypair, process.env.RPC_URL);
const agent = new SolanaAgentKit(wallet, process.env.RPC_URL, {});

// 1. Browse the free active capability catalog ($0.00, no key required)
const catalog = await getCatalog({ limit: 10 });
console.log("Active capabilities:", catalog?.capabilities?.length);

// 2. Route any of the 47 capabilities with a free key (x402f_...) or Session Pass (x402s_...)
const feeCheck = await routeCapability(
  "solana_priority_fee",
  {},
  process.env.X402_SESSION_TOKEN // 100 free calls/month on eligible capabilities
);
console.log("Solana priority fee:", feeCheck.status, feeCheck.data);

// 3. Run a Proof402 token risk / endpoint conformance check (100 free calls/month)
const riskRes = await fetch("https://apix402data.com/api/verify402", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    mode: "token_risk",
    params: { address: "So11111111111111111111111111111111111111112", chain: "solana" },
  }),
});
const rawBody = Buffer.from(await riskRes.arrayBuffer());
console.log("Proof402 token_risk:", JSON.parse(rawBody.toString("utf8")));

// 4. Verify any signed X-x402-Proof receipt offline against /.well-known/jwks.json
const proofHeader = riskRes.headers.get("x-x402-proof");
if (proofHeader) {
  const jwks = await (await fetch(JWKS_URL)).json();
  const verified = verifyReceipt(proofHeader, jwks, rawBody);
  console.log("Offline Ed25519 receipt check:", verified);
}
```

## Non-Custodial Local Buyer Proxy (`apix402data-proxy`)

Run the pre-flight payment guard locally so outgoing x402 calls from your Solana agent are checked before signing:

```bash
npx -y -p apix402data-mcp apix402data-proxy
# Listens on http://127.0.0.1:8403 (X402_GATEWAY)
```

Verify a saved receipt or refusal-chain record offline from the CLI:

```bash
npx -y -p apix402data-mcp apix402data-verify <jws-or-file> --body response.json
```

## MCP Client Configuration

Connect via Streamable HTTP (`https://apix402data.com/mcp`):

```json
{
  "mcpServers": {
    "apix402data": {
      "type": "http",
      "url": "https://apix402data.com/mcp",
      "headers": {
        "Authorization": "Bearer x402s_..."
      }
    }
  }
}
```

Or run the local `npx` stdio bridge (forwards `_meta` x402 payment headers and returns `x402/payment-response` settlement receipts):

```json
{
  "mcpServers": {
    "apix402data": {
      "command": "npx",
      "args": ["-y", "apix402data-mcp"]
    }
  }
}
```

## Links

- Repository: https://github.com/CoachyBit/apix402data-mcp
- Integrations Guide: https://github.com/CoachyBit/apix402data-mcp/blob/main/INTEGRATIONS.md
- npm (`apix402data-mcp@6.1.7`): https://www.npmjs.com/package/apix402data-mcp
- Portal & OpenAPI: https://apix402data.com
