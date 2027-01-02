import { Action } from "solana-agent-kit";
import { z } from "zod";
import { nodetrail_launch_block } from "../tools";

const nodetrailLaunchBlockAction: Action = {
  name: "NODETRAIL_LAUNCH_BLOCK",
  description: "Launch-block ($0.02 USDC via x402): creation-slot buyers and supply for a Solana launchpad coin.",
  similes: [
    "launch block",
    "first buyers",
    "creation slot buyers",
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
        explanation: "Read the launch block for the example coin",
      },
    ],
  ],
  schema: z.object({
    coin: z.string().min(1).describe("A Solana launchpad coin mint."),
  }),
  handler: async (_agent, input) => {
    try {
      const res = await nodetrail_launch_block(input);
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

export default nodetrailLaunchBlockAction;
