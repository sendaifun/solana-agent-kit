import { z } from "zod";
import { holosolGetPricing } from "../tools";
import type {
  HolosolAction as Action,
  HolosolAgent as SolanaAgentKit,
} from "../types";

const holosolGetPricingAction: Action = {
  name: "HOLOSOL_GET_PRICING",
  similes: ["holosol pricing", "x402 rpc pricing", "holosol supported chains"],
  description:
    "Fetches live dynamic break-even x402 v2 pricing and supported chains from Holosol SuperRPC (free, no API key required)",
  examples: [
    [
      {
        input: {},
        output: {
          status: "success",
          message: "Fetched live Holosol x402 pricing.",
        },
        explanation: "Retrieves live pricing and chain catalog from Holosol.",
      },
    ],
  ],
  schema: z.object({}),
  handler: async (agent: SolanaAgentKit) => {
    try {
      const pricing = await holosolGetPricing(agent);
      return {
        status: "success",
        pricing,
        message: "Fetched live Holosol x402 pricing.",
      };
    } catch (error: any) {
      return {
        status: "error",
        message: `Holosol pricing lookup failed: ${error.message}`,
      };
    }
  },
};

export default holosolGetPricingAction;
