# transfer u64 wraparound POC (encoding-layer repro)

`transfer-u64-poc.mjs` reproduces the three failure classes fixed by
`toBaseUnits()` in `src/solana/tools/transfer.ts`, against the *published*
npm encoding layer (`@solana/web3.js` + `@solana/spl-token`), no RPC needed:

1. **Non-integer crash** — `5e-10 SOL -> 0.5 lamports` / decimals=0 token + 1.5
   → unhandled RangeError in encoding layer (agent transfer dies).
2. **Float drift past 2^53** — 18-decimal tokens: `1e6 * 10^18` resolves to
   `999999999999999983222784` (off by −16,777,216 units), silently signed.
3. **u64 silent wraparound** — `1e15 USDC -> 1e21` (> u64max) encoded as
   `3875820019684212736` = **3,875,820,019,684.21 USDC**, i.e. the signed
   amount is unrelated to the requested one.

Run (install web3 deps first):
```
node tests/transfer-u64-poc.mjs
```
With the fix, `toBaseUnits()` rejects all three classes before any
instruction is created.
