# SoFinance (Read-Only)

Read-only integration for [SoFinance](https://sofinancelab.xyz) same-stock tokenized-stock liquidity pools on Solana via the public Streamable HTTP MCP endpoint (`https://sofinancelab.xyz/api/mcp`).

- **Zero private keys**: No private key, transaction signing, or authentication token is required.
- **Read-only v1**: Exposes pool discovery, 7-day range fee APR estimates, and Raydium CLMM position analytics. Fees not guaranteed.

## Actions & Methods

- `SOFINANCE_LIST_POOLS` / `sofinanceListPools`: List same-stock Solana pools (Raydium CLMM, Meteora DLMM, Orca Whirlpool) sorted by 7-day range fee APR estimate, TVL, or 24h volume.
- `SOFINANCE_GET_RANGE_APR` / `sofinanceGetRangeApr`: Get 7-day range fee APR estimates across Micro, Tight, Standard, and Wide presets for a pool.
- `SOFINANCE_LIST_POSITIONS` / `sofinanceListPositions`: List Raydium CLMM positions and eligible assets for a Solana public key.
- `SOFINANCE_GET_POSITION_RANGE_STATUS` / `sofinanceGetPositionRangeStatus`: Check live in-range / out-of-range status for a position NFT.
- `SOFINANCE_GET_POSITION_PERFORMANCE` / `sofinanceGetPositionPerformance`: Compute holding-period return and realized fee APR for a position NFT.
