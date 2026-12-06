# @solana-agent-kit/plugin-sendoff

Launch, buy, and sell Solana memecoins on the [Sendoff](https://tokensafety.dedyn.io/agent/) token launchpad (a Pump.fun alternative on Meteora DBC).

Every launch, buy, and sell action returns an **unsigned** transaction. Sign it with your own wallet and submit it yourself. This plugin never sees private keys and never sends transactions.

- Creators earn 0.6% of every trade
- LP locks at graduation
- Hosted API: https://tokensafety.dedyn.io/agent/
- MCP: `npx -y solana-token-launchpad-mcp` or https://tokensafety.dedyn.io/agent/mcp

```ts
import SendoffPlugin from "@solana-agent-kit/plugin-sendoff";

const agent = new SolanaAgentKit(wallet, rpc, {
  SENDOFF_AGENT_URL: "https://tokensafety.dedyn.io/agent", // optional
}).use(SendoffPlugin);

const { transaction, mint } = await agent.methods.launchSendoffToken(agent, {
  name: "My Coin",
  symbol: "COIN",
  imageUrl: "https://example.com/image.png",
});
// Sign `transaction` (base64) with the creator wallet and submit it yourself.
```
