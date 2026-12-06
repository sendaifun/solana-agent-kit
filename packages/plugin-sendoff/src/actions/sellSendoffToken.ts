import type { Action, SolanaAgentKit } from "solana-agent-kit";
import { z } from "zod";
import { sellSendoffToken } from "../tools";

const sellSendoffTokenAction: Action = {
  name: "SELL_SENDOFF_TOKEN",
  similes: ["sell sendoff token", "sell memecoin on sendoff"],
  description:
    "Build an UNSIGNED transaction to sell a Solana memecoin on the Sendoff launchpad. Pass amountTokens or amountRaw. Sign and submit it yourself. This action never signs or sends.",
  examples: [
    [
      {
        input: { mint: "EpgS3CKLiPmWMArupN5mwaYZHovYAACFBiYfwfjQv7Ya", amountTokens: 1 },
        output: { status: "success", transaction: "AQAAAA...", message: "Unsigned sell transaction." },
        explanation: "Build an unsigned sell tx.",
      },
    ],
  ],
  schema: z.object({
    mint: z.string().describe("Token mint address"),
    amountTokens: z.number().positive().optional().describe("UI token amount"),
    amountRaw: z.number().int().positive().optional().describe("Raw token amount"),
    wallet: z.string().optional(),
    slippageBps: z.number().int().min(0).max(5000).optional(),
  }),
  handler: async (agent: SolanaAgentKit, input: Record<string, any>) => {
    try {
      const result = await sellSendoffToken(agent, input as any);
      return {
        status: "success",
        ...(typeof result === "object" && result ? result : { result }),
        message: "Unsigned Sendoff sell transaction. Sign and submit it yourself.",
      };
    } catch (error: any) {
      return { status: "error", message: `Failed to build Sendoff sell tx: ${error.message}` };
    }
  },
};

export default sellSendoffTokenAction;
