import type { Action, SolanaAgentKit } from "solana-agent-kit";
import { z } from "zod";
import {
  sofinanceGetPositionPerformance,
  sofinanceGetPositionRangeStatus,
  sofinanceGetRangeApr,
  sofinanceListPools,
  sofinanceListPositions,
} from "../tools";

export const sofinanceListPoolsAction: Action = {
  name: "SOFINANCE_LIST_POOLS",
  similes: [
    "list sofinance pools",
    "get same-stock liquidity pools on solana",
    "list tokenized stock pools",
    "sofinance pools list",
  ],
  description:
    "List same-stock Solana liquidity pools on SoFinance (Raydium CLMM, Meteora DLMM, Orca Whirlpool) with 7-day range fee APR estimates. Read-only, no private key required. Fees not guaranteed.",
  examples: [
    [
      {
        input: { symbol: "NVDA", sortBy: "apr7d" },
        output: {
          status: "success",
          data: {
            pools: [
              {
                pair: "NVDA/NVDAx",
                protocol: "raydium",
                poolAddress: "BDCv88SQpKanBChdCM3nfpLBZ1mCojA1aFFKRUEueuZj",
              },
            ],
          },
        },
        explanation:
          "List NVDA same-stock liquidity pools on Solana sorted by 7-day range fee APR estimate.",
      },
    ],
  ],
  schema: z.object({
    symbol: z
      .string()
      .optional()
      .describe(
        "Optional ticker filter, e.g. TSLA or TSLAx (case-insensitive)",
      ),
    minTvl: z
      .number()
      .min(0)
      .optional()
      .describe("Minimum pool TVL in USD (default 0)"),
    sortBy: z
      .enum(["apr7d", "estimatedFeeApr", "tvl", "volume24h"])
      .optional()
      .describe("Sort key (default apr7d)"),
  }),
  handler: async (agent: SolanaAgentKit, input: Record<string, unknown>) => {
    try {
      const data = await sofinanceListPools(agent, {
        symbol: input.symbol as string | undefined,
        minTvl: input.minTvl as number | undefined,
        sortBy: input.sortBy as
          | "apr7d"
          | "estimatedFeeApr"
          | "tvl"
          | "volume24h"
          | undefined,
      });
      return { status: "success", data };
    } catch (error: unknown) {
      return {
        status: "error",
        message: `Failed to list SoFinance pools: ${error instanceof Error ? error.message : String(error)}`,
      };
    }
  },
};

export const sofinanceGetRangeAprAction: Action = {
  name: "SOFINANCE_GET_RANGE_APR",
  similes: [
    "get sofinance pool range apr",
    "estimate 7d fee apr for pool",
    "sofinance range apr",
  ],
  description:
    "Get estimated 7-day fee APR across SoFinance's four range presets (Micro, Tight, Standard, Wide) for one listed Solana pool. Read-only, no private key required. Fees not guaranteed.",
  examples: [
    [
      {
        input: {
          poolId: "CxEUkLtuPsmiVgmnaCnEM7Ki6yzLiuP8wE7dVKUTWXdQ",
        },
        output: {
          status: "success",
          data: {
            poolId: "CxEUkLtuPsmiVgmnaCnEM7Ki6yzLiuP8wE7dVKUTWXdQ",
            presets: { tight: { apr7d: 27.46 } },
          },
        },
        explanation:
          "Fetch 7-day range fee APR presets for the MSTR/MSTRx Raydium pool.",
      },
    ],
  ],
  schema: z.object({
    poolId: z
      .string()
      .min(1)
      .describe("Pool address (poolAddress from SOFINANCE_LIST_POOLS)"),
  }),
  handler: async (agent: SolanaAgentKit, input: Record<string, unknown>) => {
    try {
      const data = await sofinanceGetRangeApr(agent, input.poolId as string);
      return { status: "success", data };
    } catch (error: unknown) {
      return {
        status: "error",
        message: `Failed to get SoFinance range APR: ${error instanceof Error ? error.message : String(error)}`,
      };
    }
  },
};

