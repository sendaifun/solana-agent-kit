import { Action } from "solana-agent-kit";
import { z } from "zod";
import { nodetrail_wallet_scan } from "../tools";

const nodetrailWalletScanAction: Action = {
  name: "NODETRAIL_WALLET_SCAN",
  description: "Wallet scan ($0.02 USDC via x402): quick wallet scan with facts from public chain data.",
  similes: [
    "wallet scan",
    "scan a wallet",
    "check a wallet",
    "wallet check",
  ],
  examples: [
    [
      {
        input: {
                    "address": "CebN5WGQ4jvEPvsVU4EoHEpgzq1VV7AbicfhtW4xC9iM",
                    "chain": "solana"
          },
        output: {
          status: "success",
          message: "Nodetrail check delivered",
        },
        explanation: "Scan the example wallet on Solana",
      },
    ],
  ],
  schema: z.object({
    address: z.string().min(1).describe("The token contract address or mint to check. For the wallet scan, the wallet address."),
    chain: z.string().optional().describe("The chain of the token or wallet, for example solana or base."),
  }),
  handler: async (_agent, input) => {
    try {
      const res = await nodetrail_wallet_scan(input);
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

export default nodetrailWalletScanAction;
