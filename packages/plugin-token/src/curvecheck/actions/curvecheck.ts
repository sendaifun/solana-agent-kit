import type { Action } from "solana-agent-kit";
import { z } from "zod";
import {
  fetchCurveCheckTokenEvents,
  fetchCurveCheckTokenRisk,
} from "../tools";

const MINT_RE = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;

export const curvecheckRiskAction: Action = {
  name: "CURVECHECK_TOKEN_RISK",
  description:
    "Check a Solana / pump.fun token's explainable 12-signal risk score, Confidence, and Data Coverage via CurveCheck. Returns INSUFFICIENT_DATA instead of 0 when core on-chain inputs are missing. Rule-based structural indicators only, not financial advice.",
  similes: [
    "curvecheck token risk",
    "check solana token risk with confidence",
    "check pumpfun bundler risk",
    "token risk coverage check",
  ],
  examples: [
    [
      {
        input: {
          mint: "JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN",
        },
        output: {
          status: "success",
          response: {
            risk: {
              status: "LOW_RISK",
              score: 5,
            },
            confidence: {
              level: "high",
              score: 92,
            },
          },
        },
        explanation:
          "Fetch CurveCheck risk score, confidence, and data coverage for a Solana token.",
      },
    ],
  ],
  schema: z.object({
    mint: z
      .string()
      .regex(MINT_RE, "Invalid Solana SPL mint address")
      .describe("The Solana SPL token mint address"),
    fresh: z
      .boolean()
      .optional()
      .describe(
        "Bypass the 30-minute cache for a live check (requires CURVECHECK_API_KEY)",
      ),
  }),
  handler: async (agent, input) => {
    try {
      const apiKey = (agent as { config?: Record<string, string> })?.config
        ?.CURVECHECK_API_KEY;
      const res = await fetchCurveCheckTokenRisk(input.mint, {
        apiKey,
        fresh: input.fresh,
      });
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

export const curvecheckEventsAction: Action = {
  name: "CURVECHECK_TOKEN_EVENTS",
  description:
    "Fetch post-launch Risk Changes for a Solana token (score shifts, liquidity changes, transaction-verified creator and holder moves) via CurveCheck API v1. Requires CURVECHECK_API_KEY.",
  similes: [
    "curvecheck risk changes",
    "solana token risk history",
    "check creator sell events",
    "token post launch risk events",
  ],
  examples: [
    [
      {
        input: {
          mint: "JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN",
          limit: 10,
        },
        output: {
          status: "success",
          response: {
            total: 0,
            items: [],
          },
        },
        explanation:
          "Fetch verified vs. inferred post-launch Risk Changes for a Solana token.",
      },
    ],
  ],
  schema: z.object({
    mint: z
      .string()
      .regex(MINT_RE, "Invalid Solana SPL mint address")
      .describe("The Solana SPL token mint address"),
    limit: z
      .number()
      .int()
      .min(1)
      .max(200)
      .optional()
      .describe("Maximum number of Risk-Change events to return (1-200)"),
  }),
  handler: async (agent, input) => {
    try {
      const apiKey = (agent as { config?: Record<string, string> })?.config
        ?.CURVECHECK_API_KEY;
      const res = await fetchCurveCheckTokenEvents(input.mint, {
        apiKey,
        limit: input.limit,
      });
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

export default curvecheckRiskAction;
