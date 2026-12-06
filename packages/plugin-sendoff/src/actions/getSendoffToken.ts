import type { Action, SolanaAgentKit } from "solana-agent-kit";
import { z } from "zod";
import { getSendoffToken } from "../tools";

const getSendoffTokenAction: Action = {
  name: "GET_SENDOFF_TOKEN",
  similes: ["sendoff token info", "lookup sendoff mint"],
  description: "Get metadata and links for a Solana memecoin launched on the Sendoff launchpad.",
  examples: [
    [
      {
        input: { mint: "EpgS3CKLiPmWMArupN5mwaYZHovYAACFBiYfwfjQv7Ya" },
        output: { status: "success", symbol: "VAULT", name: "Vault" },
        explanation: "Look up a Sendoff token by mint.",
      },
    ],
  ],
  schema: z.object({ mint: z.string().describe("Token mint address") }),
  handler: async (agent: SolanaAgentKit, input: Record<string, any>) => {
    try {
      const result = await getSendoffToken(agent, input.mint);
      return { status: "success", ...(typeof result === "object" && result ? result : { result }) };
    } catch (error: any) {
      return { status: "error", message: error.message };
    }
  },
};

export default getSendoffTokenAction;
