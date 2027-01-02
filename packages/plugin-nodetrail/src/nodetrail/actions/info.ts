import { Action } from "solana-agent-kit";
import { z } from "zod";
import { nodetrail_info } from "../tools";

const nodetrailInfoAction: Action = {
  name: "NODETRAIL_INFO",
  description: "Nodetrail x402 info: prices, networks, status. No charge.",
  similes: [
    "nodetrail info",
    "x402 prices",
    "api status",
  ],
  examples: [
    [
      {
        input: {},
        output: {
          status: "success",
          message: "Nodetrail check delivered",
        },
        explanation: "Read the Nodetrail x402 info",
      },
    ],
  ],
  schema: z.object({

  }),
  handler: async (_agent, input) => {
    try {
      const res = await nodetrail_info();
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

export default nodetrailInfoAction;
