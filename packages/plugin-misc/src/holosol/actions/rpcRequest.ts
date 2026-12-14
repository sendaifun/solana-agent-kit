import { z } from "zod";
import { holosolRpcRequest } from "../tools";
import type {
  HolosolAction as Action,
  HolosolAgent as SolanaAgentKit,
} from "../types";

const holosolRpcRequestAction: Action = {
  name: "HOLOSOL_RPC_REQUEST",
  similes: [
    "holosol rpc",
    "holosol superrpc",
    "x402 solana rpc",
    "x402 evm rpc",
    "zero key multichain rpc",
  ],
  description:
    "Calls Solana or any of 13 EVM chains via Holosol SuperRPC with zero API keys (returns live result on HTTP 200 or x402 v2 payment quote on HTTP 402)",
  examples: [
    [
      {
        input: {
          chain: "solana",
          method: "getHealth",
          params: [],
        },
        output: {
          status: "success",
          result: "ok",
          message: "Holosol RPC request completed.",
        },
        explanation:
          "Calls the free getHealth probe on Solana via Holosol SuperRPC without an API key.",
      },
    ],
  ],
  schema: z.object({
    chain: z
      .string()
      .optional()
      .default("solana")
      .describe(
        "Target chain: solana, ethereum, base, arbitrum, optimism, polygon, avalanche, bnb, monad, hyperevm, sei, xlayer, robinhood, or elysium",
      ),
    method: z.string().min(1).describe("JSON-RPC method name"),
    params: z
      .union([z.array(z.any()), z.record(z.any())])
      .optional()
      .describe("JSON-RPC params array or object"),
    sessionToken: z
      .string()
      .optional()
      .describe("Optional Zero-SDK /x402/claim session token"),
  }),
  handler: async (agent: SolanaAgentKit, input: Record<string, any>) => {
    try {
      const response = await holosolRpcRequest(
        agent,
        input.method,
        input.params ?? [],
        {
          chain: input.chain ?? "solana",
          sessionToken: input.sessionToken,
        },
      );
      return {
        ...response,
        message:
          response.status === "payment_required"
            ? "Holosol returned an x402 v2 payment quote."
            : "Holosol RPC request completed.",
      };
    } catch (error: any) {
      return {
        status: "error",
        message: `Holosol RPC request failed: ${error.message}`,
      };
    }
  },
};

export default holosolRpcRequestAction;
