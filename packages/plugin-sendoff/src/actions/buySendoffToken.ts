import type { Action, SolanaAgentKit } from "solana-agent-kit";
import { z } from "zod";
import { buySendoffToken } from "../tools";

const buySendoffTokenAction: Action = {
  name: "BUY_SENDOFF_TOKEN",
  similes: ["buy sendoff token", "buy memecoin on sendoff", "buy solana launchpad token"],
  description:
    "Build an UNSIGNED transaction to buy a Solana memecoin on the Sendoff launchpad. Sign and submit it yourself. This action never signs or sends.",
  examples: [
    [
      {
        input: { mint: "EpgS3CKLiPmWMArupN5mwaYZHovYAACFBiYfwfjQv7Ya", amountSol: 0.01 },
        output: { status: "success", transaction: "AQAAAA...", message: "Unsigned buy transaction." },
        explanation: "Build an unsigned buy tx for 0.01 SOL.",
      },
    ],
  ],
  schema: z.object({
    mint: z.string().describe("Token mint address"),
    amountSol: z.number().positive().describe("SOL to spend"),
    wallet: z.string().optional().describe("Buyer pubkey; defaults to the agent wallet"),
    slippageBps: z.number().int().min(0).max(5000).optional(),
  }),
  handler: async (agent: SolanaAgentKit, input: Record<string, any>) => {
    try {
      const result = await buySendoffToken(agent, input as any);
      return {
        status: "success",
        ...(typeof result === "object" && result ? result : { result }),
        message: "Unsigned Sendoff buy transaction. Sign and submit it yourself.",
      };
    } catch (error: any) {
      return { status: "error", message: `Failed to build Sendoff buy tx: ${error.message}` };
    }
  },
};

export default buySendoffTokenAction;
