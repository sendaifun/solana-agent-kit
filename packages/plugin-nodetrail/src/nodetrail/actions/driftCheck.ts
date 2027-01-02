import { Action } from "solana-agent-kit";
import { z } from "zod";
import { nodetrail_drift_check } from "../tools";

const nodetrailDriftCheckAction: Action = {
  name: "NODETRAIL_DRIFT_CHECK",
  description: "Drift check ($0.01 USDC via x402): compares an earlier scan with a fresh scan and lists facts that changed, using a baseline_hash from an earlier firewall or drift result.",
  similes: [
    "drift check",
    "check what changed",
    "compare scans",
  ],
  examples: [
    [
      {
        input: {
                    "address": "So11111111111111111111111111111111111111112",
                    "chain": "solana",
                    "baseline_hash": "example-baseline-hash"
          },
        output: {
          status: "success",
          message: "Nodetrail check delivered",
        },
        explanation: "Compare the wrapped SOL token against an earlier scan baseline",
      },
    ],
  ],
  schema: z.object({
    address: z.string().min(1).describe("The token contract address or mint to check. For the wallet scan, the wallet address."),
    chain: z.string().optional().describe("The chain of the token or wallet, for example solana or base."),
    baseline_hash: z.string().min(1).describe("The baseline hash returned by an earlier firewall or drift result."),
  }),
  handler: async (_agent, input) => {
    try {
      const res = await nodetrail_drift_check(input);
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

export default nodetrailDriftCheckAction;
