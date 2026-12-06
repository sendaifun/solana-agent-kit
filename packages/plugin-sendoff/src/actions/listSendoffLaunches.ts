import type { Action, SolanaAgentKit } from "solana-agent-kit";
import { z } from "zod";
import { listSendoffLaunches } from "../tools";

const listSendoffLaunchesAction: Action = {
  name: "LIST_SENDOFF_LAUNCHES",
  similes: ["list sendoff launches", "recent sendoff tokens", "sendoff launchpad feed"],
  description: "List recent Solana memecoin launches on the Sendoff token launchpad.",
  examples: [
    [
      {
        input: { sort: "new", limit: 5 },
        output: { status: "success", launches: [] },
        explanation: "List the five newest Sendoff launches.",
      },
    ],
  ],
  schema: z.object({
    sort: z.enum(["new", "trending", "graduating", "graduated"]).optional(),
    limit: z.number().int().min(1).max(50).optional(),
  }),
  handler: async (agent: SolanaAgentKit, input: Record<string, any>) => {
    try {
      const result = await listSendoffLaunches(agent, input);
      return { status: "success", ...(typeof result === "object" && result ? result : { result }) };
    } catch (error: any) {
      return { status: "error", message: error.message };
    }
  },
};

export default listSendoffLaunchesAction;
