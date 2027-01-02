import { Action } from "solana-agent-kit";
import { z } from "zod";
import { nodetrail_dev_scan } from "../tools";

const nodetrailDevScanAction: Action = {
  name: "NODETRAIL_DEV_SCAN",
  description: "Dev scan ($0.03 USDC via x402): deep scan with deployer history.",
  similes: [
    "dev scan",
    "deep scan",
    "deployer history check",
  ],
  examples: [
    [
      {
        input: {
                    "address": "So11111111111111111111111111111111111111112",
                    "chain": "solana"
          },
        output: {
          status: "success",
          message: "Nodetrail check delivered",
        },
        explanation: "Run the deep scan for the wrapped SOL token on Solana",
      },
    ],
  ],
  schema: z.object({
    address: z.string().min(1).describe("The token contract address or mint to check. For the wallet scan, the wallet address."),
    chain: z.string().optional().describe("The chain of the token or wallet, for example solana or base."),
    currency: z.string().optional().describe("Optional currency parameter for XRP Ledger tokens."),
  }),
  handler: async (_agent, input) => {
    try {
      const res = await nodetrail_dev_scan(input);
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

export default nodetrailDevScanAction;
