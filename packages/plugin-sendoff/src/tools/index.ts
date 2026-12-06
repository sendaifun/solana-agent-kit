import type { SolanaAgentKit } from "solana-agent-kit";
import { getAgentWallet, sendoffRequest } from "../client";

/** Build an unsigned Sendoff launch tx. This tool never signs or sends. */
export async function launchSendoffToken(
  agent: SolanaAgentKit,
  params: {
    name: string;
    symbol: string;
    imageUrl: string;
    description?: string;
    creator?: string;
    devBuySol?: number;
    twitter?: string;
    telegram?: string;
    website?: string;
  },
) {
  const creator = params.creator ?? getAgentWallet(agent);
  return sendoffRequest(agent, "/launch", {
    method: "POST",
    body: { ...params, creator, devBuySol: params.devBuySol ?? 0 },
  });
}

/** Build an unsigned Sendoff buy tx. This tool never signs or sends. */
export async function buySendoffToken(
  agent: SolanaAgentKit,
  params: { mint: string; amountSol: number; wallet?: string; slippageBps?: number },
) {
  const wallet = params.wallet ?? getAgentWallet(agent);
  return sendoffRequest(agent, "/buy", {
    method: "POST",
    body: { mint: params.mint, wallet, amountSol: params.amountSol, slippageBps: params.slippageBps },
  });
}

/** Build an unsigned Sendoff sell tx. This tool never signs or sends. */
export async function sellSendoffToken(
  agent: SolanaAgentKit,
  params: {
    mint: string;
    amountTokens?: number;
    amountRaw?: number;
    wallet?: string;
    slippageBps?: number;
  },
) {
  const wallet = params.wallet ?? getAgentWallet(agent);
  return sendoffRequest(agent, "/sell", {
    method: "POST",
    body: {
      mint: params.mint,
      wallet,
      amountTokens: params.amountTokens,
      amountRaw: params.amountRaw,
      slippageBps: params.slippageBps,
    },
  });
}

export async function getSendoffToken(agent: SolanaAgentKit, mint: string) {
  return sendoffRequest(agent, `/token/${encodeURIComponent(mint)}`);
}

export async function listSendoffLaunches(
  agent: SolanaAgentKit,
  params: { sort?: "new" | "trending" | "graduating" | "graduated"; limit?: number } = {},
) {
  const sort = params.sort ?? "new";
  const limit = params.limit ?? 20;
  return sendoffRequest(agent, `/launches?sort=${encodeURIComponent(sort)}&limit=${limit}`);
}
