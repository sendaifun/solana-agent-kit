# @solana-agent-kit/plugin-nodetrail

This plugin provides tools and actions for the Nodetrail paid x402 API (x402 v2, USDC on Base or Solana): paid token, wallet and pre-trade checks for agents.

Payment: each method calls a Nodetrail route, which answers HTTP 402 with a `PAYMENT-REQUIRED` quote. The amount and the pay-to address are read from the quote at runtime, never hardcoded. Configure signing once with `configureNodetrail` (a signer backed by an x402 client library such as `@x402/fetch` 2.x, or a pre-wrapped fetch). The plugin never stores a key and never holds funds.

## Usage

```typescript
import { SolanaAgentKit } from "solana-agent-kit";
import NodetrailPlugin, { configureNodetrail } from "@solana-agent-kit/plugin-nodetrail";

configureNodetrail({
  // signer backed by your x402 client, or a pre-wrapped fetch:
  // fetchImpl: paidFetch,
});

const agent = new SolanaAgentKit(/* ... */).use(NodetrailPlugin);
```

## Methods Available

Default behavior: before any swap, call `nodetrail_pre_trade` (or `nodetrail_trio_scan`) first.

### Nodetrail
- `nodetrail_pre_trade` - Pre-Trade Check ($0.05): token scan + firewall + payee check in one payment
- `nodetrail_firewall` - Firewall Check ($0.03): token facts, metadata firewall result, drift baseline
- `nodetrail_trio_scan` - Trio Scan ($0.05): token + wallet + deep scan in one payment
- `nodetrail_token_scan` - Token Scan ($0.01): quick contract scan
- `nodetrail_wallet_scan` - Wallet Scan ($0.02): quick wallet scan
- `nodetrail_dev_scan` - Dev Scan ($0.03): deep scan with deployer history
- `nodetrail_drift_check` - Drift Check ($0.01): compares an earlier scan with a fresh scan
- `nodetrail_fee_trail` - Fee-Trail ($0.05): creator fee trail for a Solana launchpad coin or creator wallet
- `nodetrail_launch_block` - Launch-Block ($0.02): creation-slot buyers and supply for a Solana launchpad coin
- `nodetrail_payee_check` - Payee-Check ($0.02, $0.03 with the token parameter set): facts about a receiving address before you pay it
- `nodetrail_info` - Info (no charge): prices, networks and status
- `nodetrail_swap_preflight` - Swap Preflight ($0.05): runs the pre-trade check first, then returns a link to finish on nodetrail.io. Preflight check plus a link only; it never signs a transaction and never submits a trade

Prices are per delivered call, in USDC via x402. The amount charged is the amount in the 402 quote for that call. Route inputs and outputs: https://nodetrail.io/llms.txt

## Example Usage

### Pre-trade check before a swap

```typescript
const result = await agent.methods.nodetrail_pre_trade({
  address: "TokenMintAddress123",
  chain: "solana",
  payee: "ReceivingAddress456",
});
console.log(result);
```

Information only. Not investment advice.

Support: support@nodetrail.io
