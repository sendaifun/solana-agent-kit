import { z } from "zod";
import { holosolClaimSession } from "../tools";
import type {
  HolosolAction as Action,
  HolosolAgent as SolanaAgentKit,
} from "../types";

const holosolClaimSessionAction: Action = {
  name: "HOLOSOL_CLAIM_SESSION",
  similes: [
    "holosol claim session",
    "mint holosol session url",
    "x402 claim rpc credits",
  ],
  description:
    "Claims a confirmed on-chain deposit on Holosol SuperRPC and returns a Zero-SDK multi-chain session URL (/s/<token>)",
  examples: [
    [
      {
        input: {
          chain: "solana",
          txSig: "5x...",
        },
        output: {
          status: "success",
          message: "Claimed Holosol Zero-SDK session.",
        },
        explanation:
          "Verifies a confirmed deposit transaction and returns a reusable multi-chain RPC session token.",
      },
    ],
  ],
  schema: z.object({
    chain: z
      .string()
      .min(1)
      .describe("Chain where deposit was sent (e.g. solana, base)"),
    txSig: z
      .string()
      .min(10)
      .describe("Confirmed transaction signature or hash"),
  }),
  handler: async (agent: SolanaAgentKit, input: Record<string, any>) => {
    try {
      const claim = await holosolClaimSession(agent, input.chain, input.txSig);
      return {
        status: "success",
        claim,
        message: "Claimed Holosol Zero-SDK session.",
      };
    } catch (error: any) {
      return {
        status: "error",
        message: `Holosol session claim failed: ${error.message}`,
      };
    }
  },
};

export default holosolClaimSessionAction;
