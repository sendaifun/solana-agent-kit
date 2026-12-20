# A.GRID Security Gate & CleanWeb (x402 Solana USDC)

Example showing how a Solana Agent Kit agent can pay per call in **Solana Mainnet USDC** (`solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp`) via HTTP 402 (`x402` v2) for:
- **A.GRID Security Gate** (`$0.002` USDC): Sub-5ms prompt injection, secret leak, and AST/shell safety inspection before executing swaps or transfers.
- **x402 CleanWeb Agent** (`$0.001` USDC): Strips ads and indirect prompt injections from web pages into clean LLM-ready Markdown.

## Endpoints
- Security Gate: `https://agent-security-gate-x402-212942243360.asia-northeast3.run.app/api/v1/bazaar/inspect`
- CleanWeb: `https://x402-cleanweb-agent-212942243360.asia-northeast3.run.app/api/v1/bazaar/clean-web`
- EUDR Compliance: `https://eudr-compliance-agent-212942243360.asia-northeast3.run.app/api/v1/bazaar/verify-plot`
- Critical Minerals: `https://minerals-oracle-x402-212942243360.asia-northeast3.run.app/api/v1/bazaar/verify-mineral`

## Quick Start
```bash
SOLANA_PRIVATE_KEY=... npx tsx index.ts
```
