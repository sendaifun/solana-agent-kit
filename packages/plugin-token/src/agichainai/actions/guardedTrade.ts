import { Action } from "solana-agent-kit";
import { z } from "zod";
import { guardedTrade } from "../tools";

const guardedTradeAction: Action = {
  name: "GUARDED_TRADE",
  similes: [
    "safely buy token",
    "buy token with safety check",
    "guarded swap",
    "swap only if safe",
  ],
  description: `Buy or sell a Solana token through Jupiter, but only after it passes the AGIChainAI token check. DANGER tokens get no transaction at all. If the sale could not be verified (FLAG), nothing is sent unless acceptRisk is true, which should only be set when the user explicitly accepts that risk. Before signing, the transaction is checked: this wallet must be the fee payer and only Jupiter, token and compute-budget programs may be called. Pay or receive SOL, USDC or USDT.`,
  examples: [
    [
      {
        input: {
          mint: "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263",
          side: "buy",
          amount: 0.1,
        },
        output: {
          status: "success",
          decision: "ALLOW",
          signature:
            "5UfgJ5vVZxUxefDGqzqkVLHzHxVTyYH9StYyHKgvHYmXJgqJKxEqy9k4Rz9LpXrHF9kUZB7",
        },
        explanation: "Buy BONK with 0.1 SOL after the safety check",
      },
    ],
  ],
  schema: z.object({
    mint: z.string().min(32).max(44).describe("Token mint to buy or sell"),
    side: z.enum(["buy", "sell"]),
    amount: z
      .number()
      .positive()
      .describe(
        "Amount the wallet sends: SOL/USDC/USDT when buying, tokens when selling",
      ),
    payWith: z.enum(["SOL", "USDC", "USDT"]).optional().default("SOL"),
    slippageBps: z.number().int().min(1).max(1000).optional().default(100),
    acceptRisk: z.boolean().optional().default(false),
  }),
  handler: async (agent, input) => {
    try {
      const r = await guardedTrade(
        agent,
        input.mint,
        input.side,
        input.amount,
        input.payWith,
        input.slippageBps,
        input.acceptRisk,
      );
      return {
        status: "success",
        message: r.signature ? "Trade sent" : `No trade sent: ${r.reason}`,
        ...r,
      };
    } catch (error: any) {
      return { status: "error", message: error.message };
    }
  },
};

export default guardedTradeAction;
