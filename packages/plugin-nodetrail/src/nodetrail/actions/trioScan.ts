import { Action } from "solana-agent-kit";
import { z } from "zod";
import { nodetrail_trio_scan } from "../tools";

const nodetrailTrioScanAction: Action = {
  name: "NODETRAIL_TRIO_SCAN",
  description: "Trio scan ($0.05 USDC via x402): token + wallet + deep scan in one payment.",
  similes: [
    "trio scan",
    "full scan",
    "token and wallet scan",
  ],
  examples: [
    [
      {
        input: {
                    "address": "So11111111111111111111111111111111111111112",
                    "wallet": "CebN5WGQ4jvEPvsVU4EoHEpgzq1VV7AbicfhtW4xC9iM",
                    "chain": "solana"
          },
        output: {
          status: "success",
          message: "Nodetrail check delivered",
        },
        explanation: "Run the trio scan for the wrapped SOL token and the example wallet",
      },
    ],
  ],
  schema: z.object({
    address: z.string().min(1).describe("The token contract address or mint to check. For the wallet scan, the wallet address."),
    wallet: z.string().min(1).describe("The wallet address."),
    chain: z.string().optional().describe("The chain of the token or wallet, for example solana or base."),
  }),
  handler: async (_agent, input) => {
    try {
      const res = await nodetrail_trio_scan(input);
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

export default nodetrailTrioScanAction;
