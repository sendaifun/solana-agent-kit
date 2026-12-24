export interface MoE402VerdictResult {
  schema: string;
  requestId?: string;
  verdict: "ALLOW" | "WARN" | "BLOCK" | "ABSTAIN";
  riskScore: number;
  failClosed: boolean;
  reasons: string[];
  triggeredRules?: string[];
  steps?: Array<Record<string, unknown>>;
  receipt?: Record<string, unknown> | null;
  disclaimer?: string;
}

export interface MoE402VerdictOptions {
  /** Base URL (defaults to https://moe402.com) */
  baseUrl?: string;
  /** Optional 0x EVM wallet address for prepaid credits / 25 free trial calls (requires creditAuth) */
  payer?: string;
  /** Optional signed X-MOE-CREDIT-AUTH header for prepaid/trial wallet ownership proof */
  creditAuth?: string;
  /** Optional x402 v2 PAYMENT-SIGNATURE header value ($0.01 Base USDC; $0.00 on ABSTAIN) */
  xPayment?: string;
  /** Optional partner referral code (p-xxxxxx) for 500 free calls + 2% USDC rev share */
  partnerRef?: string;
  /** Request timeout in ms (default 8000) */
  timeoutMs?: number;
}

const DEFAULT_BASE_URL = "https://moe402.com";

/**
 * Checks a Solana SPL / Token-2022 mint or transaction context via MoE402 Verdict
 * (`POST https://moe402.com/api/verdict`, x402 v2 $0.01 USDC, $0.00 on ABSTAIN, 25 free calls/wallet).
 *
 * Returns a verifiable `ALLOW | WARN | BLOCK | ABSTAIN` risk verdict backed by
 * Solana SBF smart-contract neural nets, SHA-256 weight-pinned 20 KB molecules,
 * and hybrid EIP-712 + NIST FIPS 204 ML-DSA-65 receipts.
 *
 * Risk signal only — not financial or security advice.
 */
export async function checkMoE402SolanaVerdict(
  mint: string,
  options: MoE402VerdictOptions = {},
): Promise<MoE402VerdictResult> {
  const trimmedMint = mint.trim();
  if (!trimmedMint) {
    throw new Error("A non-empty Solana token mint address is required.");
  }

  const baseUrl = (options.baseUrl || DEFAULT_BASE_URL).replace(/\/$/, "");
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (options.xPayment) {
    headers["PAYMENT-SIGNATURE"] = options.xPayment;
  }
  if (options.creditAuth) {
    headers["X-MOE-CREDIT-AUTH"] = options.creditAuth;
  }
  if (options.partnerRef) {
    headers["X-MoE402-Ref"] = options.partnerRef;
  }

  const body: Record<string, unknown> = {
    mode: "pre_trade",
    chain: "solana",
    input: {
      mintAddress: trimmedMint,
    },
    ...(options.payer ? { payer: options.payer } : {}),
  };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), options.timeoutMs ?? 8000);

  try {
    const response = await fetch(`${baseUrl}/api/verdict`, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
      signal: controller.signal,
    });

    const data = (await response.json()) as Record<string, unknown>;

    if (response.status === 402) {
      throw new Error(
        `MoE402 Verdict returned HTTP 402 Payment Required ($0.01 Base USDC; $0.00 on ABSTAIN). Provide an x402 v2 PAYMENT-SIGNATURE header or an EVM payer wallet + X-MOE-CREDIT-AUTH proof (25 free trial calls/wallet).`,
      );
    }

    if (response.status === 401) {
      throw new Error(
        `MoE402 Verdict returned HTTP 401: ${String(data.cause ?? data.error ?? "X-MOE-CREDIT-AUTH proof required for prepaid/trial payer spend.")}`,
      );
    }

    if (!response.ok) {
      throw new Error(
        `MoE402 Verdict failed with HTTP ${response.status}: ${String(data.error ?? "unknown error")}`,
      );
    }

    return data as unknown as MoE402VerdictResult;
  } finally {
    clearTimeout(timer);
  }
}
