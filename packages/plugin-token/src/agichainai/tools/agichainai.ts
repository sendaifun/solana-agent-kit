import { PublicKey, VersionedTransaction } from "@solana/web3.js";
import { type SolanaAgentKit, signOrSendTX } from "solana-agent-kit";

const API = "https://agichainai-notary.aslanklc04.workers.dev";

/** Assets the guarded trade can pay with (buy) or receive (sell). */
export const GUARDED_TRADE_ASSETS = {
  SOL: { mint: "So11111111111111111111111111111111111111112", decimals: 9 },
  USDC: { mint: "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v", decimals: 6 },
  USDT: { mint: "Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB", decimals: 6 },
} as const;

export type GuardedTradeAsset = keyof typeof GUARDED_TRADE_ASSETS;

/**
 * Programs a guarded trade transaction may call. Anything else is refused
 * before signing.
 */
const ALLOWED_PROGRAMS = new Set([
  "JUP6LkbZbjS1jKKwapdHNy74zcZ3tLUZoi5QNyVTaV4", // Jupiter v6
  "ComputeBudget111111111111111111111111111111",
  "11111111111111111111111111111111",
  "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA",
  "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb",
  "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL",
]);

export interface AgiChainAiTokenCheck {
  mint: string;
  verdict: "SAFE" | "CAUTION" | "DANGER" | "UNVERIFIED";
  score: number;
  risks: string[];
  roundTripLoss: number | null;
  ageDays: number | null;
  verified: boolean | null;
}

export interface GuardedTradeResult {
  decision: string;
  reason: string;
  tokenCheck: unknown;
  warnings: string[];
  quote: unknown;
  fee?: { bps: number };
  signature: Awaited<ReturnType<typeof signOrSendTX>> | null;
}

async function get(path: string): Promise<any> {
  const response = await fetch(`${API}${path}`);
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    if (response.status === 429) {
      throw new Error("Daily free limit reached, try again tomorrow");
    }
    throw new Error(
      `${body.error || "Request failed"} (HTTP ${response.status})`,
    );
  }
  return body;
}

/**
 * Checks a Solana token before buying it: mint and freeze authority,
 * Token-2022 traps, holder concentration, liquidity, age and a live
 * buy-then-sell round trip on Jupiter.
 * @param mint - Token mint address
 * @returns Verdict (SAFE / CAUTION / DANGER / UNVERIFIED), score and risk codes
 */
export async function checkTokenSafetyAgiChainAi(
  mint: string,
): Promise<AgiChainAiTokenCheck> {
  const j = await get(
    `/sol/token-check/lite?mint=${new PublicKey(mint).toBase58()}`,
  );
  return {
    mint: j.mint,
    verdict: j.verdict,
    score: j.score,
    risks: j.risks,
    roundTripLoss: j.roundTripLoss ?? null,
    ageDays: j.ageDays ?? null,
    verified: j.verified ?? null,
  };
}

/**
 * Buys or sells a token through Jupiter, but only after it passes the
 * AGIChainAI token check. A DANGER token gets no transaction; a token whose
 * sale could not be verified needs acceptRisk.
 * @param agent - SolanaAgentKit instance
 * @param mint - Token to buy or sell
 * @param side - "buy" or "sell"
 * @param amount - Amount of what the wallet sends, in UI units (SOL/USDC/USDT when buying, tokens when selling)
 * @param payWith - SOL, USDC or USDT (default SOL)
 * @param slippageBps - Slippage tolerance in basis points (default 100)
 * @param acceptRisk - Proceed when the sale could not be verified
 */
export async function guardedTrade(
  agent: SolanaAgentKit,
  mint: string,
  side: "buy" | "sell",
  amount: number,
  payWith: GuardedTradeAsset = "SOL",
  slippageBps = 100,
  acceptRisk = false,
): Promise<GuardedTradeResult> {
  const asset = GUARDED_TRADE_ASSETS[payWith];
  if (!asset) {
    throw new Error("payWith must be SOL, USDC or USDT");
  }
  if (!(amount > 0)) {
    throw new Error("amount must be greater than zero");
  }
  const wallet = agent.wallet.publicKey;

  let decimals: number = asset.decimals;
  if (side === "sell") {
    const info = await agent.connection.getParsedAccountInfo(
      new PublicKey(mint),
    );
    const parsed = (info.value?.data as any)?.parsed;
    if (parsed?.type !== "mint") {
      throw new Error("mint is not a token mint");
    }
    decimals = parsed.info.decimals;
  }
  const units = BigInt(Math.floor(amount * 10 ** decimals));

  const params = new URLSearchParams({
    mint: new PublicKey(mint).toBase58(),
    side,
    with: payWith,
    amount: units.toString(),
    taker: wallet.toBase58(),
    slippageBps: String(slippageBps),
  });
  if (acceptRisk) {
    params.set("acceptRisk", "true");
  }
  const j = await get(`/sol/swap/guarded?${params}`);

  const summary = {
    decision: j.decision as string,
    reason: j.reason as string,
    tokenCheck: j.tokenCheck,
    warnings: j.warnings ?? [],
    quote: j.quote,
    fee: j.fee ? { bps: j.fee.bps } : undefined,
  };
  if (!j.transaction) {
    return { ...summary, signature: null };
  }

  // Never sign what we did not ask for.
  const tx = VersionedTransaction.deserialize(
    Buffer.from(j.transaction.serialized, "base64"),
  );
  const keys = tx.message.staticAccountKeys;
  if (!keys[0].equals(wallet)) {
    throw new Error("Transaction fee payer is not this wallet");
  }
  for (const ix of tx.message.compiledInstructions) {
    const program = keys[ix.programIdIndex].toBase58();
    if (!ALLOWED_PROGRAMS.has(program)) {
      throw new Error(`Transaction calls an unexpected program: ${program}`);
    }
  }

  const signature = await signOrSendTX(agent, tx);
  return { ...summary, signature };
}
