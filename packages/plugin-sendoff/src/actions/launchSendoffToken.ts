import type { Action, SolanaAgentKit } from "solana-agent-kit";
import { z } from "zod";
import { launchSendoffToken } from "../tools";

const launchSendoffTokenAction: Action = {
  name: "LAUNCH_SENDOFF_TOKEN",
  similes: [
    "launch sendoff token",
    "create sendoff memecoin",
    "launch solana token launchpad",
    "launch memecoin on sendoff",
    "create token on sendoff",
  ],
  description:
    "Build an UNSIGNED transaction to launch a Solana memecoin on the Sendoff token launchpad (a Pump.fun alternative). You must sign and submit the transaction yourself. Creators earn 0.6% of every trade; LP locks at graduation. This action never signs or sends.",
  examples: [
    [
      {
        input: {
          name: "Sample Token",
          symbol: "SMPL",
          description: "A sample token",
          imageUrl: "https://example.com/token.png",
        },
        output: {
          status: "success",
          mint: "7nxQB...",
          pool: "DZLX...",
          transaction: "AQAAAA...",
          message: "Unsigned launch transaction. Sign and submit it yourself.",
        },
        explanation: "Build an unsigned Sendoff launch transaction for the agent wallet.",
      },
    ],
  ],
  schema: z.object({
    name: z.string().min(1).max(32).describe("Token name"),
    symbol: z.string().min(1).max(10).describe("Ticker symbol"),
    imageUrl: z.string().url().describe("HTTPS image URL"),
    description: z.string().max(500).optional().describe("Token description"),
    creator: z.string().optional().describe("Creator pubkey; defaults to the agent wallet"),
    devBuySol: z.number().min(0).max(50).optional().describe("Optional dev buy in SOL"),
    twitter: z.string().optional(),
    telegram: z.string().optional(),
    website: z.string().optional(),
  }),
  handler: async (agent: SolanaAgentKit, input: Record<string, any>) => {
    try {
      const result = await launchSendoffToken(agent, input as any);
      return {
        status: "success",
        ...(typeof result === "object" && result ? result : { result }),
        message:
          "Unsigned Sendoff launch transaction. Sign with the creator wallet and submit it yourself. This plugin never handles keys.",
      };
    } catch (error: any) {
      return { status: "error", message: `Failed to build Sendoff launch tx: ${error.message}` };
    }
  },
};

export default launchSendoffTokenAction;
