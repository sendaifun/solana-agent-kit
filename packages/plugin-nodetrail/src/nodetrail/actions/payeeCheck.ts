import { Action } from "solana-agent-kit";
import { z } from "zod";
import { nodetrail_payee_check } from "../tools";

const nodetrailPayeeCheckAction: Action = {
  name: "NODETRAIL_PAYEE_CHECK",
  description: "Payee check ($0.02 USDC via x402, $0.03 with the token parameter set): facts about a receiving address before you pay it.",
  similes: [
    "payee check",
    "check the receiving address",
    "verify payee facts",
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
        explanation: "Check the facts for the example receiving address",
      },
    ],
  ],
  schema: z.object({
    address: z.string().min(1).describe("The token contract address or mint to check. For the wallet scan, the wallet address."),
    chain: z.string().optional().describe("The chain of the token or wallet, for example solana or base."),
    expected: z.string().optional().describe("The address you meant to pay, compared character by character."),
    token: z.string().optional().describe("Attach a quick token scan of this token. Raises the price to $0.03."),
  }),
  handler: async (_agent, input) => {
    try {
      const res = await nodetrail_payee_check(input);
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

export default nodetrailPayeeCheckAction;
