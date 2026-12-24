import { Action } from "solana-agent-kit";
import { z } from "zod";
import { checkMoE402SolanaVerdict } from "../tools";

const moe402VerdictAction: Action = {
  name: "MOE402_VERDICT",
  description:
    "Run a verifiable MoE402 pre-trade security verdict on a Solana SPL / Token-2022 mint before swapping (returns ALLOW/WARN/BLOCK/ABSTAIN, riskScore 0-100, on-chain neural proof steps, and EIP-712 + ML-DSA-65 receipt). Risk signal, not financial advice.",
  similes: [
    "check solana token verdict",
    "moe402 verdict",
    "verify solana mint safety",
    "pre-trade token security check",
    "check token-2022 drainer risk",
  ],
  examples: [
    [
      {
        input: {
          mint: "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
        },
        output: {
          status: "success",
          response: {
            schema: "moe402-verdict/v1",
            verdict: "ALLOW",
            riskScore: 10,
            failClosed: false,
            reasons: ["All applicable checks cleared"],
          },
        },
        explanation:
          "Run a verifiable MoE402 pre-trade risk verdict on Solana USDC before executing a swap",
      },
    ],
  ],
  schema: z.object({
    mint: z
      .string()
      .min(1)
      .describe("The Solana SPL / Token-2022 mint address to check"),
    payer: z
      .string()
      .optional()
      .describe(
        "Optional 0x EVM wallet address for MoE402 prepaid credits or 25 free trial calls (paired with creditAuth)",
      ),
    creditAuth: z
      .string()
      .optional()
      .describe(
        "Optional signed X-MOE-CREDIT-AUTH proof for prepaid/trial payer wallet spend",
      ),
    xPayment: z
      .string()
      .optional()
      .describe(
        "Optional x402 v2 PAYMENT-SIGNATURE header value ($0.01 Base USDC; $0.00 on ABSTAIN)",
      ),
    partnerRef: z
      .string()
      .optional()
      .describe(
        "Optional MoE402 partner referral code (p-xxxxxx) for 500 free calls",
      ),
  }),
  handler: async (_agent, input) => {
    try {
      const res = await checkMoE402SolanaVerdict(input.mint, {
        payer: input.payer || process.env.MOE402_PAYER_WALLET,
        creditAuth: input.creditAuth || process.env.MOE402_CREDIT_AUTH,
        xPayment: input.xPayment,
        partnerRef: input.partnerRef || process.env.MOE402_REF,
      });
      return {
        status: "success",
        response: res,
      };
    } catch (error: any) {
      return {
        status: "error",
        message: error?.message ?? String(error),
      };
    }
  },
};

export default moe402VerdictAction;
