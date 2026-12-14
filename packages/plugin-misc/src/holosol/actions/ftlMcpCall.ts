import { z } from "zod";
import { holosolFtlMcpCall } from "../tools";
import type {
  HolosolAction as Action,
  HolosolAgent as SolanaAgentKit,
} from "../types";

const holosolFtlMcpCallAction: Action = {
  name: "HOLOSOL_FTL_MCP_CALL",
  similes: [
    "ftl composer mcp",
    "holosol ftl tools",
    "solana 37 dex intercompose",
  ],
  description:
    "Calls a tool on the hosted FTL Composer Streamable HTTP MCP server (https://ftl.holosol.xyz/mcp) for Solana 37-DEX discovery, search, and atomic intercompose recipes",
  examples: [
    [
      {
        input: {
          toolName: "ftl_intercompose_recipes",
          arguments: {},
        },
        output: {
          status: "success",
          message: "Called FTL Composer MCP tool.",
        },
        explanation:
          "Fetches live Solana atomic intercompose recipes from FTL Composer MCP without an API key.",
      },
    ],
  ],
  schema: z.object({
    toolName: z
      .string()
      .min(1)
      .describe(
        "FTL MCP tool name (e.g. ftl_intercompose_recipes, ftl_search_tools, ftl_list_programs)",
      ),
    arguments: z
      .record(z.any())
      .optional()
      .default({})
      .describe("Tool arguments object"),
  }),
  handler: async (agent: SolanaAgentKit, input: Record<string, any>) => {
    try {
      const result = await holosolFtlMcpCall(
        agent,
        input.toolName,
        input.arguments ?? {},
      );
      return {
        status: "success",
        ...result,
        message: `Called FTL Composer MCP tool ${input.toolName}.`,
      };
    } catch (error: any) {
      return {
        status: "error",
        message: `FTL Composer MCP call failed: ${error.message}`,
      };
    }
  },
};

export default holosolFtlMcpCallAction;
