import { Action } from "solana-agent-kit";
import { z } from "zod";
import { nodetrail_fee_trail } from "../tools";

const nodetrailFeeTrailAction: Action = {
  name: "NODETRAIL_FEE_TRAIL",
  description: "Fee-trail ($0.05 USDC via x402): creator fee trail for a Solana launchpad coin or creator wallet. Provide coin or wallet.",
  similes: [
    "fee trail",
    "creator fees",
    "claimed fees check",
  ],
  examples: [
    [
      {
        input: {
                    "coin": "So11111111111111111111111111111111111111112"
          },
        output: {
          status: "success",
          message: "Nodetrail check delivered",
        },
        explanation: "Read the fee trail for the example coin",
      },
    ],
  ],
  schema: z.object({
    coin: z.string().min(1).optional().describe("A Solana launchpad coin mint."),
    wallet: z.string().min(1).optional().describe("The wallet address."),
  }),
  handler: async (_agent, input) => {
    try {
      const res = await nodetrail_fee_trail(input);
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

export default nodetrailFeeTrailAction;