export const sofinanceListPositionsAction: Action = {
  name: "SOFINANCE_LIST_POSITIONS",
  similes: [
    "list sofinance positions",
    "get raydium clmm positions via sofinance",
    "sofinance positions list",
  ],
  description:
    "List Raydium CLMM positions and eligible wallet assets for a Solana public key via SoFinance. Read-only, no private key required.",
  examples: [
    [
      {
        input: {
          wallet: "11111111111111111111111111111111",
        },
        output: {
          status: "success",
          data: { positions: [], assets: [] },
        },
        explanation:
          "Read on-chain Raydium CLMM positions for a Solana wallet public key.",
      },
    ],
  ],
  schema: z.object({
    wallet: z
      .string()
      .optional()
      .describe(
        "Solana wallet public key (base58). Defaults to the agent's public key if available.",
      ),
  }),
  handler: async (agent: SolanaAgentKit, input: Record<string, unknown>) => {
    try {
      const data = await sofinanceListPositions(
        agent,
        input.wallet as string | undefined,
      );
      return { status: "success", data };
    } catch (error: unknown) {
      return {
        status: "error",
        message: `Failed to list SoFinance positions: ${error instanceof Error ? error.message : String(error)}`,
      };
    }
  },
};

export const sofinanceGetPositionRangeStatusAction: Action = {
  name: "SOFINANCE_GET_POSITION_RANGE_STATUS",
  similes: [
    "check position range status",
    "is my raydium position in range",
    "sofinance position range status",
  ],
  description:
    "Check live in-range / out-of-range status for a Raydium CLMM position NFT via SoFinance. Read-only, no private key required.",
  examples: [
    [
      {
        input: {
          positionMint: "PositionMintAddressHere",
        },
        output: {
          status: "success",
          data: { inRange: true },
        },
        explanation: "Check live range status for a Raydium CLMM position NFT.",
      },
    ],
  ],
  schema: z.object({
    positionMint: z.string().min(1).describe("Position NFT mint address"),
    wallet: z.string().optional().describe("Optional wallet public key"),
    poolId: z.string().optional().describe("Optional pool address override"),
  }),
  handler: async (agent: SolanaAgentKit, input: Record<string, unknown>) => {
    try {
      const data = await sofinanceGetPositionRangeStatus(
        agent,
        input.positionMint as string,
        {
          wallet: input.wallet as string | undefined,
          poolId: input.poolId as string | undefined,
        },
      );
      return { status: "success", data };
    } catch (error: unknown) {
      return {
        status: "error",
        message: `Failed to get position range status: ${error instanceof Error ? error.message : String(error)}`,
      };
    }
  },
};

export const sofinanceGetPositionPerformanceAction: Action = {
  name: "SOFINANCE_GET_POSITION_PERFORMANCE",
  similes: [
    "get position performance",
    "check raydium position realized fee apr",
    "sofinance position performance",
  ],
  description:
    "Compute holding-period return and realized fee APR for a Raydium CLMM position NFT via SoFinance. Read-only, no private key required. Fees not guaranteed.",
  examples: [
    [
      {
        input: {
          positionMint: "PositionMintAddressHere",
          maxSignatures: 100,
        },
        output: {
          status: "success",
          data: { positionMint: "PositionMintAddressHere" },
        },
        explanation:
          "Compute holding-period performance and realized fee APR for a Raydium CLMM position NFT.",
      },
    ],
  ],
  schema: z.object({
    positionMint: z
      .string()
      .min(1)
      .describe("Position NFT mint address (from SOFINANCE_LIST_POSITIONS)"),
    wallet: z
      .string()
      .optional()
      .describe("Optional wallet address to verify NFT ownership"),
    maxSignatures: z
      .number()
      .int()
      .min(1)
      .max(500)
      .optional()
      .describe(
        "Max personal-position signatures to scan (1-500, default 100)",
      ),
    skipPricing: z
      .boolean()
      .optional()
      .describe("If true, skip Jupiter/Raydium USD pricing"),
  }),
  handler: async (agent: SolanaAgentKit, input: Record<string, unknown>) => {
    try {
      const data = await sofinanceGetPositionPerformance(agent, {
        positionMint: input.positionMint as string,
        wallet: input.wallet as string | undefined,
        maxSignatures: input.maxSignatures as number | undefined,
        skipPricing: input.skipPricing as boolean | undefined,
      });
      return { status: "success", data };
    } catch (error: unknown) {
      return {
        status: "error",
        message: `Failed to get position performance: ${error instanceof Error ? error.message : String(error)}`,
      };
    }
  },
};
