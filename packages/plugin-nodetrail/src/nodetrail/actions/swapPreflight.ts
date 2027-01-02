import { Action } from "solana-agent-kit";
import { z } from "zod";
import { nodetrail_swap_preflight } from "../tools";

const nodetrailSwapPreflightAction: Action = {
  name: "NODETRAIL_SWAP_PREFLIGHT",
  description: "Swap preflight ($0.05 USDC via x402): runs the pre-trade check first, then returns a link to finish on nodetrail.io. Preflight check plus a link only. Never signs, never submits a trade.",
  similes: [
    "swap preflight",
    "preflight a swap",
    "check before swapping",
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
        explanation: "Run the swap preflight for the wrapped SOL token on Solana",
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
      const res = await nodetrail_swap_preflight(input);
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

export default nodetrailSwapPreflightAction;
