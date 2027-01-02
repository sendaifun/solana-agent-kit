import { Action } from "solana-agent-kit";
import { z } from "zod";
import { nodetrail_token_scan } from "../tools";

const nodetrailTokenScanAction: Action = {
  name: "NODETRAIL_TOKEN_SCAN",
  description: "Token scan ($0.01 USDC via x402): quick contract scan with facts from public chain data.",
  similes: [
    "token scan",
    "scan a token",
    "check a token",
    "token check",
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
        explanation: "Scan the wrapped SOL token on Solana",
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
      const res = await nodetrail_token_scan(input);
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

export default nodetrailTokenScanAction;
