import { Action } from "solana-agent-kit";
import { z } from "zod";
import { nodetrail_pre_trade } from "../tools";

const nodetrailPreTradeAction: Action = {
  name: "NODETRAIL_PRE_TRADE",
  description: "Pre-trade check ($0.05 USDC via x402): token scan + firewall + payee check in one payment. Run this before any swap.",
  similes: [
    "pre trade check",
    "check before a trade",
    "pre trade bundle",
  ],
  examples: [
    [
      {
        input: {
                    "address": "So11111111111111111111111111111111111111112",
                    "chain": "solana",
                    "payee": "CebN5WGQ4jvEPvsVU4EoHEpgzq1VV7AbicfhtW4xC9iM"
          },
        output: {
          status: "success",
          message: "Nodetrail check delivered",
        },
        explanation: "Run the pre-trade check for the wrapped SOL token on Solana before paying the example address",
      },
    ],
  ],
  schema: z.object({
    address: z.string().min(1).describe("The token contract address or mint to check. For the wallet scan, the wallet address."),
    chain: z.string().optional().describe("The chain of the token or wallet, for example solana or base."),
    payee: z.string().min(1).describe("The receiving address to check."),
  }),
  handler: async (_agent, input) => {
    try {
      const res = await nodetrail_pre_trade(input);
      return {
        status: "success",
        response: res,
      };
    } catch (error: any) {
      return {
        status: "error",
        message: error.message,
      };
    }
  },
};

export default nodetrailPreTradeAction;
