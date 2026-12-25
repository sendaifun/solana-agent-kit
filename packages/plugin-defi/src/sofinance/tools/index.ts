import type { SolanaAgentKit } from "solana-agent-kit";
import { callSoFinanceMcpTool } from "../client";

export interface SoFinanceListPoolsParams {
  /** Optional ticker filter, e.g. TSLA or TSLAx (case-insensitive) */
  symbol?: string;
  /** Minimum pool TVL in USD (default 0) */
  minTvl?: number;
  /** Sort key (default apr7d) */
  sortBy?: "apr7d" | "estimatedFeeApr" | "tvl" | "volume24h";
}

export interface SoFinancePositionPerformanceParams {
  /** Position NFT mint address (from positions_list) */
  positionMint: string;
  /** Optional wallet address to verify NFT ownership */
  wallet?: string;
  /** Max personal-position signatures to scan (1-500, default 100) */
  maxSignatures?: number;
  /** If true, skip Jupiter/Raydium USD pricing */
  skipPricing?: boolean;
}

/**
 * List same-stock Solana liquidity pools (Raydium CLMM, Meteora DLMM, Orca Whirlpool)
 * with 7-day range fee APR estimates via SoFinance. Read-only, no private key required.
 * Fees not guaranteed.
 */
export async function sofinanceListPools(
  _agent: SolanaAgentKit,
  params: SoFinanceListPoolsParams = {},
): Promise<unknown> {
  return callSoFinanceMcpTool("pools_list", {
    symbol: params.symbol,
    minTvl: params.minTvl,
    sortBy: params.sortBy,
  });
}

/**
 * Get estimated 7-day fee APR across SoFinance's four range presets
 * (Micro, Tight, Standard, Wide) for one listed Solana pool.
 * Read-only, no private key required. Fees not guaranteed.
 */
export async function sofinanceGetRangeApr(
  _agent: SolanaAgentKit,
  poolId: string,
): Promise<unknown> {
  return callSoFinanceMcpTool("pool_get_range_apr", { poolId });
}

/**
 * List Raydium CLMM positions and eligible wallet assets for a Solana public key.
 * Defaults to the agent's public key if no wallet address is supplied.
 * Read-only, no private key required.
 */
export async function sofinanceListPositions(
  agent: SolanaAgentKit,
  wallet?: string,
): Promise<unknown> {
  const targetWallet = wallet ?? agent.wallet?.publicKey?.toBase58();
  if (!targetWallet) {
    throw new Error(
      "A Solana wallet public key is required to list SoFinance positions",
    );
  }
  return callSoFinanceMcpTool("positions_list", { wallet: targetWallet });
}

/**
 * Check live in-range / out-of-range status for a Raydium CLMM position NFT.
 * Read-only, no private key required.
 */
export async function sofinanceGetPositionRangeStatus(
  _agent: SolanaAgentKit,
  positionMint: string,
  options?: { wallet?: string; poolId?: string },
): Promise<unknown> {
  return callSoFinanceMcpTool("position_get_range_status", {
    positionMint,
    wallet: options?.wallet,
    poolId: options?.poolId,
  });
}

/**
 * Compute holding-period return and realized fee APR for a Raydium CLMM position NFT.
 * Read-only, no private key required. Fees not guaranteed.
 */
export async function sofinanceGetPositionPerformance(
  _agent: SolanaAgentKit,
  params: SoFinancePositionPerformanceParams,
): Promise<unknown> {
  return callSoFinanceMcpTool("position_get_performance", {
    positionMint: params.positionMint,
    wallet: params.wallet,
    maxSignatures: params.maxSignatures,
    skipPricing: params.skipPricing,
  });
}
