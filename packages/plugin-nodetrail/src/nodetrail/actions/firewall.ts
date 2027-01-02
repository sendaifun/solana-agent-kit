import { Action } from "solana-agent-kit";
import { z } from "zod";
import { nodetrail_firewall } from "../tools";

const nodetrailFirewallAction: Action = {
  name: "NODETRAIL_FIREWALL",
  description: "Firewall check ($0.03 USDC via x402): token facts, metadata firewall result, drift baseline.",
  similes: [
    "firewall check",
    "agent firewall",
    "metadata firewall check",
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
        explanation: "Run the firewall check for the wrapped SOL token on Solana",
      },
    ],
  ],
  schema: z.object({
    address: z.string().min(1).describe("The token contract address or mint to check. For the wallet scan, the wallet address."),
    chain: z.string().optional().describe("The chain of the token or wallet, for example solana or base."),
  }),
  handler: async (_agent, input) => {
    try {
      const res = await nodetrail_firewall(input);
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

export default nodetrailFirewallAction;
